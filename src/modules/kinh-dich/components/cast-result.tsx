import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Paywall } from "@/modules/billing/components/paywall";
import { isYang, lineName, type Hexagram } from "../data/hexagrams";
import { trigramById } from "../data/trigrams";
import { branchName, readingGuide, type CastResult, type Focus, type MaiHoaDetail } from "../engine/cast";
import { LinesFigure } from "./figure";

function HexCard({ hex, moving, role }: { hex: Hexagram; moving?: number[]; role: string }) {
  const up = trigramById(hex.upper), lo = trigramById(hex.lower);
  return (
    <div className="flex items-center gap-5">
      <LinesFigure bits={hex.bits} moving={moving} label={`Hình quẻ ${hex.fullName}`} className="mr-3 w-20 shrink-0 sm:w-24" />
      <div>
        <p className="text-sm text-muted">{role}</p>
        <p className="font-display text-2xl text-ink sm:text-3xl"><Link href={`/kinh-dich/que/${hex.slug}`} className="hover:text-gold-soft">{hex.n}. {hex.fullName}</Link></p>
        <p className="text-sm text-gold-soft">{hex.key}</p>
        <p className="mt-1 text-xs text-muted">{up.image} ({up.name}) trên {lo.image} ({lo.name})</p>
      </div>
    </div>
  );
}

function FocusBlock({ f, main }: { f: Focus; main: boolean }) {
  let title: string, text: string, gloss: string | null = null;
  if (f.kind === "judgment") { title = `Lời quẻ ${f.hex.name}`; text = f.hex.judgment; gloss = f.hex.reading; }
  else if (f.kind === "all") { title = f.hex.n === 1 ? "Dụng Cửu" : "Dụng Lục"; [text, gloss] = f.hex.all!; }
  else { title = `Hào ${lineName(f.pos, isYang(f.hex.bits, f.pos))}, quẻ ${f.hex.name}`; [text, gloss] = f.hex.lines[f.pos]; }
  return (
    <div className={cn("relative pl-5", !main && "opacity-90")}>
      <span className={cn("absolute top-1.5 bottom-1 left-0 w-0.5", main ? "bg-gold" : "bg-line")} aria-hidden="true" />
      <p className="text-sm text-muted">{main ? "Trọng tâm" : "Đọc thêm"}: {title}</p>
      <p className="mt-1 font-display text-xl text-ink">{text}</p>
      {gloss && <p className="mt-1 max-w-[68ch] text-soft">{gloss}</p>}
    </div>
  );
}

