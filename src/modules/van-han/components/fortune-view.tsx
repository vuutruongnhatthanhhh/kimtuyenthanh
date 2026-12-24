"use client";

import { Printer } from "lucide-react";
import Link from "next/link";
import { useMemo, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { BaziChart } from "@/modules/bat-tu/domain/types";
import { TEN_GOD_NAMES } from "@/modules/bat-tu/engine/tables";
import { Paywall } from "@/modules/billing/components/paywall";
import { ELEMENT_NAMES, STEMS, STEM_ELEMENTS } from "@/modules/lich/can-chi";
import { PERSONAL_YEAR } from "@/modules/than-so-hoc/knowledge/cycles";
import { AREA_NAMES, AREA_SHORT, FEATURED_YEAR, FORTUNE_ENGINE_VERSION, FORTUNE_KNOWLEDGE_VERSION } from "../config";
import { OVERALL_LABEL, TONE_LABEL, computeFortune, type AreaReading, type FortuneResult, type MonthReading } from "../engine/fortune";
import { PILLAR_AREA, RELATION_NAMES, TAI_TUE_NAMES } from "../knowledge/relations";
import { ScoreDots } from "./score-dots";

function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
      <h2 id={`${id}-h`} className="text-3xl sm:text-4xl">{title}</h2>
      {lead && <p className="mt-1.5 max-w-[68ch] text-muted">{lead}</p>}
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}

function Item({ title, children, tone }: { title: ReactNode; children: ReactNode; tone?: "support" | "challenge" }) {
  return (
    <article className="relative pl-5">
      <span className={cn("absolute top-2 bottom-1 left-0 w-0.5", tone === "support" ? "bg-moc" : tone === "challenge" ? "bg-hoa" : "bg-line")} aria-hidden="true" />
      <h3 className="font-display text-xl text-ink">{title}</h3>
      <div className="mt-1 max-w-[68ch] space-y-2 text-soft">{children}</div>
    </article>
  );
}

function AreaBlock({ a }: { a: AreaReading }) {
  return (
    <Item title={<span className="flex flex-wrap items-center gap-x-4 gap-y-1">{AREA_NAMES[a.id]}<ScoreDots score={a.score} /></span>} tone={a.score >= 4 ? "support" : a.score <= 2 ? "challenge" : undefined}>
      <p>{a.text}</p>
      <p className="text-ink"><span className="text-gold-soft">Gợi ý: </span>{a.advice}</p>
    </Item>
  );
}

const TONE_CLASS: Record<MonthReading["tone"], string> = { thuan: "border-moc/50 text-moc", binh: "border-line text-muted", "than-trong": "border-hoa/50 text-hoa" };
const dm = (s: { day: number; month: number }) => `${s.day}/${s.month}`;

