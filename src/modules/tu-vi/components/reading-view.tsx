"use client";

import { LayoutGrid, List, Printer, ZoomIn, ZoomOut } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Link from "next/link";
import { Tabs } from "radix-ui";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { BRANCHES, ELEMENT_NAMES, STEMS } from "@/modules/lich/can-chi";
import { cn, formatDate } from "@/lib/utils";
import { PaywallPanel, useUnlock } from "@/modules/billing/components/paywall";
import { SCHOOL_NAME } from "../domain/chart";
import { PALACE_NAMES, type PalaceId } from "../domain/palaces";
import { starName, type StarGroup } from "../domain/stars";
import { RULES, SOURCES, UNIMPLEMENTED, ruleById } from "../rules/registry";
import type { Reading } from "../services/reading";
import { ChartGrid, StarButton } from "./chart-grid";
import { FindingItem, HiddenNotice } from "./findings";

const GROUPS: [StarGroup, string][] = [
  ["chinh-tinh", "Chính tinh"], ["tu-hoa", "Tứ Hóa"], ["cat-tinh", "Cát tinh"], ["sat-tinh", "Sát tinh"], ["tap-tinh", "Các sao khác"],
  ["thai-tue", "Vòng Thái Tuế"], ["bac-si", "Vòng Bác Sĩ"], ["trang-sinh", "Vòng Tràng Sinh"],
];

const GLOSSARY: [string, string][] = [
  ["Chính tinh", "Mười bốn sao chủ, quyết định tính chất chính của mỗi cung."],
  ["Phụ tinh", "Các sao đi kèm, làm rõ thêm hoặc đổi sắc thái của chính tinh."],
  ["Vô chính diệu", "Cung không có chính tinh, được xét qua cung xung chiếu."],
  ["Tam phương tứ chính", "Cung đang xét, hai cung tam hợp và cung đối diện, luôn đọc cùng nhau."],
  ["Nạp âm", "Ngũ hành của can chi năm sinh, thường gọi là bản mệnh."],
  ["Cục", "Ngũ hành của cung Mệnh, dùng để an sao Tử Vi và khởi đại vận."],
  ["Thân", "Cung nói về con người bồi đắp dần theo năm tháng, đi kèm cung Mệnh."],
  ["Tứ Hóa", "Bốn cách biến hóa Lộc, Quyền, Khoa, Kỵ của sao theo can năm sinh."],
  ["Tuần, Triệt", "Hai khoảng không làm bớt hoặc ngắt tính chất các sao trong cung."],
  ["Đại vận", "Khoảng mười năm ứng với một cung. Lá số chỉ ghi khung tuổi."],
];

