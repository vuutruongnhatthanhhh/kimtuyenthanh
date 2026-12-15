import { cn, formatDate } from "@/lib/utils";
import { BRANCHES, ELEMENT_NAMES, nameOf, type Element } from "@/modules/lich/can-chi";
import { DIRECTIONS, GROUP_NAMES, TERMS, THAN, TRUC, XIU } from "../data/tables";
import { TABOO_NAMES, WEEKDAYS, type DayInfo } from "../engine/day";

const TEXT: Record<Element, string> = { kim: "text-kim", moc: "text-moc", thuy: "text-thuy", hoa: "text-hoa", tho: "text-tho" };
const pad = (n: number) => String(n).padStart(2, "0");

export const lunarLabel = (l: DayInfo["lunar"]) => `${l.day}/${l.month}${l.isLeapMonth ? " nhuận" : ""}`;

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[8.5rem_1fr] gap-3 border-t border-line/60 py-2.5 text-sm sm:grid-cols-[10rem_1fr]">
      <dt className="text-muted">{k}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}

/** Toàn bộ thông tin một ngày theo lịch vạn sự. Không dùng hook nên dùng được cả ở server. */
export function DayDetail({ info, headingLevel = 2 }: { info: DayInfo; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const truc = TRUC[info.truc];
  const xiu = XIU[info.xiu];
  const than = THAN[info.than];
  const term = TERMS[info.term.index];
  const good = info.hours.filter((h) => h.hoangDao);
  return (
    <article className="@container space-y-8" aria-label={`Ngày ${formatDate(info.solar)}`}>
      <header className="parchment old-frame grid gap-6 rounded-sm p-6 @md:grid-cols-2 sm:p-8">
        <div>
          <p className="text-sm text-[#6b4d2b]">Dương lịch · {WEEKDAYS[info.weekday]}</p>
          <Heading className="font-display text-6xl leading-none">{info.solar.day}</Heading>
          <p className="mt-1 text-lg">tháng {info.solar.month} năm {info.solar.year}</p>
        </div>
        <div className="@md:border-l @md:border-[#8b6535]/30 @md:pl-6">
          <p className="text-sm text-[#6b4d2b]">Âm lịch</p>
          <p className="font-display text-6xl leading-none">{info.lunar.day}</p>
          <p className="mt-1 text-lg">tháng {info.lunar.month}{info.lunar.isLeapMonth ? " nhuận" : ""} ({info.lunar.monthLength === 30 ? "đủ" : "thiếu"}) năm {nameOf(info.year)}</p>
        </div>
        <p className="text-sm @md:col-span-2">
          Ngày <strong>{nameOf(info.day)}</strong> · tháng {nameOf(info.month)} · năm {nameOf(info.year)}
          <span className="ml-2 inline-block rounded-sm border border-[#8b6535]/50 px-2 py-0.5 text-xs">{info.hoangDao ? "Hoàng đạo" : "Hắc đạo"} · {than.name}</span>
        </p>
      </header>

      {info.holidays.length > 0 && (
        <ul className="space-y-1" aria-label="Ngày lễ">
          {info.holidays.map((h) => (
            <li key={h.name} className="border-l-2 border-gold pl-4">
              <span className="font-display text-xl text-gold-soft">{h.name}</span>
              <span className="ml-2 text-xs text-muted">{h.calendar === "am" ? "âm lịch" : "dương lịch"}{h.off ? " · ngày nghỉ lễ" : ""}</span>
              {h.note && <span className="block text-sm text-soft">{h.note}</span>}
            </li>
          ))}
        </ul>
      )}

      <div className="grid gap-x-10 gap-y-8 @3xl:grid-cols-2">
        <section>
          <Heading className="font-display text-2xl">Can chi và tiết khí</Heading>
          <dl className="mt-3">
            <Row k="Ngày">{nameOf(info.day)} · <span className={TEXT[info.napAm.element]}>{info.napAm.name}</span> ({ELEMENT_NAMES[info.napAm.element]})</Row>
            <Row k="Tháng âm">{nameOf(info.month)}</Row>
            <Row k="Năm âm">{nameOf(info.year)}</Row>
            <Row k="Tiết khí">
              {term.name} <span lang="zh-Hant" className="text-muted">{term.han}</span>
              {info.term.startsToday && <span className="block text-gold-soft">Bắt đầu hôm nay lúc {pad(info.term.startsToday.hour)}:{pad(info.term.startsToday.minute)}</span>}
            </Row>
            <Row k="Tuổi xung">Tuổi {BRANCHES[info.xung]} (lục xung với ngày {BRANCHES[info.day.branch]})</Row>
          </dl>
        </section>

        <section>
          <Heading className="font-display text-2xl">Theo lịch vạn sự</Heading>
          <dl className="mt-3">
            <Row k="Thần trực nhật">{than.name} · {than.hoangDao ? "hoàng đạo" : "hắc đạo"}</Row>
            <Row k={`Trực ${truc.name}`}><span className="block">Hợp: {truc.good}</span><span className="block text-soft">Tránh: {truc.avoid}</span></Row>
            <Row k={`Sao ${xiu.name}`}>{xiu.full} · {xiu.good ? "sao tốt" : "sao xấu"} <span className="block text-xs text-muted">{GROUP_NAMES[xiu.group]}</span></Row>
            <Row k="Hướng xuất hành">Hỷ thần {info.hyThan} ({DIRECTIONS[info.hyThan]}) · Tài thần {info.taiThan} ({DIRECTIONS[info.taiThan]})</Row>
            {info.taboos.length > 0 && <Row k="Dân gian kiêng">{info.taboos.map((t) => TABOO_NAMES[t]).join(", ")}: thường tránh khởi sự việc lớn.</Row>}
          </dl>
        </section>
      </div>

      <section>
        <Heading className="font-display text-2xl">Giờ hoàng đạo</Heading>
        <p className="mt-1 text-sm text-soft">{good.map((h) => `${BRANCHES[h.branch]} (${h.range})`).join(", ")}</p>
        <ol className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6" aria-label="Mười hai giờ trong ngày">
          {info.hours.map((h) => (
            <li key={h.branch} className={cn("rounded-sm border p-2 text-center", h.hoangDao ? "border-gold/70 bg-gold/10" : "border-line/60")}>
              <span className="block font-display text-lg text-ink">{BRANCHES[h.branch]}</span>
              <span className="block text-xs text-muted">{h.range} giờ</span>
              <span className={cn("mt-1 block text-xs", h.hoangDao ? "text-gold-soft" : "text-muted")}>{THAN[h.than].name}</span>
            </li>
          ))}
        </ol>
      </section>

      <p className="text-xs text-muted">Hoàng đạo, trực, sao và ngày kiêng là quy ước của lịch vạn sự cổ, chỉ để tham khảo. Không có ngày nào làm hỏng việc chuẩn bị chu đáo.</p>
    </article>
  );
}