export function CastResultView({ cast, question, mai }: { cast: CastResult; question: string; mai?: MaiHoaDetail | null }) {
  const guide = readingGuide(cast);
  const { primary, relating, nuclear, moving } = cast;
  return (
    <div className="space-y-12">
      {question && <p className="max-w-[68ch] text-soft">Câu hỏi: “{question}”</p>}

      <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
        <HexCard hex={primary} moving={moving} role="Bản quẻ: tình hình hiện tại" />
        {relating && <><ArrowRight className="hidden size-6 text-muted sm:block" aria-hidden="true" /><HexCard hex={relating} role="Biến quẻ: hướng chuyển" /></>}
      </div>

      {mai && (
        <p className="max-w-[68ch] text-sm text-muted">
          Lập theo Mai Hoa: ngày {mai.lunar.day} tháng {mai.lunar.month}{mai.lunar.isLeapMonth ? " nhuận" : ""} năm {branchName(mai.yearBranch)} ({mai.yearBranch}), giờ {branchName(mai.hourBranch)} ({mai.hourBranch}).
          {" "}Năm + tháng + ngày = {mai.yearBranch + mai.lunar.month + mai.lunar.day}, chia 8 dư {mai.upperNumber} ra thượng quái; cộng giờ được {mai.yearBranch + mai.lunar.month + mai.lunar.day + mai.hourBranch}, chia 8 dư {mai.lowerNumber} ra hạ quái, chia 6 dư {mai.movingLine} là hào động.
        </p>
      )}

      <Paywall module="kinh-dich" data={{ values: cast.values, mai: mai ? [mai.lunar, mai.hourBranch] : null }} what="lời quẻ, hào động, biến quẻ và hỗ quẻ">
      <div className="space-y-12">
      <section aria-labelledby="trong-tam" className="rounded-sm border border-line/70 bg-umber/50 p-5 sm:p-6">
        <h2 id="trong-tam" className="font-display text-2xl">Đọc quẻ thế nào</h2>
        <p className="mt-1 text-sm text-muted">{moving.length} hào động. {guide.rule}</p>
        <div className="mt-5 space-y-5">
          {guide.focus.map((f, i) => <FocusBlock key={i} f={f} main={i === 0} />)}
        </div>
      </section>

      <section aria-labelledby="ban-que">
        <h2 id="ban-que" className="text-3xl">Bản quẻ {primary.name}</h2>
        <dl className="mt-4 grid max-w-[68ch] gap-x-6 gap-y-3 sm:grid-cols-[7rem_1fr]">
          <dt className="text-muted">Lời quẻ</dt><dd className="text-ink">{primary.judgment}</dd>
          <dt className="text-muted">Lời tượng</dt><dd className="text-soft">{primary.image}</dd>
          <dt className="text-muted">Ý nghĩa</dt><dd className="text-soft">{primary.reading}</dd>
        </dl>
        {moving.length > 0 && (
          <>
            <h3 className="mt-8 font-display text-2xl">Hào động</h3>
            <ol className="mt-3 max-w-[68ch] space-y-3">
              {moving.map((pos) => (
                <li key={pos}>
                  <p className="text-sm text-hoa">Hào {pos + 1}: {lineName(pos, isYang(primary.bits, pos))}</p>
                  <p className="text-ink">{primary.lines[pos][0]}</p>
                  <p className="text-soft">{primary.lines[pos][1]}</p>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>

      {relating && (
        <section aria-labelledby="bien-que">
          <h2 id="bien-que" className="text-3xl">Biến quẻ {relating.name}</h2>
          <p className="mt-2 max-w-[68ch] text-soft">Các hào động đổi âm dương, cho ra quẻ này: nơi sự việc đang hướng tới nếu mọi thứ tiếp diễn.</p>
          <dl className="mt-4 grid max-w-[68ch] gap-x-6 gap-y-3 sm:grid-cols-[7rem_1fr]">
            <dt className="text-muted">Lời quẻ</dt><dd className="text-ink">{relating.judgment}</dd>
            <dt className="text-muted">Ý nghĩa</dt><dd className="text-soft">{relating.reading}</dd>
          </dl>
        </section>
      )}

      <section aria-labelledby="ho-que" className="flex flex-wrap items-start gap-5">
        <LinesFigure bits={nuclear.bits} className="w-12 shrink-0" />
        <div className="max-w-[60ch]">
          <h2 id="ho-que" className="font-display text-2xl">Hỗ quẻ <Link href={`/kinh-dich/que/${nuclear.slug}`} className="hover:text-gold-soft">{nuclear.fullName}</Link></h2>
          <p className="mt-1 text-soft">Lấy các hào 2–3–4 và 3–4–5 của bản quẻ ghép lại: phần diễn biến bên trong, ít thấy từ bên ngoài. Gợi ý: {nuclear.key.toLowerCase()}.</p>
        </div>
      </section>

      </div>
      </Paywall>

      <p className="max-w-[68ch] text-sm text-muted">Kinh Dịch là kho tàng triết lý cổ, không phải công cụ dự đoán đã được kiểm chứng. Hãy đọc lời quẻ như một góc nhìn để tự suy ngẫm; đừng dựa vào quẻ để quyết định chuyện sức khỏe, pháp lý, tài chính hay các mối quan hệ quan trọng.</p>
    </div>
  );
}