function Months({ f }: { f: FortuneResult }) {
  const names = (list: number[]) => list.map((i) => `tháng ${f.months[i - 1].name}`).join(", ");
  return (
    <Section id="muoi-hai-thang" title="Mười hai tháng trong năm" lead="Tháng Bát Tự đổi theo tiết khí chứ không theo âm lịch; ngày bắt đầu bên dưới là ngày dương lịch của tiết, có thể lệch một ngày tùy múi giờ.">
      {(f.bestMonths.length > 0 || f.cautiousMonths.length > 0) && (
        <div className="grid max-w-[68ch] gap-3 sm:grid-cols-2">
          {f.bestMonths.length > 0 && <p className="rounded-sm border border-moc/40 bg-umber/50 p-4 text-soft"><span className="block text-sm font-medium text-moc">Tháng thuận nhất</span>{names(f.bestMonths)}</p>}
          {f.cautiousMonths.length > 0 && <p className="rounded-sm border border-hoa/40 bg-umber/50 p-4 text-soft"><span className="block text-sm font-medium text-hoa">Tháng nên thận trọng</span>{names(f.cautiousMonths)}</p>}
        </div>
      )}
      <ol className="max-w-3xl divide-y divide-line/60 border-y border-line/60">
        {f.months.map((m) => (
          <li key={m.index} className="grid gap-x-5 gap-y-1 py-4 sm:grid-cols-[9.5rem_1fr]">
            <div>
              <p className="font-display text-xl">{m.name}</p>
              <p className="text-sm text-muted">từ khoảng {dm(m.start)}</p>
            </div>
            <div>
              <p className="flex flex-wrap items-center gap-3"><span className={cn("rounded-full border px-2.5 py-0.5 text-sm font-medium", TONE_CLASS[m.tone])}>{TONE_LABEL[m.tone]}</span><ScoreDots score={m.score} /></p>
              <p className="mt-1.5 text-soft">{m.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function FortuneView({ chart, year = FEATURED_YEAR, actions }: { chart: BaziChart; year?: number; actions?: ReactNode }) {
  const f = useMemo(() => computeFortune(chart, year), [chart, year]);
  const dmEl = STEM_ELEMENTS[chart.dayMaster];
  const first = f.areas[0], rest = f.areas.slice(1);
  const py = PERSONAL_YEAR[f.personalYear];
  const allRelations = f.relations;

  return (
    <div className="mx-auto max-w-4xl px-4 pt-12 pb-10 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <p className="text-sm font-medium tracking-wide text-gold uppercase">Vận hạn năm {year}</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">{chart.input.name ? `Năm ${f.name} của ${chart.input.name}` : `Năm ${f.name} của bạn`}</h1>
          <p className="mt-3 max-w-[68ch] text-soft">
            Nhật chủ {STEMS[chart.dayMaster]} {ELEMENT_NAMES[dmEl]}. Năm {f.name} (nạp âm {f.napAm}) là năm <strong className="font-medium text-ink">{TEN_GOD_NAMES[f.stemGod]}</strong> đối với bạn.
          </p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          {actions}
          <Button variant="outline" onClick={() => window.print()}><Printer className="size-4" aria-hidden="true" />In</Button>
          <Button asChild variant="ghost"><Link href="/van-han/xem-van-han">Xem cho người khác</Link></Button>
        </div>
      </header>

      <section aria-label="Tóm tắt năm" className="parchment old-frame mt-8 grid gap-8 rounded-sm p-6 sm:p-9 md:grid-cols-[1.35fr_1fr]">
        <div>
          <p className="text-sm font-medium text-[#8a3f1d]">{OVERALL_LABEL[f.overall]}</p>
          <p className="mt-2 flex items-center gap-3"><ScoreDots score={f.overall} /><span className="text-sm text-[#553923]">{f.overall}/5 tổng quan</span></p>
          <h2 className="mt-4 text-3xl sm:text-4xl">{f.theme}</h2>
          <p className="mt-4 text-[#3f2a18]">{f.tagline}</p>
          <p className="mt-4 text-sm text-[#553923]">{f.fitText}</p>
        </div>
        <dl className="space-y-3 self-center">
          {f.areas.map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-4 border-b border-[#6b4423]/25 pb-3 last:border-0 last:pb-0">
              <dt className="font-display text-lg">{AREA_SHORT[a.id]}</dt>
              <dd><ScoreDots score={a.score} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-14 space-y-14">
        <Section id="dau-nam" title="Bức tranh đầu tiên" lead="Phần mở đầu miễn phí: lĩnh vực nhiều người quan tâm nhất.">
          <AreaBlock a={first} />
        </Section>

        <Paywall
          module="van-han"
          data={{ ...chart.input, name: undefined, year }}
          what="ba lĩnh vực còn lại (tiền bạc, tình cảm, sức khỏe), Thái Tuế và hợp xung, năm cá nhân, mười hai tháng và danh sách nên làm, nên tránh"
        >
          <div className="space-y-14">
            <Section id="linh-vuc" title="Ba lĩnh vực còn lại">
              {rest.map((a) => <AreaBlock key={a.id} a={a} />)}
            </Section>

            <Section id="thai-tue" title="Thái Tuế và các mối quan hệ" lead={`Năm ${f.name} đặt cạnh từng trụ trong lá số của bạn.`}>
              {f.taiTue ? (
                <Item title={TAI_TUE_NAMES[f.taiTue.kind]} tone={f.taiTue.kind === "tri" ? undefined : "challenge"}><p>{f.taiTue.text}</p></Item>
              ) : (
                <Item title="Tuổi của bạn không phạm Thái Tuế"><p>Theo cách tính dân gian, chi năm sinh của bạn không trị, xung, hình, hại hay phá chi của năm nay. Đó là điểm nhẹ nhõm, nhưng không có nghĩa năm không có việc cần lo.</p></Item>
              )}
              {f.stemRelation && <Item title={f.stemRelation.kind === "hop" ? "Can năm hợp Nhật chủ" : "Can năm khắc Nhật chủ"} tone={f.stemRelation.kind === "hop" ? "support" : "challenge"}><p>{f.stemRelation.text}</p></Item>}
              {allRelations.length === 0 && !f.stemRelation && <Item title="Không có xung, hợp trực tiếp với các trụ"><p>Chi của năm không xung, hợp, hình, hại hay phá trực tiếp với trụ nào trong lá số. Năm này tác động chủ yếu qua vai trò thập thần và hành của năm.</p></Item>}
              {allRelations.map((r, i) => (
                <Item key={`${r.pillar}${r.kind}${i}`} title={`${RELATION_NAMES[r.kind]} với trụ ${r.pillar === "year" ? "năm" : r.pillar === "month" ? "tháng" : r.pillar === "day" ? "ngày" : "giờ"}`} tone={r.kind === "luc-hop" || r.kind === "tam-hop" ? "support" : "challenge"}>
                  <p>{r.text}</p>
                  <p className="text-sm text-muted">Trụ này đại diện cho {PILLAR_AREA[r.pillar]}.</p>
                </Item>
              ))}
            </Section>

            <Section id="nam-ca-nhan" title={`Năm cá nhân số ${f.personalYear}`} lead="Góc nhìn thứ hai theo Thần số học: ngày và tháng sinh cộng với năm đang xem.">
              <Item title={py.theme} tone="support">
                <p>{py.focus}</p>
                <p className="text-ink"><span className="text-gold-soft">Gợi ý: </span>{py.advice}</p>
              </Item>
            </Section>

            <Months f={f} />

            <Section id="viec-nen-lam" title="Nên làm và nên tránh">
              <div className="grid max-w-3xl gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-xl">Nên làm</h3>
                  <ul className="mt-2 space-y-1.5 text-soft">{f.dos.map((s) => <li key={s} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-moc" aria-hidden="true" />{s}</li>)}</ul>
                </div>
                <div>
                  <h3 className="font-display text-xl">Nên tránh</h3>
                  <ul className="mt-2 space-y-1.5 text-soft">{f.donts.map((s) => <li key={s} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-hoa" aria-hidden="true" />{s}</li>)}</ul>
                </div>
              </div>
            </Section>

            <Section id="co-so" title="Cách đọc và cơ sở">
              <dl className="grid max-w-[68ch] gap-x-6 gap-y-2 text-sm sm:grid-cols-[11rem_1fr]">
                <dt className="text-muted">Năm</dt><dd className="text-soft">Năm {f.name} theo Bát Tự bắt đầu từ Lập Xuân, khoảng 4/2, không theo mùng một Tết.</dd>
                <dt className="text-muted">Cách tính điểm</dt><dd className="text-soft">Điểm mỗi lĩnh vực xuất phát từ thập thần của năm đối với Nhật chủ, được cộng hoặc trừ theo việc hành của năm giúp hay làm nặng lá số của bạn, và theo xung hợp với trụ liên quan. Điểm là thước đo xu hướng, không phải con số chính xác.</dd>
                <dt className="text-muted">Tháng</dt><dd className="text-soft">Tháng Bát Tự đổi tại tiết khí. Điểm tháng xét thập thần và hành của tháng, cùng quan hệ chi tháng với chi ngày sinh của bạn.</dd>
                <dt className="text-muted">Phiên bản</dt><dd className="text-soft">Bộ tính {FORTUNE_ENGINE_VERSION}, nội dung {FORTUNE_KNOWLEDGE_VERSION}</dd>
              </dl>
              <p className="max-w-[68ch] text-sm text-muted">Vận hạn là hệ thống quan niệm truyền thống, chưa được khoa học chứng minh có khả năng dự đoán. Hãy xem như một gợi ý để suy ngẫm và lập kế hoạch, đừng dựa vào đây để quyết định chuyện sức khỏe, pháp lý hay tài chính. Cần xem sâu hơn về lá số gốc, mở <Link href="/bat-tu/ket-qua" className="underline underline-offset-4 hover:text-soft">Bát Tự đầy đủ</Link>.</p>
            </Section>
          </div>
        </Paywall>

        <p className="max-w-[68ch] border-t border-line/70 pt-5 text-sm text-muted">Nội dung mang tính văn hóa và tham khảo, do Kim Tuyền Thanh biên soạn theo cách đọc Bát Tự phổ biến. Phép tính chạy từ ngày sinh bạn nhập; thông tin này không được lưu và không đưa vào đường dẫn.</p>
      </div>
    </div>
  );
}
