"use client";

import { RotateCcw, Shuffle, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useSessionResult } from "@/lib/session-result";
import { cn } from "@/lib/utils";
import { useUnlock, PaywallPanel } from "@/modules/billing/components/paywall";
import { DECK } from "../data/deck";
import { SUITS } from "../data/minor";
import { SPREADS, TOPICS, drawAt, shuffle, type DrawnCard, type Topic } from "../engine/draw";
import { detailOf } from "../data/details";
import { CardBack, CardFace } from "./card-face";

type Step = "setup" | "pick";

/** Lần trải bài đang xem, giữ trong thẻ trình duyệt để tải lại trang không mất. */
interface Spread {
  spreadId: string;
  topic: Topic;
  question: string;
  drawn: DrawnCard[];
  flipped: boolean[];
}

/** Gợi ý theo chủ đề đã chọn, tách riêng cho lá xuôi và lá ngược. */
function topicLine(id: number, topic: Topic, reversed: boolean): string {
  const d = detailOf(id), i = reversed ? 1 : 0;
  if (topic === "tinh-cam") return d.love[i];
  if (topic === "cong-viec") return d.work[i];
  if (topic === "ban-than") return d.self[i];
  return d.advice;
}

/** Tổng hợp nhẹ: tỉ lệ Ẩn chính, bộ nổi bật, số lá ngược. Không kết luận tốt hay xấu. */
function overview(drawn: DrawnCard[]): string[] {
  const cards = drawn.map((d) => DECK[d.card]);
  const out: string[] = [];
  const major = cards.filter((c) => c.arcana === "major").length;
  if (drawn.length >= 3 && major * 2 > drawn.length) out.push("Nhiều lá Ẩn chính: câu chuyện này chạm tới những chủ đề lớn trong đời bạn, không chỉ là chuyện thường ngày.");
  if (drawn.length >= 3 && major === 0) out.push("Toàn lá Ẩn phụ: đây là chuyện của đời sống thường ngày, nằm trong tầm tay bạn điều chỉnh.");
  for (const s of SUITS) {
    const n = cards.filter((c) => c.suit === s.id).length;
    if (drawn.length >= 3 && n * 2 >= drawn.length && n >= 2) out.push(`Bộ ${s.name} (${s.element}) nổi bật: trọng tâm là ${s.domain}.`);
  }
  const rev = drawn.filter((d) => d.reversed).length;
  if (drawn.length >= 3 && rev * 2 > drawn.length) out.push("Nhiều lá ngược: năng lượng đang bị chặn hoặc hướng vào trong. Có thể đây là lúc nhìn lại hơn là lao tới.");
  return out;
}

const BOARD_ID = "trai-bai";

