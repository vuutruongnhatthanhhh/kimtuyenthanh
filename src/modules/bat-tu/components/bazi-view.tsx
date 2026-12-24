"use client";

import { Printer } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Paywall } from "@/modules/billing/components/paywall";
import { Button } from "@/components/ui/button";
import { BRANCHES, ELEMENT_NAMES, STEMS, STEM_ELEMENTS, type Element } from "@/modules/lich/can-chi";
import { cn, formatDate, pad2 } from "@/lib/utils";
import { BAZI_ENGINE_VERSION, BAZI_KNOWLEDGE_VERSION, PILLAR_NAMES, type BaziChart, type Pillar, type PillarKey } from "../domain/types";
import { annualPillar } from "../engine/compute";
import { LIFE_STAGE_NAMES, SEASON_NAMES, TEN_GOD_NAMES, branchGod } from "../engine/tables";
import { GROUP_GODS, absentGroups, godPresence, presentPillars } from "../interpretation/summary";
import { DAY_MASTERS } from "../knowledge/day-masters";
import {
  ELEMENT_TEXT, GLOSSARY_BAZI, PILLAR_TEXT, RELATION_TEXT, SEASON_TEXT, SHENSHA_TEXT, STAGE_TEXT, STRENGTH_CAVEAT, STRENGTH_TEXT, UNIMPLEMENTED_BAZI,
} from "../knowledge/others";
import { GOD_GROUP_TEXT, TEN_GODS } from "../knowledge/ten-gods";
import { FEATURED_YEAR } from "@/modules/van-han/config";
import { PillarTable } from "./pillar-table";

const ELEMENTS: Element[] = ["moc", "hoa", "tho", "kim", "thuy"];
const BAR: Record<Element, string> = { moc: "bg-moc", hoa: "bg-hoa", tho: "bg-tho", kim: "bg-kim", thuy: "bg-thuy" };
const TEXT: Record<Element, string> = { moc: "text-moc", hoa: "text-hoa", tho: "text-tho", kim: "text-kim", thuy: "text-thuy" };
const pillarList = (ks: PillarKey[]) => ks.map((k) => PILLAR_NAMES[k].toLowerCase()).join(", ");
const sb = (p: { stem: number; branch: number }) => `${STEMS[p.stem]} ${BRANCHES[p.branch]}`;

const SECTIONS = [
  ["nhat-chu", "Nhật chủ"], ["suc-manh", "Mùa sinh và sức mạnh"], ["ngu-hanh", "Ngũ hành"], ["thap-than", "Thập thần"], ["bon-tru", "Bốn trụ"],
  ["hop-xung", "Hợp, xung, hình, hại"], ["than-sat", "Thần sát"], ["dai-van", "Đại vận"], ["luu-nien", "Lưu niên"], ["co-so", "Cơ sở và quy ước"],
] as const;

function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
      <h2 id={`${id}-h`} className="text-3xl sm:text-4xl">{title}</h2>
      {lead && <p className="mt-1.5 text-muted">{lead}</p>}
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

function ElementChips({ list }: { list: Element[] }) {
  return <span className="inline-flex flex-wrap gap-2">{list.map((e) => <span key={e} className={cn("rounded-full border border-current/40 px-2.5 py-0.5 text-sm font-medium", TEXT[e])}>{ELEMENT_NAMES[e]}</span>)}</span>;
}

