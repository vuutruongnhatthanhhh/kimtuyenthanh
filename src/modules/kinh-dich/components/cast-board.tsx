"use client";

import { RotateCcw, Zap } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSessionResult } from "@/lib/session-result";
import { DateInput, parseDmy } from "@/components/shared/date-input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BRANCHES, hourToBranch } from "@/modules/lich/can-chi";
import { MAX_YEAR, MIN_YEAR } from "@/modules/lich/lunar";
import { buildCast, isMoving, isYangValue, maiHoa, tossCoins, type CastResult, type LineValue, type MaiHoaDetail } from "../engine/cast";
import { CastResultView } from "./cast-result";
import { LinesFigure } from "./figure";

type Method = "xu" | "tay" | "thoi-gian";
/** Quẻ đang xem, giữ trong thẻ trình duyệt để tải lại trang không mất. */
interface Saved {
  method: Method;
  question: string;
  values: LineValue[];
  mai: MaiHoaDetail | null;
  when: { date: string; hour: number } | null;
}
const METHODS: { id: Method; name: string; about: string }[] = [
  { id: "xu", name: "Gieo xu trực tuyến", about: "Gieo ba đồng xu sáu lần, mỗi lần ra một hào, từ dưới lên." },
  { id: "tay", name: "Tự gieo, nhập kết quả", about: "Bạn gieo xu thật ở nhà rồi nhập tổng điểm từng lần." },
  { id: "thoi-gian", name: "Theo thời gian (Mai Hoa)", about: "Lập quẻ từ năm, tháng, ngày âm lịch và giờ hiện tại." },
];
const VALUE_LABEL: Record<LineValue, string> = { 6: "6: lão âm, động", 7: "7: thiếu dương", 8: "8: thiếu âm", 9: "9: lão dương, động" };

const valuesToBits = (vs: LineValue[]) => vs.reduce((b, v, i) => (isYangValue(v) ? b | (1 << i) : b), 0);
const movingOf = (vs: LineValue[]) => vs.flatMap((v, i) => (isMoving(v) ? [i] : []));

/** Ngày giờ hiện tại theo giờ Việt Nam. */
function nowVn() {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { date: `${p.day}/${p.month}/${p.year}`, hour: Number(p.hour) };
}

function Coin({ face }: { face: 2 | 3 }) {
  return (
    <svg viewBox="0 0 40 40" className="size-12 motion-safe:animate-[spin_0.5s_ease-out]" role="img" aria-label={face === 3 ? "Mặt dương, 3 điểm" : "Mặt âm, 2 điểm"}>
      <circle cx="20" cy="20" r="18" className={face === 3 ? "fill-gold stroke-gold-soft" : "fill-deep stroke-gold"} strokeWidth="2" />
      <rect x="15" y="15" width="10" height="10" className={face === 3 ? "fill-deep" : "fill-none stroke-gold"} strokeWidth="1.5" />
    </svg>
  );
}