function PalaceDetailPanel({ reading, id, onSelect }: { reading: Reading; id: PalaceId; onSelect: (id: PalaceId) => void }) {
  const p = reading.chart.palaces.find((x) => x.id === id)!;
  const detail = reading.palaces[id];
  const rel: [string, PalaceId[]][] = [["Tam hợp", p.relations.tamHop], ["Xung chiếu", [p.relations.xungChieu]], ["Nhị hợp", [p.relations.nhiHop]], ["Giáp", p.relations.giap]];
  return (
    <div>
      <h3 className="text-3xl text-gold-soft">Cung {p.name}</h3>
      <p className="mt-1 text-sm text-muted">
        {STEMS[p.stem]} {BRANCHES[p.branch]}, hành {ELEMENT_NAMES[p.element]}, đại vận {p.decade[0]}–{p.decade[1]} tuổi{p.isBody && ", có cung Thân"}{p.tuan && ", có Tuần"}{p.triet && ", có Triệt"}
      </p>
      {detail.meaning && <p className="mt-3 text-soft">{detail.meaning}</p>}
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
        {[...p.mainStars, ...p.transforms.map((t) => t.id), ...p.minorStars].map((s) => (
          <StarButton key={s} id={s} reading={reading} className={cn("py-0.5", reading.stars[s]?.group === "chinh-tinh" ? "font-display text-xl text-gold-soft" : "self-center text-sm text-soft")} />
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">Các vòng: {Object.values(p.rings).map(starName).join(", ")}</p>
      <dl className="mt-5 grid grid-cols-[6rem_1fr] gap-y-1.5 border-y border-line/70 py-4 text-sm">
        {rel.map(([label, ids]) => (
          <div key={label} className="contents">
            <dt className="text-muted">{label}</dt>
            <dd className="flex flex-wrap gap-x-3">{ids.map((x) => <button key={x} type="button" onClick={() => onSelect(x)} className="text-soft underline decoration-line underline-offset-4 hover:text-gold-soft">{PALACE_NAMES[x]}</button>)}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 space-y-5">
        {detail.findings.map((f) => <FindingItem key={f.id} f={f} />)}
        <HiddenNotice count={detail.hidden} />
      </div>
    </div>
  );
}

function Report({ reading }: { reading: Reading }) {
  const { report } = reading;
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[13rem_1fr]">
      <nav aria-label="Mục lục luận giải" className="no-print min-w-0 lg:sticky lg:top-24 lg:self-start">
        <ol className="flex gap-x-5 overflow-x-auto pb-2 text-sm lg:block lg:border-l lg:border-line">
          {report.sections.map((s) => (
            <li key={s.id} className="shrink-0"><a href={`#${s.id}`} className="block py-1.5 text-soft hover:text-gold-soft lg:-ml-px lg:border-l lg:border-transparent lg:pl-4 lg:hover:border-gold">{s.title}</a></li>
          ))}
        </ol>
      </nav>
      <div className="min-w-0 space-y-16">
        {report.policy === "preview" && (
          <p className="max-w-[68ch] border-l-2 border-gold pl-5 text-sm text-soft">Vị trí các sao đã được kiểm thử tự động. Phần diễn giải do Kim Tuyền Thanh biên soạn theo ý nghĩa truyền thống, mang tính tham khảo.</p>
        )}
        {report.sections.map((s) => (
          <section key={s.id} id={s.id}>
            <h3 className="text-3xl">{s.title}</h3>
            <p className="mt-1 text-muted">{s.lead}</p>
            <div className="mt-6 space-y-6">
              {s.findings.map((f, i) => {
                const heading = f.palace && f.palace !== s.findings[i - 1]?.palace && new Set(s.findings.map((x) => x.palace)).size > 1;
                return (
                  <div key={f.id}>
                    {heading && <p className="mt-2 mb-4 font-display text-2xl text-gold-soft">Cung {PALACE_NAMES[f.palace!]}</p>}
                    <FindingItem f={f} />
                  </div>
                );
              })}
              <HiddenNotice count={s.hidden} />
            </div>
            {(s.reflections.length > 0 || s.advice) && (
              <div className="mt-7 max-w-[72ch] rounded-sm bg-umber px-6 py-5">
                {s.reflections.length > 0 && <><p className="font-display text-lg text-gold-soft italic">Câu hỏi cho bạn</p><ul className="mt-2 space-y-1.5 text-soft">{s.reflections.map((r) => <li key={r}>{r}</li>)}</ul></>}
                {s.advice && <p className={cn("text-soft", s.reflections.length > 0 && "mt-4 border-t border-line pt-4")}>{s.advice}</p>}
              </div>
            )}
            {s.note && <p className="mt-4 max-w-[68ch] text-sm text-muted">{s.note}</p>}
          </section>
        ))}
      </div>
    </div>
  );
}

function StarList({ reading }: { reading: Reading }) {
  const homeOf = (id: string) => reading.chart.palaces.find((p) => [...p.mainStars, ...p.minorStars, ...p.transforms.map((t) => t.id), ...Object.values(p.rings)].includes(id));
  return (
    <div className="space-y-10">
      {GROUPS.map(([group, label]) => (
        <section key={group}>
          <h3 className="text-2xl">{label}</h3>
          <ul className="mt-3 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(reading.stars).filter(([, i]) => i.group === group).map(([id]) => (
              <li key={id} className="flex items-baseline justify-between gap-3 border-b border-line/60 py-2">
                <StarButton id={id} reading={reading} className="text-ink" />
                <span className="text-sm text-muted">{homeOf(id)?.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Basis({ reading }: { reading: Reading }) {
  const { chart, report } = reading;
  return (
    <div className="space-y-12">
      <section>
        <h3 className="text-2xl">Các bước tính lá số này</h3>
        <ol className="mt-4 divide-y divide-line/60 border-y border-line/60">
          {chart.trace.map((t) => {
            const r = ruleById(t.ruleId);
            return (
              <li key={t.ruleId} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[16rem_1fr]">
                <div><p className="text-ink">{r?.title}</p><p className="text-gold-soft">{t.result}</p></div>
                <div className="text-sm text-soft"><p>{r?.statement}</p><p className="mt-1 text-muted">Nguồn: {r?.sources.map((s) => SOURCES[s].title).join("; ")}. Mã quy tắc: {t.ruleId}</p></div>
              </li>
            );
          })}
        </ol>
      </section>
      <div className="grid gap-12 lg:grid-cols-2">
        <section>
          <h3 className="text-2xl">Phạm vi tính toán</h3>
          <p className="mt-3 text-soft">Đã kiểm thử hoặc đối chiếu {RULES.filter((r) => r.status === "verified").length} trên {RULES.length} quy tắc. Những phần chưa có:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-soft marker:text-line">{UNIMPLEMENTED.map((u) => <li key={u}>{u}</li>)}</ul>
          <p className="mt-5 text-sm text-muted">Trường phái: {SCHOOL_NAME}. Thuật toán {chart.engineVersion}, kiến thức {report.knowledgeVersion}, báo cáo {report.reportVersion}.</p>
        </section>
        <section>
          <h3 className="text-2xl">Thuật ngữ</h3>
          <dl className="mt-3 space-y-2.5 text-sm">{GLOSSARY.map(([k, v]) => <div key={k}><dt className="inline font-medium text-ink">{k}. </dt><dd className="inline text-soft">{v}</dd></div>)}</dl>
        </section>
      </div>
    </div>
  );
}

const tabClass = "shrink-0 border-b-2 border-transparent px-1 py-3 text-soft transition-colors hover:text-ink data-[state=active]:border-gold data-[state=active]:text-gold-soft";

export function ReadingView({ reading, actions }: { reading: Reading; actions?: ReactNode }) {
  const { chart } = reading;
  const [selected, setSelected] = useState<PalaceId>("menh");
  const [mode, setMode] = useState<"grid" | "list">("grid");
  const [zoomed, setZoomed] = useState(false);
  // Tên không ảnh hưởng lá số: đổi tên vẫn là kết quả đã mở.
  const gate = useUnlock("tu-vi", { ...chart.input, name: undefined });

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto max-w-[90rem] px-4 pt-10 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <h1 className="text-4xl sm:text-5xl">{chart.input.name ? `Lá số của ${chart.input.name}` : "Lá số Tử Vi"}</h1>
            <p className="mt-2 text-soft">Sinh ngày {formatDate(chart.solar)}, giờ {BRANCHES[chart.hourBranch]}. {chart.yinYangGender}, {chart.napAm.name}, {chart.cuc.name}.</p>
          </div>
          <div className="no-print flex flex-wrap gap-2">
            {actions}
            <Button variant="outline" onClick={() => window.print()}><Printer className="size-4" aria-hidden="true" />In</Button>
            <Button asChild variant="ghost"><Link href="/tu-vi/lap-la-so">Lập lá số mới</Link></Button>
          </div>
        </header>

        {[...chart.warnings, ...chart.variants].length > 0 && (
          <details className="mt-5 rounded-sm border border-line bg-umber/70 px-5 py-1">
            <summary className="cursor-pointer py-2.5 text-soft">{chart.warnings.length + chart.variants.length} lưu ý riêng cho lá số này</summary>
            <ul className="list-disc space-y-2 pb-4 pl-5 text-sm text-soft marker:text-gold">{[...chart.warnings, ...chart.variants].map((w) => <li key={w}>{w}</li>)}</ul>
          </details>
        )}

        <div className="mt-7 grid gap-8 min-[1400px]:grid-cols-[minmax(0,1.75fr)_minmax(20rem,1fr)]">
          <div className="min-w-0">
            <div className="no-print mb-3 flex gap-2 sm:hidden">
              <Button variant="outline" size="sm" aria-pressed={mode === "list"} onClick={() => setMode(mode === "grid" ? "list" : "grid")}>
                {mode === "grid" ? <List className="size-4" aria-hidden="true" /> : <LayoutGrid className="size-4" aria-hidden="true" />}{mode === "grid" ? "Xem từng cung" : "Xem lá số"}
              </Button>
              {mode === "grid" && (
                <Button variant="outline" size="sm" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
                  {zoomed ? <ZoomOut className="size-4" aria-hidden="true" /> : <ZoomIn className="size-4" aria-hidden="true" />}{zoomed ? "Thu nhỏ" : "Phóng to"}
                </Button>
              )}
            </div>
            {mode === "grid" ? (
              <ChartGrid reading={reading} selected={selected} onSelect={setSelected} zoomed={zoomed} />
            ) : (
              <ul className="divide-y divide-line/70 border-y border-line/70">
                {chart.palaces.map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => { setSelected(p.id); document.getElementById("chi-tiet-cung")?.scrollIntoView(); }} aria-pressed={selected === p.id} className="flex w-full items-baseline justify-between gap-4 py-3 text-left">
                      <span className={cn("font-display text-lg", selected === p.id && "text-gold-soft")}>{p.name}</span>
                      <span className="text-right text-sm text-soft">{p.mainStars.map(starName).join(", ") || "vô chính diệu"}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <p className="no-print mt-3 text-sm text-muted">Chọn một cung để xem chi tiết và các cung chiếu về. Chọn tên sao để đọc ý nghĩa.</p>
          </div>
          <div id="chi-tiet-cung" aria-live="polite" className="min-w-0 min-[1400px]:sticky min-[1400px]:top-24 min-[1400px]:max-h-[calc(100dvh-7rem)] min-[1400px]:overflow-y-auto min-[1400px]:pr-2 min-[1400px]:[scrollbar-color:var(--color-line)_transparent] min-[1400px]:[scrollbar-width:thin]">
            {gate.unlocked ? (
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={selected} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  <PalaceDetailPanel reading={reading} id={selected} onSelect={setSelected} />
                </motion.div>
              </AnimatePresence>
            ) : (
              <div className="rounded-sm border border-line/70 bg-umber/40 p-6">
                <h2 className="font-display text-2xl">{PALACE_NAMES[selected]}</h2>
                <p className="mt-2 text-soft">Chi tiết từng cung, các sao và các cung chiếu về nằm trong phần luận giải đầy đủ bên dưới.</p>
              </div>
            )}
          </div>
        </div>

        {!gate.unlocked && <PaywallPanel gate={gate} what="luận giải từng cung, danh sách sao và cơ sở luận giải" />}
        {gate.unlocked && (
        <Tabs.Root defaultValue="luan-giai" className="mt-16">
          <Tabs.List aria-label="Nội dung lá số" className="no-print flex gap-6 overflow-x-auto border-b border-line">
            <Tabs.Trigger value="luan-giai" className={tabClass}>Luận giải</Tabs.Trigger>
            <Tabs.Trigger value="sao" className={tabClass}>Danh sách sao</Tabs.Trigger>
            <Tabs.Trigger value="co-so" className={tabClass}>Cơ sở và thuật ngữ</Tabs.Trigger>
          </Tabs.List>
          <Tabs.Content value="luan-giai" className="pt-10"><h2 className="sr-only">Luận giải lá số tử vi cơ bản</h2><Report reading={reading} /></Tabs.Content>
          <Tabs.Content value="sao" className="pt-10"><h2 className="sr-only">Danh sách sao</h2><StarList reading={reading} /></Tabs.Content>
          <Tabs.Content value="co-so" className="pt-10"><h2 className="sr-only">Cơ sở và thuật ngữ</h2><Basis reading={reading} /></Tabs.Content>
        </Tabs.Root>
        )}
      </div>
    </MotionConfig>
  );
}
