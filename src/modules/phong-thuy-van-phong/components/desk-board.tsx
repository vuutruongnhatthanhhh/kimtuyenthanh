"use client";

import { useRef, useState } from "react";
import { useSessionResult } from "@/lib/session-result";
import { PrefillNote, usePrefill } from "@/modules/ho-so/components/prefill-context";
import { DateInput, parseDmy } from "@/components/shared/date-input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES } from "@/modules/lich/can-chi";
import { MAX_YEAR, MIN_YEAR } from "@/modules/lich/lunar";
import { DIRECTIONS, type DirectionId } from "@/modules/phong-thuy/engine/bat-trach";
import { CHECKS } from "../data/checks";
import { GOALS, computeDesk, reviewChecks, type DeskResult, type GoalId } from "../engine/desk";
import { DeskView } from "./desk-view";

const field = "h-10 w-full rounded-sm border border-line bg-deep/50 px-3 text-ink focus:border-gold focus:outline-none";

export function DeskBoard() {
  const pre = usePrefill();
  const [gender, setGender] = useState<"nam" | "nu">(pre?.gender ?? "nam");
  const [date, setDate] = useState(pre?.date ?? "");
  const [goal, setGoal] = useState<GoalId>("phat-trien");
  const [facing, setFacing] = useState<DirectionId | "">("");
  const [useDegree, setUseDegree] = useState(false);
  const [degree, setDegree] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [result, setResult] = useSessionResult<{ r: DeskResult; review: ReturnType<typeof reviewChecks> }>("van-phong");
  const headingRef = useRef<HTMLHeadingElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date.trim()) return setError("Hãy nhập ngày sinh.");
    const birth = parseDmy(date);
    if (!birth) return setError("Ngày sinh chưa đúng. Nhập theo dạng ngày/tháng/năm, ví dụ 20/05/1990.");
    if (birth.year < MIN_YEAR || birth.year > MAX_YEAR - 1) return setError(`Năm sinh cần trong khoảng ${MIN_YEAR}–${MAX_YEAR - 1}.`);
    let deg: number | undefined;
    if (useDegree && degree.trim() !== "") {
      deg = Number(degree.replace(",", "."));
      if (!Number.isFinite(deg) || deg < 0 || deg >= 360) return setError("Số độ la bàn cần từ 0 đến dưới 360.");
    }
    setError("");
    setResult({ r: computeDesk({ gender, date: birth, goal, facing: useDegree ? undefined : facing || undefined, degree: deg }), review: reviewChecks(answers) });
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  return (
    <div className="space-y-12">
      <form onSubmit={submit} noValidate className="space-y-9">
        <PrefillNote prefill={pre} />
        <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-soft">Giới tính</legend>
            <div className="flex rounded-sm border border-line bg-deep/50 p-1">
              {(["nam", "nu"] as const).map((g) => (
                <label key={g} className="relative flex-1 cursor-pointer">
                  <input type="radio" name="gender" value={g} checked={gender === g} onChange={() => setGender(g)} className="peer sr-only" />
                  <span className="flex h-8 items-center justify-center rounded-sm text-sm text-soft peer-checked:bg-gold peer-checked:font-medium peer-checked:text-deep peer-focus-visible:outline-2 peer-focus-visible:outline-gold-soft">{g === "nam" ? "Nam" : "Nữ"}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="vp-date" className="mb-2 block text-sm font-medium text-soft">Ngày sinh (dương lịch)</label>
            <DateInput id="vp-date" value={date} onChange={setDate} className={field} aria-describedby="vp-date-hint" />
            <p id="vp-date-hint" className="mt-1 text-xs text-muted">Ngày/tháng/năm, ví dụ 20/05/1990.</p>
          </div>
        </div>

        <fieldset>
          <legend className="mb-3 font-display text-2xl">Bạn cần gì nhất ở chỗ làm việc?</legend>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {GOALS.map((g) => (
              <label key={g.id} className={cn("cursor-pointer rounded-sm border p-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-gold-soft", goal === g.id ? "border-gold bg-raised" : "border-line/70 bg-umber/50 hover:border-gold/60")}>
                <input type="radio" name="goal" value={g.id} checked={goal === g.id} onChange={() => setGoal(g.id)} className="sr-only" />
                <span className="block font-display text-lg text-ink">{g.name}</span>
                <span className="mt-1 block text-sm text-soft">{g.about}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="max-w-2xl space-y-3">
          <legend className="mb-2 text-sm font-medium text-soft">Hướng bạn đang nhìn khi ngồi (không bắt buộc)</legend>
          {!useDegree ? (
            <div className="max-w-xs">
              <label htmlFor="vp-facing" className="sr-only">Hướng đang ngồi</label>
              <select id="vp-facing" value={facing} onChange={(e) => setFacing(e.target.value as DirectionId | "")} className={field}>
                <option value="">Chưa biết</option>
                {DIRECTIONS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
          ) : (
            <div className="max-w-xs">
              <label htmlFor="vp-degree" className="mb-1 block text-sm text-soft">Số độ la bàn</label>
              <input id="vp-degree" type="text" inputMode="decimal" placeholder="Ví dụ: 135" value={degree} onChange={(e) => setDegree(e.target.value)} className={field} />
            </div>
          )}
          <label className="flex items-center gap-3 text-sm text-soft">
            <input type="checkbox" checked={useDegree} onChange={(e) => setUseDegree(e.target.checked)} className="size-4 accent-[var(--color-gold)]" />
            Tôi đã đo bằng la bàn, nhập số độ
          </label>
          <p className="text-xs text-muted">Ngồi vào ghế, đặt điện thoại phẳng trên bàn, đầu máy chỉ thẳng về phía trước mặt rồi đọc la bàn.</p>
        </fieldset>

        <details className="group max-w-3xl rounded-sm border border-line/70 bg-umber/30 p-4 sm:p-5">
          <summary className="cursor-pointer font-display text-2xl text-ink marker:text-gold">Tự kiểm tra chỗ ngồi <span className="font-sans text-sm text-muted">(không bắt buộc, {CHECKS.length} câu)</span></summary>
          <div className="mt-5 space-y-5">
            {CHECKS.map((c) => (
              <fieldset key={c.id}>
                <legend className="text-soft">{c.question}</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {c.options.map((o) => (
                    <label key={o.value} className="cursor-pointer">
                      <input type="radio" name={`chk-${c.id}`} value={o.value} checked={answers[c.id] === o.value} onChange={() => setAnswers({ ...answers, [c.id]: o.value })} className="peer sr-only" />
                      <span className="inline-block rounded-sm border border-line px-3 py-1.5 text-sm text-soft peer-checked:border-gold peer-checked:bg-gold peer-checked:text-deep peer-focus-visible:outline-2 peer-focus-visible:outline-gold-soft">{o.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        </details>

        {error && <p role="alert" className="text-hoa">{error}</p>}
        <div className="space-y-2">
          <Button type="submit" size="lg">Xem bàn làm việc hợp tuổi</Button>
          <p className="text-sm text-muted">Mọi thứ được tính ngay trên máy bạn. Ngày sinh và câu trả lời không được gửi đi; kết quả chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất.</p>
        </div>
      </form>

      {result && (
        <div className="border-t border-line/70 pt-10">
          <h2 ref={headingRef} tabIndex={-1} className="text-4xl focus:outline-none">Kết quả cho {result.r.base.person.gender === "nam" ? "nam" : "nữ"} tuổi {result.r.base.canChi}</h2>
          <p className="mt-2 text-soft">Năm âm lịch {result.r.base.lunarYear}, mệnh {result.r.base.napAm.name} ({ELEMENT_NAMES[result.r.base.napAm.element]}).</p>
          <DeskView r={result.r} review={result.review} />
        </div>
      )}
    </div>
  );
}