export function CastBoard() {
  const [method, setMethod] = useState<Method>("xu");
  const [question, setQuestion] = useState("");
  const [tossed, setTossed] = useState<LineValue[]>([]);
  const [last, setLast] = useState<(2 | 3)[] | null>(null);
  const [manual, setManual] = useState<(LineValue | 0)[]>([0, 0, 0, 0, 0, 0]);
  const [when, setWhen] = useState<{ date: string; hour: number } | null>(null);
  const [timeError, setTimeError] = useState("");
  const [saved, setSaved, ready] = useSessionResult<Saved>("kinh-dich");
  const cast: CastResult | null = useMemo(() => (saved ? buildCast(saved.values) : null), [saved]);
  const mai = saved?.mai ?? null;
  const resultRef = useRef<HTMLHeadingElement>(null);
  const restored = useRef(false);

  // Tải lại trang: dựng lại bảng gieo theo quẻ đã lưu trong thẻ.
  useEffect(() => {
    if (!ready || restored.current) return;
    restored.current = true;
    if (!saved) return;
    /* eslint-disable react-hooks/set-state-in-effect */
    setMethod(saved.method);
    setQuestion(saved.question);
    if (saved.method === "xu") setTossed(saved.values);
    if (saved.method === "tay") setManual(saved.values);
    if (saved.method === "thoi-gian") setWhen(saved.when ?? nowVn());
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [ready, saved]);

  const show = (values: LineValue[], m: MaiHoaDetail | null = null) => {
    setSaved({ method, question, values, mai: m, when: method === "thoi-gian" ? when : null });
    requestAnimationFrame(() => resultRef.current?.focus());
  };
  const reset = () => { setTossed([]); setLast(null); setSaved(null); setManual([0, 0, 0, 0, 0, 0]); };
  const pickMethod = (m: Method) => {
    setMethod(m); reset();
    if (m === "thoi-gian" && !when) setWhen(nowVn());
  };

  const tossOnce = () => {
    const t = tossCoins();
    const next = [...tossed, t.value];
    setTossed(next); setLast(t.coins);
    if (next.length === 6) show(next);
  };
  const tossAll = () => {
    const next = [...tossed];
    while (next.length < 6) next.push(tossCoins().value);
    setTossed(next); setLast(null);
    show(next);
  };
  const submitManual = () => {
    if (manual.every((v) => v !== 0)) show(manual as LineValue[]);
  };
  const submitTime = () => {
    if (!when) return;
    const date = parseDmy(when.date);
    if (!date) { setTimeError("Ngày chưa đúng. Nhập theo dạng ngày/tháng/năm, ví dụ 10/02/2024."); return; }
    if (date.year < MIN_YEAR || date.year > MAX_YEAR) { setTimeError(`Chọn ngày trong khoảng năm ${MIN_YEAR}–${MAX_YEAR}.`); return; }
    setTimeError("");
    const m = maiHoa({ date, hour: when.hour });
    show(m.values, m);
  };

  return (
    <div className="space-y-10">
      <div className="max-w-lg space-y-2">
        <label htmlFor="kd-q" className="block text-sm font-medium text-soft">Điều bạn muốn hỏi (không bắt buộc)</label>
        <textarea id="kd-q" rows={2} maxLength={200} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ví dụ: Mình nên giữ thái độ thế nào với dự án mới?" className="w-full rounded-sm border border-line bg-deep/50 px-3 py-2 text-ink placeholder:text-muted focus:border-gold focus:outline-none" />
        <p className="text-sm text-muted">Kinh Dịch trả lời tốt nhất cho câu hỏi “nên làm thế nào”, hơn là “có hay không”. Câu hỏi chỉ nằm trên máy bạn, không được gửi đi; đóng thẻ trình duyệt là mất.</p>
      </div>

      <fieldset>
        <legend className="mb-4 font-display text-2xl">Cách lập quẻ</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {METHODS.map((m) => (
            <label key={m.id} className={cn("cursor-pointer rounded-sm border p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-gold-soft", method === m.id ? "border-gold bg-raised" : "border-line/70 bg-umber/50 hover:border-gold/60")}>
              <input type="radio" name="method" value={m.id} checked={method === m.id} onChange={() => pickMethod(m.id)} className="sr-only" />
              <span className="block font-display text-xl text-ink">{m.name}</span>
              <span className="mt-1 block text-sm text-soft">{m.about}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {method === "xu" && (
        <section aria-label="Gieo xu" className="flex flex-wrap items-start gap-10">
          <LinesFigure bits={valuesToBits(tossed)} moving={movingOf(tossed)} faded={[0, 1, 2, 3, 4, 5].filter((i) => i >= tossed.length)} className="w-28" />
          <div className="space-y-4">
            <p className="text-soft" aria-live="polite">{tossed.length < 6 ? `Lần gieo ${tossed.length + 1} trên 6: hào ${tossed.length + 1} tính từ dưới lên.` : "Đã đủ sáu hào."}</p>
            {last && (
              <div className="flex items-center gap-3" key={tossed.length}>
                {last.map((f, i) => <Coin key={i} face={f} />)}
                <span className="ml-2 text-sm text-gold-soft">{VALUE_LABEL[tossed[tossed.length - 1]]}</span>
              </div>
            )}
            {tossed.length < 6 ? (
              <div className="flex flex-wrap gap-2">
                <Button size="lg" onClick={tossOnce}>Gieo lần {tossed.length + 1}</Button>
                <Button size="lg" variant="outline" onClick={tossAll}><Zap className="size-4" aria-hidden="true" />Gieo nhanh cả sáu</Button>
              </div>
            ) : (
              <Button variant="ghost" onClick={reset}><RotateCcw className="size-4" aria-hidden="true" />Gieo lại</Button>
            )}
            <p className="max-w-md text-sm text-muted">Mỗi đồng xu: mặt dương 3 điểm, mặt âm 2 điểm. Tổng 7 là hào dương, 8 là hào âm; 9 và 6 là hào động, sẽ đổi sang hào ngược lại ở biến quẻ.</p>
          </div>
        </section>
      )}

      {method === "tay" && (
        <section aria-label="Nhập kết quả tự gieo" className="flex flex-wrap items-start gap-10">
          <LinesFigure bits={valuesToBits(manual.map((v) => (v || 7) as LineValue))} moving={manual.flatMap((v, i) => (v === 6 || v === 9 ? [i] : []))} faded={manual.flatMap((v, i) => (v === 0 ? [i] : []))} className="w-28" />
          <div className="space-y-3">
            <p className="max-w-md text-sm text-muted">Gieo ba đồng xu, quy ước một mặt là 3 điểm, mặt kia 2 điểm, rồi cộng lại. Lần đầu là hào 1 (dưới cùng).</p>
            {manual.map((v, i) => (
              <div key={i} className="flex items-center gap-3">
                <label htmlFor={`kd-l${i}`} className="w-36 text-soft">Lần {i + 1} (hào {i + 1})</label>
                <select id={`kd-l${i}`} value={v} onChange={(e) => setManual(manual.map((x, j) => (j === i ? (Number(e.target.value) as LineValue | 0) : x)))} className="h-10 rounded-sm border border-line bg-deep/50 px-2 text-ink focus:border-gold focus:outline-none">
                  <option value={0}>Chọn tổng điểm</option>
                  {([6, 7, 8, 9] as LineValue[]).map((n) => <option key={n} value={n}>{VALUE_LABEL[n]}</option>)}
                </select>
              </div>
            ))}
            <div className="flex gap-2 pt-2">
              <Button size="lg" onClick={submitManual} disabled={manual.some((v) => v === 0)}>Lập quẻ</Button>
              <Button variant="ghost" onClick={reset}>Xóa</Button>
            </div>
          </div>
        </section>
      )}

      {method === "thoi-gian" && when && (
        <section aria-label="Lập quẻ theo thời gian" className="max-w-lg space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="kd-date" className="mb-1 block text-sm text-soft">Ngày dương lịch</label>
              <DateInput id="kd-date" value={when.date} onChange={(v) => setWhen({ ...when, date: v })} className="h-10 w-full rounded-sm border border-line bg-deep/50 px-2 text-ink focus:border-gold focus:outline-none" />
            </div>
            <div>
              <label htmlFor="kd-hour" className="mb-1 block text-sm text-soft">Giờ</label>
              <select id="kd-hour" value={when.hour} onChange={(e) => setWhen({ ...when, hour: Number(e.target.value) })} className="h-10 w-full rounded-sm border border-line bg-deep/50 px-2 text-ink focus:border-gold focus:outline-none">
                {Array.from({ length: 24 }, (_, h) => <option key={h} value={h}>{String(h).padStart(2, "0")}:00 (giờ {BRANCHES[hourToBranch(h)]})</option>)}
              </select>
            </div>
          </div>
          {timeError && <p role="alert" className="text-sm text-hoa">{timeError}</p>}
          <p className="text-sm text-muted">Mặc định là lúc bạn mở mục này, theo giờ Việt Nam. Cùng một thời điểm luôn cho cùng một quẻ.</p>
          <div className="flex gap-2">
            <Button size="lg" onClick={submitTime}>Lập quẻ</Button>
            <Button variant="ghost" onClick={() => { setWhen(nowVn()); setSaved(null); }}>Lấy giờ hiện tại</Button>
          </div>
        </section>
      )}

      {cast && (
        <div className="border-t border-line/70 pt-10">
          <h2 ref={resultRef} tabIndex={-1} className="mb-8 text-4xl focus:outline-none">Quẻ của bạn</h2>
          <CastResultView cast={cast} question={(saved?.question ?? question).trim()} mai={mai} />
        </div>
      )}
    </div>
  );
}