export function ReadingBoard() {
  const [step, setStep] = useState<Step>("setup");
  const [spreadId, setSpreadId] = useState(SPREADS[1].id);
  const [topic, setTopic] = useState<Topic>("chung");
  const [question, setQuestion] = useState("");
  const [allowReversed, setAllowReversed] = useState(true);
  const [order, setOrder] = useState<number[]>([]);
  const [picks, setPicks] = useState<number[]>([]);
  const [saved, setSaved, ready] = useSessionResult<Spread>("tarot");
  const drawn = useMemo(() => saved?.drawn ?? [], [saved]);
  const flipped = saved?.flipped ?? [];
  const spread = SPREADS.find((s) => s.id === (saved?.spreadId ?? spreadId)) ?? SPREADS[1];
  const shownTopic = saved?.topic ?? topic;
  const shownQuestion = saved?.question ?? question;
  const need = spread.positions.length;
  const notes = useMemo(() => overview(drawn), [drawn]);
  const gate = useUnlock("tarot", { spread: spread.id, topic: shownTopic, drawn });
  const setFlipped = (next: boolean[]) => saved && setSaved({ ...saved, flipped: next });

  // Mỗi lần chuyển bước (chọn kiểu → chọn lá → kết quả), đưa màn hình về đầu khu trải bài.
  // Không làm vậy thì trên điện thoại trang giữ vị trí cuộn cũ (đang ở nút dưới cùng) và rơi xuống cuối.
  // Lần tải đầu (khôi phục kết quả trong thẻ) thì giữ nguyên.
  const phase = !ready ? "loading" : saved ? "result" : step;
  const lastPhase = useRef(phase);
  useEffect(() => {
    const prev = lastPhase.current;
    lastPhase.current = phase;
    if (prev === phase || prev === "loading") return;
    const top = document.getElementById(BOARD_ID);
    if (!top || top.getBoundingClientRect().top >= 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    top.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  }, [phase]);

  const startShuffle = () => {
    setOrder(shuffle(DECK.length));
    setPicks([]);
    setStep("pick");
  };
  const finish = (p: number[]) => {
    setSaved({ spreadId, topic, question, drawn: drawAt(order, p, allowReversed), flipped: Array(p.length).fill(false) });
    setStep("setup");
  };
  const pick = (i: number) => {
    if (picks.includes(i)) return;
    const next = [...picks, i];
    setPicks(next);
    if (next.length === need) finish(next);
  };
  const pickForMe = () => {
    const rest = shuffle(DECK.length).filter((i) => !picks.includes(i));
    finish([...picks, ...rest.slice(0, need - picks.length)]);
  };
  const reset = () => { setStep("setup"); setSaved(null); setPicks([]); };

  if (!ready) return <div role="status" className="h-64 animate-pulse rounded-sm bg-umber/40"><span className="sr-only">Đang tải…</span></div>;

  if (!saved && step === "setup") {
    return (
      <div id={BOARD_ID} className="scroll-mt-24 space-y-9">
        <fieldset>
          <legend className="mb-4 font-display text-2xl">Chọn kiểu trải bài</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {SPREADS.map((s) => (
              <label key={s.id} className={cn("cursor-pointer rounded-sm border p-4 transition-colors", spreadId === s.id ? "border-gold bg-raised" : "border-line/70 bg-umber/50 hover:border-gold/60")}>
                <input type="radio" name="spread" value={s.id} checked={spreadId === s.id} onChange={() => setSpreadId(s.id)} className="sr-only" />
                <span className="block font-display text-xl text-ink">{s.name}</span>
                <span className="mt-1 block text-sm text-soft">{s.summary}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 font-display text-2xl">Chủ đề</legend>
          <div className="flex max-w-lg rounded-sm border border-line bg-deep/50 p-1">
            {TOPICS.map((t) => (
              <label key={t.id} className="relative flex-1 cursor-pointer">
                <input type="radio" name="topic" value={t.id} checked={topic === t.id} onChange={() => setTopic(t.id)} className="peer sr-only" />
                <span className="flex h-10 items-center justify-center rounded-sm px-2 text-center text-sm text-soft peer-checked:bg-gold peer-checked:font-medium peer-checked:text-deep peer-focus-visible:outline-2 peer-focus-visible:outline-gold-soft">{t.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="max-w-lg space-y-2">
          <label htmlFor="tarot-q" className="block text-sm font-medium text-soft">Câu hỏi của bạn (không bắt buộc)</label>
          <textarea id="tarot-q" rows={2} maxLength={200} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ví dụ: Mình nên chú ý điều gì trong công việc tháng này?" className="w-full rounded-sm border border-line bg-deep/50 px-3 py-2 text-ink placeholder:text-muted focus:border-gold focus:outline-none" />
          <p className="text-sm text-muted">Câu hỏi mở (“điều gì”, “làm sao”) thường hữu ích hơn câu hỏi có/không. Câu hỏi chỉ nằm trên máy bạn, không được gửi đi; đóng thẻ trình duyệt là mất.</p>
        </div>
        <label className="flex items-center gap-3 text-soft">
          <input type="checkbox" checked={allowReversed} onChange={(e) => setAllowReversed(e.target.checked)} className="size-4 accent-[var(--color-gold)]" />
          Dùng lá ngược
        </label>
        <Button size="lg" onClick={startShuffle}><Shuffle className="size-4" aria-hidden="true" />Xáo bài</Button>
      </div>
    );
  }

  if (!saved) {
    return (
      <div id={BOARD_ID} className="scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl">Chọn {need} lá</h2>
            <p className="mt-1 text-soft" aria-live="polite">Hít một hơi, nghĩ về câu hỏi, rồi chọn theo cảm giác. Đã chọn {picks.length} trên {need}.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={pickForMe}><Sparkles className="size-4" aria-hidden="true" />Chọn giúp tôi</Button>
            <Button variant="ghost" onClick={reset}>Quay lại</Button>
          </div>
        </div>
        <ul className="mt-6 grid grid-cols-8 gap-1.5 sm:grid-cols-13" aria-label="Bộ bài đã xáo, úp mặt">
          {order.map((_, i) => (
            <li key={i}>
              <button type="button" onClick={() => pick(i)} disabled={picks.includes(i)} aria-label={`Lá úp thứ ${i + 1}`} className={cn("block w-full rounded-md transition-transform hover:-translate-y-1 focus-visible:-translate-y-1 focus-visible:outline-2 focus-visible:outline-gold-soft motion-reduce:transition-none", picks.includes(i) && "pointer-events-none opacity-20")}>
                <CardBack />
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const allOpen = flipped.every(Boolean);
  return (
    <div id={BOARD_ID} className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl">{spread.name}</h2>
          {shownQuestion && <p className="mt-1 max-w-[68ch] text-soft">Câu hỏi: “{shownQuestion}”</p>}
        </div>
        <div className="flex gap-2">
          {!allOpen && <Button variant="outline" onClick={() => setFlipped(flipped.map(() => true))}>Lật tất cả</Button>}
          <Button variant="ghost" onClick={reset}><RotateCcw className="size-4" aria-hidden="true" />Trải bài mới</Button>
        </div>
      </div>
      <ol className={cn("mt-8 grid gap-4", need === 1 ? "max-w-[12rem] grid-cols-1" : need <= 3 ? "max-w-xl grid-cols-3" : "grid-cols-3 sm:grid-cols-5")}>
        {drawn.map((d, i) => (
          <li key={i} className="text-xs sm:text-sm">
            <p className="mb-1.5 truncate text-center text-muted">{i + 1}. {spread.positions[i].name}</p>
            <button type="button" onClick={() => setFlipped(flipped.map((f, j) => (j === i ? true : f)))} aria-label={flipped[i] ? `${DECK[d.card].name}${d.reversed ? " (ngược)" : ""}` : `Lật lá ở vị trí ${spread.positions[i].name}`} className="block w-full perspective-distant">
              <span className={cn("relative block transition-transform duration-700 transform-3d motion-reduce:transition-none", flipped[i] && "rotate-y-180")}>
                <span className="block backface-hidden"><CardBack /></span>
                <span className="absolute inset-0 block rotate-y-180 backface-hidden"><CardFace card={DECK[d.card]} reversed={d.reversed} className="h-full" /></span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-12 space-y-8">
        {drawn.map((d, i) => {
          if (!flipped[i] || (i > 0 && !gate.unlocked)) return null;
          const c = DECK[d.card];
          const line = topicLine(c.id, shownTopic, d.reversed);
          const detail = detailOf(c.id);
          // Trải 1 lá: miễn phí tên lá và từ khóa; phần diễn giải cần mở.
          const full = gate.unlocked || need > 1;
          return (
            <article key={i} className="relative pl-5">
              <span className={cn("absolute top-2 bottom-1 left-0 w-0.5", d.reversed ? "bg-hoa" : "bg-moc")} aria-hidden="true" />
              <p className="text-sm text-muted">{i + 1}. {spread.positions[i].name}: {spread.positions[i].about}</p>
              <h3 className="mt-1 font-display text-2xl text-ink"><Link href={`/tarot/bai/${c.slug}`} className="hover:text-gold-soft">{c.name}</Link>{d.reversed && <span className="text-lg text-hoa"> (ngược)</span>}</h3>
              <p className="text-sm text-gold-soft">{d.reversed ? c.rev : c.up}</p>
              {full && <p className="mt-2 max-w-[68ch] text-soft">{(d.reversed ? detail.rev : detail.up)[0]}</p>}
              {full && <p className="mt-2 max-w-[68ch] text-soft"><span className="text-ink">{shownTopic === "chung" ? "Lời khuyên" : TOPICS.find((t) => t.id === shownTopic)!.name}:</span> {line}</p>}
              {full && <p className="mt-2 max-w-[68ch] text-soft"><span className="text-ink">Tự hỏi:</span> {detail.ask[0]}</p>}
              {full && <p className="mt-2 text-sm"><Link href={`/tarot/bai/${c.slug}`} className="text-gold-soft underline-offset-4 hover:underline">Đọc đầy đủ ý nghĩa lá {c.name}</Link></p>}
            </article>
          );
        })}
        {!gate.unlocked && flipped.some((f, i) => f && (need === 1 || i > 0)) && <PaywallPanel gate={gate} what={need === 1 ? "diễn giải lá bài" : "ý nghĩa các lá còn lại và phần nhìn tổng thể"} />}
        {allOpen && gate.unlocked && (
          <section aria-labelledby="tong-hop" className="rounded-sm border border-line/70 bg-umber/50 p-5">
            <h3 id="tong-hop" className="font-display text-2xl">Nhìn tổng thể</h3>
            <ul className="mt-2 max-w-[68ch] space-y-2 text-soft">
              {notes.map((n) => <li key={n}>{n}</li>)}
              <li>Hãy đọc các lá như một câu chuyện: lá nào chạm vào bạn nhất? Nó gợi nhớ tới điều gì đang xảy ra? Ý nghĩa bạn tự nhận ra thường đúng với bạn hơn mọi lời diễn giải.</li>
            </ul>
            <p className="mt-4 text-sm text-muted">Tarot là công cụ để tự đặt câu hỏi và suy ngẫm, không dự đoán được tương lai. Đừng dựa vào lá bài để quyết định chuyện sức khỏe, pháp lý, tài chính hay các mối quan hệ quan trọng.</p>
          </section>
        )}
      </div>
    </div>
  );
}