function ElementBars({ chart }: { chart: BaziChart }) {
  const max = Math.max(...ELEMENTS.map((e) => chart.elements.withHidden[e]), 1);
  return (
    <div>
      <ul className="space-y-2.5" aria-label="Số chữ theo ngũ hành">
        {ELEMENTS.map((e) => {
          const v = chart.elements.visible[e], h = chart.elements.withHidden[e];
          return (
            <li key={e} className="grid grid-cols-[3rem_1fr_5.5rem] items-center gap-3 text-sm">
              <span className={cn("font-medium", TEXT[e])}>{ELEMENT_NAMES[e]}</span>
              <span className="relative h-3 rounded-full bg-deep/70">
                <span className={cn("absolute inset-y-0 left-0 rounded-full opacity-35", BAR[e])} style={{ width: `${(h / max) * 100}%` }} />
                <span className={cn("absolute inset-y-0 left-0 rounded-full", BAR[e])} style={{ width: `${(v / max) * 100}%` }} />
              </span>
              <span className="text-right text-soft tabular-nums">{v} <span className="text-muted">/ {h}</span></span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-muted">Số đầu: chữ lộ trên tứ trụ (can và khí chính của chi). Số sau và phần nhạt: kể cả mọi tàng can. Đây là số đếm, không phải thang điểm.</p>
    </div>
  );
}

function DayMasterCard({ chart }: { chart: BaziChart }) {
  const dm = DAY_MASTERS[chart.dayMaster];
  const el = STEM_ELEMENTS[chart.dayMaster];
  return (
    <div className="rounded-sm border border-line/70 bg-umber/70 p-6">
      <p className="text-sm text-muted">Nhật chủ</p>
      <p className={cn("mt-1 font-display text-4xl", TEXT[el])}>{STEMS[chart.dayMaster]} {ELEMENT_NAMES[el]}</p>
      <p className="mt-1 text-gold-soft">{dm.title.split("–")[1]?.trim()}</p>
      <p className="mt-3 text-sm text-soft">{dm.image}</p>
      <dl className="mt-5 grid grid-cols-[7rem_1fr] gap-y-1.5 border-t border-line/70 pt-4 text-sm">
        <dt className="text-muted">Mùa sinh</dt><dd>Tháng {BRANCHES[chart.pillars.month!.branch]}, thế {SEASON_NAMES[chart.season]}</dd>
        <dt className="text-muted">Sức mạnh</dt><dd>{STRENGTH_TEXT[chart.strength.verdict].title.replace("Nhật chủ ", "")}</dd>
        {chart.luck && <><dt className="text-muted">Khởi vận</dt><dd>Khoảng {chart.luck.start.years} tuổi {chart.luck.start.months > 0 ? `${chart.luck.start.months} tháng` : ""}</dd></>}
      </dl>
      <div className="mt-5 border-t border-line/70 pt-4"><ElementBars chart={chart} /></div>
    </div>
  );
}

function formatTerm(iso: string, timeZone: string) {
  return new Intl.DateTimeFormat("vi-VN", { timeZone, hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric", hourCycle: "h23" }).format(new Date(iso));
}

export function BaziView({ chart, actions }: { chart: BaziChart; actions?: ReactNode }) {
  const dm = DAY_MASTERS[chart.dayMaster];
  const dmEl = STEM_ELEMENTS[chart.dayMaster];
  const ps = presentPillars(chart);
  const gods = godPresence(chart);
  const absent = absentGroups(chart);
  const strength = STRENGTH_TEXT[chart.strength.verdict];
  const thisYear = new Date().getFullYear();
  const ageNow = thisYear - chart.solar.year;
  const currentLuck = chart.luck?.pillars.filter((l) => l.startYear <= thisYear).at(-1) ?? null;
  const annual = Array.from({ length: 10 }, (_, i) => annualPillar(chart, thisYear + i));
  const elementsMany = ELEMENTS.filter((e) => chart.elements.visible[e] >= 3);
  const elementsNone = ELEMENTS.filter((e) => chart.elements.visible[e] === 0);
  const timeText = chart.clock ? `${pad2(chart.clock.hour)}:${pad2(chart.clock.minute)}` : "không rõ giờ";

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h1 className="text-4xl sm:text-5xl">{chart.input.name ? `Bát Tự của ${chart.input.name}` : "Lá số Bát Tự"}</h1>
          <p className="mt-2 text-soft">
            Sinh ngày {formatDate(chart.solar)}, {timeText}, {chart.input.gender === "nam" ? "nam" : "nữ"}. Năm Bát Tự {sb(chart.pillars.year!)}, Nhật chủ {STEMS[chart.dayMaster]} {ELEMENT_NAMES[dmEl]}.
          </p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          {actions}
          <Button asChild variant="outline"><Link href="/van-han/ket-qua">Vận hạn {FEATURED_YEAR}</Link></Button>
          <Button variant="outline" onClick={() => window.print()}><Printer className="size-4" aria-hidden="true" />In</Button>
          <Button asChild variant="ghost"><Link href="/bat-tu/lap-la-so">Lập lá số mới</Link></Button>
        </div>
      </header>

      {chart.warnings.length > 0 && (
        <details className="mt-5 rounded-sm border border-line bg-umber/70 px-5 py-1">
          <summary className="cursor-pointer py-2.5 text-soft">{chart.warnings.length} lưu ý riêng cho lá số này</summary>
          <ul className="list-disc space-y-2 pb-4 pl-5 text-sm text-soft marker:text-gold">{chart.warnings.map((w) => <li key={w}>{w}</li>)}</ul>
        </details>
      )}

      <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(18rem,1fr)]">
        <PillarTable chart={chart} />
        <DayMasterCard chart={chart} />
      </div>

      <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[13rem_1fr]">
        <nav aria-label="Mục lục Bát Tự" className="no-print min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ol className="flex gap-x-5 overflow-x-auto pb-2 text-sm lg:block lg:border-l lg:border-line">
            {SECTIONS.map(([id, t]) => <li key={id} className="shrink-0"><a href={`#${id}`} className="block py-1.5 text-soft hover:text-gold-soft lg:-ml-px lg:border-l lg:border-transparent lg:pl-4 lg:hover:border-gold">{t}</a></li>)}
          </ol>
        </nav>

        <div className="min-w-0 space-y-16">
          <p className="max-w-[68ch] border-l-2 border-gold pl-5 text-sm text-soft">Tứ trụ, tàng can, thập thần và đại vận được tính tự động và kiểm thử với thư viện độc lập. Phần diễn giải do Kim Tuyền Thanh biên soạn theo quan niệm Tử Bình phổ biến, mang tính tham khảo.</p>

          <Section id="nhat-chu" title={dm.title} lead="Can của trụ ngày đại diện cho chính bạn. Mọi chữ khác được đọc trong quan hệ với Nhật chủ.">
            <Item title="Hình tượng">{dm.image}</Item>
            <Item title="Khí chất">{dm.nature}</Item>
            <div className="grid max-w-[68ch] gap-6 pl-5 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-xl">Điểm mạnh</h3>
                <ul className="mt-2 space-y-1.5 text-soft">{dm.strengths.map((s) => <li key={s} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-moc" aria-hidden="true" />{s}</li>)}</ul>
              </div>
              <div>
                <h3 className="font-display text-xl">Điều cần lưu ý</h3>
                <ul className="mt-2 space-y-1.5 text-soft">{dm.watch.map((s) => <li key={s} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-hoa" aria-hidden="true" />{s}</li>)}</ul>
              </div>
            </div>
            <Item title="Công việc">{dm.work}</Item>
            <Item title="Các mối quan hệ">{dm.relationships}</Item>
            <Item title="Hướng phát triển">{dm.growth}</Item>
          </Section>

          <Paywall module="bat-tu" data={{ ...chart.input, name: undefined }} what="mùa sinh và sức mạnh, ngũ hành, thập thần, hợp xung, thần sát, đại vận và lưu niên">
          <div className="space-y-16">
          <Section id="suc-manh" title="Mùa sinh và sức mạnh" lead={`Sinh tháng ${BRANCHES[chart.pillars.month!.branch]}, hành ${ELEMENT_NAMES[dmEl]} của Nhật chủ ở thế ${SEASON_NAMES[chart.season]}.`}>
            <Item title={`Thế ${SEASON_NAMES[chart.season]}`}>{SEASON_TEXT[chart.season]}</Item>
            <ul className="max-w-[68ch] divide-y divide-line/60 border-y border-line/60">
              {chart.strength.factors.map((f) => (
                <li key={f.id} className="flex gap-4 py-3">
                  <span className={cn("mt-0.5 w-16 shrink-0 text-sm font-medium", f.ok ? "text-moc" : "text-muted")}>{f.ok ? "Có" : "Không"}</span>
                  <span><span className="font-medium text-ink">{{ "dac-lenh": "Đắc lệnh", "dac-dia": "Đắc địa", "dac-the": "Đắc thế" }[f.id]}.</span> <span className="text-soft">{f.detail}</span></span>
                </li>
              ))}
            </ul>
            <Item title={strength.title} tone={chart.strength.verdict === "can-bang" ? undefined : "support"}>
              <p>{strength.text}</p>
              {chart.strength.supportive.length > 0 && (
                <div className="space-y-2 pt-1">
                  <p className="flex flex-wrap items-center gap-2">Hành giúp cân bằng: <ElementChips list={chart.strength.supportive} /></p>
                  <p className="flex flex-wrap items-center gap-2">Hành nên tiết chế: <ElementChips list={chart.strength.draining} /></p>
                </div>
              )}
              <p className="text-sm text-muted">{STRENGTH_CAVEAT}</p>
            </Item>
          </Section>

          <Section id="ngu-hanh" title="Ngũ hành" lead="Năm hành trong tám chữ cho biết những chất liệu bạn có sẵn.">
            <div className="max-w-md"><ElementBars chart={chart} /></div>
            {elementsMany.map((e) => <Item key={e} title={`${ELEMENT_NAMES[e]} nhiều`} tone="challenge"><p>{ELEMENT_TEXT[e].many}</p></Item>)}
            {elementsNone.map((e) => (
              <Item key={e} title={`${ELEMENT_NAMES[e]} không lộ`}>
                <p>{ELEMENT_TEXT[e].few}{chart.elements.withHidden[e] > 0 && ` Hành ${ELEMENT_NAMES[e]} vẫn có trong tàng can, nên là phần tiềm ẩn hơn là vắng hẳn.`}</p>
                <p className="text-sm">Gợi ý nuôi dưỡng: {ELEMENT_TEXT[e].nourish}</p>
              </Item>
            ))}
            {elementsMany.length === 0 && elementsNone.length === 0 && <Item title="Tương đối đủ đầy">Không hành nào vắng mặt hay chiếm quá nhiều trên tám chữ. Bạn có chất liệu của cả năm hành; điều quan trọng là hành nào được dùng đúng lúc.</Item>}
            <details className="group max-w-[68ch] pl-5">
              <summary className="cursor-pointer text-sm text-muted underline decoration-line underline-offset-4 hover:text-gold-soft">Ý nghĩa năm hành</summary>
              <dl className="mt-3 space-y-3 text-sm">{ELEMENTS.map((e) => <div key={e}><dt className={cn("font-medium", TEXT[e])}>{ELEMENT_NAMES[e]}</dt><dd className="text-soft">{ELEMENT_TEXT[e].nature}</dd></div>)}</dl>
            </details>
          </Section>

          <Section id="thap-than" title="Thập thần" lead="Mười vai trò mà các chữ khác đóng đối với Nhật chủ.">
            {gods.filter((g) => g.present).sort((a, b) => Number(b.prominent) - Number(a.prominent)).map((g) => {
              const t = TEN_GODS[g.god];
              const where = [g.stems.length && `can trụ ${pillarList(g.stems)}`, g.branches.length && `khí chính chi trụ ${pillarList(g.branches)}`, g.hiddenOnly.length && `ẩn trong chi trụ ${pillarList(g.hiddenOnly)}`].filter(Boolean).join("; ");
              return (
                <Item key={g.god} title={<>{TEN_GOD_NAMES[g.god]}{g.prominent && <span className="ml-2 align-middle text-sm font-sans text-gold-soft">nổi bật</span>}</>} tone={g.prominent ? "support" : undefined}>
                  <p className="text-sm text-muted">{t.relation}. Có ở: {where}.</p>
                  <p>{t.essence}</p>
                  <p><span className="text-ink">Mặt sáng:</span> {t.light} <span className="text-ink">Mặt cần lưu ý:</span> {t.shadow}</p>
                  {g.prominent && <p>{t.prominent}</p>}
                  {!g.stems.length && !g.branches.length && <p className="text-sm text-muted">Chỉ ẩn trong tàng can phụ nên ảnh hưởng kín đáo.</p>}
                </Item>
              );
            })}
            {absent.map((group) => (
              <Item key={group} title={`Vắng ${GOD_GROUP_TEXT[group].name}`} tone="challenge">
                <p>Trong tám chữ, kể cả tàng can, không có {GOD_GROUP_TEXT[group].name} ({GOD_GROUP_TEXT[group].meaning}).</p>
                <p>{TEN_GODS[GROUP_GODS[group][1]].absent}</p>
              </Item>
            ))}
          </Section>

          <Section id="bon-tru" title="Bốn trụ" lead="Mỗi trụ ứng với một vùng đời sống và một giai đoạn tuổi.">
            {ps.map((p: Pillar) => {
              const bg = branchGod(chart.dayMaster, p.branch);
              return (
                <Item key={p.key} title={`Trụ ${PILLAR_NAMES[p.key].toLowerCase()}: ${sb(p)}`}>
                  <p className="text-sm text-muted">{PILLAR_TEXT[p.key].realm}; ứng với {PILLAR_TEXT[p.key].age}. Nạp âm {p.napAm.name}.</p>
                  {p.stemGod ? <p>Can {STEMS[p.stem]} là {TEN_GOD_NAMES[p.stemGod]} ({TEN_GODS[p.stemGod].keywords.toLowerCase()}), chi {BRANCHES[p.branch]} mang khí chính {TEN_GOD_NAMES[bg]} ({TEN_GODS[bg].keywords.toLowerCase()}).</p> : <p>Can ngày là Nhật chủ. Chi ngày {BRANCHES[p.branch]} mang khí chính {TEN_GOD_NAMES[bg]} ({TEN_GODS[bg].keywords.toLowerCase()}), cho biết điều bạn tìm kiếm trong đời sống riêng.</p>}
                  <p>Nhật chủ ở thế {LIFE_STAGE_NAMES[p.stage]} tại đây: {STAGE_TEXT[p.stage]}.{p.voidByDay && " Chi này rơi vào Không vong của trụ ngày."}</p>
                </Item>
              );
            })}
          </Section>

          <Section id="hop-xung" title="Hợp, xung, hình, hại" lead="Quan hệ giữa các can, các chi trong lá số.">
            {chart.relations.length === 0 && <p className="max-w-[68ch] text-soft">Các chữ trong lá số không tạo thành cặp hợp, xung, hình, hại nào đáng kể. Các lực khá độc lập với nhau.</p>}
            {chart.relations.map((r, i) => {
              const t = RELATION_TEXT[r.kind];
              const chars = r.kind.startsWith("can") ? r.chars.map((c) => STEMS[c]) : r.chars.map((c) => BRANCHES[c]);
              return (
                <Item key={`${r.kind}-${i}`} title={`${t.name}: ${chars.join(" – ")}`} tone={r.kind.includes("hop") || r.kind === "tam-hoi" ? "support" : "challenge"}>
                  <p className="text-sm text-muted">Giữa trụ {pillarList(r.pillars)}{r.element && `, hướng về hành ${ELEMENT_NAMES[r.element]}`}.</p>
                  <p>{t.text}</p>
                </Item>
              );
            })}
          </Section>

          <Section id="than-sat" title="Thần sát" lead="Một số sao phụ phổ biến. Thần sát chỉ tô điểm thêm, không quyết định lá số.">
            {chart.shenSha.length === 0 && <p className="text-soft">Không có thần sát nào trong danh sách Kim Tuyền Thanh đang tính.</p>}
            {chart.shenSha.map((s) => (
              <Item key={s.id} title={SHENSHA_TEXT[s.id].name}>
                <p className="text-sm text-muted">Tại trụ {pillarList(s.pillars)}. {s.basis}.</p>
                <p>{SHENSHA_TEXT[s.id].text}</p>
              </Item>
            ))}
          </Section>

          <Section id="dai-van" title="Đại vận" lead={chart.luck ? `Mỗi vận mười năm. ${chart.luck.forward ? "Đi thuận" : "Đi nghịch"} vì năm sinh ${STEMS[chart.pillars.year!.stem]} là can ${chart.pillars.year!.stem % 2 === 0 ? "dương" : "âm"} và giới tính ${chart.input.gender === "nam" ? "nam" : "nữ"}.` : undefined}>
            {chart.luck && (
              <>
                <p className="max-w-[68ch] text-soft">
                  Khởi vận sau khi sinh khoảng {chart.luck.start.years} năm {chart.luck.start.months} tháng {chart.luck.start.days} ngày, tức khoảng tháng {pad2(chart.luck.startDate.month)}/{chart.luck.startDate.year}. Tính theo khoảng cách từ lúc sinh tới tiết {chart.luck.forward ? "kế tiếp" : "liền trước"}: ba ngày ứng với một năm.
                </p>
                <ol className="grid gap-3 sm:grid-cols-3 lg:grid-cols-3">
                  {chart.luck.pillars.map((l) => {
                    const current = currentLuck?.index === l.index;
                    return (
                      <li key={l.index} className={cn("rounded-sm border p-4", current ? "border-gold bg-raised" : "border-line/70 bg-umber/50")} aria-current={current ? "step" : undefined}>
                        <p className={cn("flex items-baseline justify-between gap-2 text-sm", current ? "text-soft" : "text-muted")}><span>{l.startAge}–{l.startAge + 9} tuổi</span><span>{l.startYear}–{l.startYear + 9}</span></p>
                        <p className="mt-1 font-display text-2xl"><span className={TEXT[STEM_ELEMENTS[l.stem]]}>{STEMS[l.stem]}</span> {BRANCHES[l.branch]}</p>
                        <p className="text-sm text-soft">{TEN_GOD_NAMES[l.stemGod]} · {TEN_GOD_NAMES[l.branchGod]} · {LIFE_STAGE_NAMES[l.stage]}</p>
                        {current && <p className="mt-1 text-sm font-medium text-gold-soft">Vận hiện tại</p>}
                      </li>
                    );
                  })}
                </ol>
                {currentLuck && (
                  <Item title={`Vận hiện tại: ${sb(currentLuck)} (${currentLuck.startYear}–${currentLuck.startYear + 9})`} tone="support">
                    <p><span className="text-ink">Can {TEN_GOD_NAMES[currentLuck.stemGod]}:</span> {TEN_GODS[currentLuck.stemGod].period}</p>
                    <p><span className="text-ink">Chi {TEN_GOD_NAMES[currentLuck.branchGod]}:</span> {TEN_GODS[currentLuck.branchGod].period}</p>
                    <p>Nhật chủ ở thế {LIFE_STAGE_NAMES[currentLuck.stage]}: {STAGE_TEXT[currentLuck.stage]}.</p>
                    {chart.strength.supportive.length > 0 && (
                      <p className="text-sm text-muted">
                        Hành của vận: can {ELEMENT_NAMES[STEM_ELEMENTS[currentLuck.stem]]}{chart.strength.supportive.includes(STEM_ELEMENTS[currentLuck.stem]) ? ", thuộc nhóm hành giúp cân bằng theo cách đọc sơ bộ." : "."}
                      </p>
                    )}
                  </Item>
                )}
                <p className="max-w-[68ch] text-sm text-muted">Tuổi ở đây là tuổi tròn tính từ ngày sinh, không phải tuổi mụ. Hiện bạn khoảng {ageNow} tuổi. Đại vận gợi ý chủ đề của từng chặng đời, không phải lời tiên đoán.</p>
              </>
            )}
          </Section>

          <Section id="luu-nien" title="Lưu niên" lead="Can chi từng năm đặt cạnh lá số. Năm Bát Tự đổi tại Lập Xuân, khoảng ngày 4 tháng 2.">
            <div className="overflow-x-auto" role="region" aria-label="Bảng lưu niên" tabIndex={0}>
              <table className="w-full min-w-[36rem] text-left text-sm">
                <thead className="text-muted"><tr className="border-b border-line"><th className="py-2 pr-3 font-medium">Năm</th><th className="py-2 pr-3 font-medium">Can chi</th><th className="py-2 pr-3 font-medium">Thập thần</th><th className="py-2 font-medium">Tương tác với lá số</th></tr></thead>
                <tbody>
                  {annual.map((a) => (
                    <tr key={a.year} className={cn("border-b border-line/50", a.year === thisYear && "bg-raised/60")}>
                      <td className="py-2.5 pr-3 tabular-nums">{a.year}</td>
                      <td className="py-2.5 pr-3 font-display text-lg">{sb(a)}</td>
                      <td className="py-2.5 pr-3 text-soft">{TEN_GOD_NAMES[a.stemGod]} · {TEN_GOD_NAMES[a.branchGod]}</td>
                      <td className="py-2.5 text-soft">{a.notes.join(", ") || "–"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Item title={`Năm ${thisYear}: ${sb(annual[0])}`}>
              <p>{TEN_GODS[annual[0].stemGod].period}</p>
              {annual[0].notes.length > 0 && <p className="text-sm text-muted">Năm nay {annual[0].notes.join(", ")}. Xung gợi ý thay đổi, hợp gợi ý gắn kết ở vùng đời sống của trụ đó.</p>}
            </Item>
          </Section>

          <Section id="co-so" title="Cơ sở và quy ước">
            <dl className="grid max-w-[68ch] gap-x-6 gap-y-2 text-sm sm:grid-cols-[11rem_1fr]">
              <dt className="text-muted">Đổi năm, đổi tháng</dt><dd className="text-soft">Năm đổi tại Lập Xuân, tháng đổi tại mười hai tiết, theo thời điểm thiên văn chứ không theo âm lịch.</dd>
              <dt className="text-muted">Tiết liền trước</dt><dd className="text-soft">{chart.terms.previous.name}: {formatTerm(chart.terms.previous.utc, chart.input.timezone)}</dd>
              <dt className="text-muted">Tiết kế tiếp</dt><dd className="text-soft">{chart.terms.next.name}: {formatTerm(chart.terms.next.utc, chart.input.timezone)}</dd>
              <dt className="text-muted">Giờ Tý cuối ngày</dt><dd className="text-soft">{chart.input.ziRule === "next-day" ? "Tính sang ngày hôm sau" : "Giữ trụ ngày cũ, can giờ theo ngày mới"}</dd>
              <dt className="text-muted">Trụ ngày</dt><dd className="text-soft">Theo ngày {formatDate(chart.dayDate)} giờ đồng hồ nơi sinh</dd>
              <dt className="text-muted">Thiên văn</dt><dd className="text-soft">Kinh độ Mặt Trời theo Jean Meeus, Astronomical Algorithms (VSOP87 rút gọn). Giờ giao tiết lệch dưới một phút so với thư viện lunar-typescript trong kiểm thử.</dd>
              <dt className="text-muted">Phiên bản</dt><dd className="text-soft">Bộ tính {BAZI_ENGINE_VERSION}, nội dung {BAZI_KNOWLEDGE_VERSION}</dd>
            </dl>
            <div>
              <h3 className="font-display text-xl">Chưa đưa vào</h3>
              <ul className="mt-2 max-w-[68ch] list-disc space-y-1.5 pl-5 text-sm text-soft marker:text-gold">{UNIMPLEMENTED_BAZI.map((u) => <li key={u}>{u}</li>)}</ul>
            </div>
            <div>
              <h3 className="font-display text-xl">Thuật ngữ</h3>
              <dl className="mt-2 grid max-w-[68ch] gap-x-6 gap-y-2 text-sm sm:grid-cols-[8rem_1fr]">{GLOSSARY_BAZI.map(([k, v]) => <div key={k} className="contents"><dt className="text-ink">{k}</dt><dd className="text-soft">{v}</dd></div>)}</dl>
            </div>
            <p className="max-w-[68ch] text-sm text-muted">Bát Tự là hệ thống quan niệm truyền thống, chưa được khoa học chứng minh có khả năng dự đoán. Đừng dựa vào lá số để quyết định chuyện sức khỏe, pháp lý hay tài chính.</p>
          </Section>
          </div>
          </Paywall>
        </div>
      </div>
    </div>
  );
}

