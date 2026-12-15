"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { cn, formatDate } from "@/lib/utils";
import { nameOf } from "@/modules/lich/can-chi";
import { MAX_YEAR, MIN_YEAR, type SolarDate } from "@/modules/lich/lunar";
import { THAN } from "../data/tables";
import { WEEKDAYS, monthGrid, type DayInfo } from "../engine/day";
import { DayDetail } from "./day-detail";

const HEAD = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const field = "h-10 rounded-sm border border-line bg-deep/50 px-3 text-ink focus:border-gold focus:outline-none";
const same = (a: SolarDate, b: SolarDate) => a.year === b.year && a.month === b.month && a.day === b.day;

function cellLabel(d: DayInfo) {
  const parts = [`${WEEKDAYS[d.weekday]} ${formatDate(d.solar)}`, `âm lịch ${d.lunar.day}/${d.lunar.month}${d.lunar.isLeapMonth ? " nhuận" : ""}`, `ngày ${nameOf(d.day)}`, d.hoangDao ? "hoàng đạo" : "hắc đạo"];
  return [...parts, ...d.holidays.map((h) => h.name)].join(", ");
}

export function MonthCalendar({ today }: { today: SolarDate }) {
  const [view, setView] = useState({ year: today.year, month: today.month });
  const [yearText, setYearText] = useState(String(today.year));
  const [selected, setSelected] = useState<SolarDate>(today);
  const grid = useMemo(() => monthGrid(view.year, view.month), [view]);
  const picked = grid.days.find((d) => same(d.solar, selected)) ?? grid.days[0];

  const go = (year: number, month: number, keepDay = false) => {
    if (year < MIN_YEAR || year > MAX_YEAR) return;
    setView({ year, month });
    setYearText(String(year));
    if (!keepDay) setSelected({ year, month, day: 1 });
  };
  const shift = (n: number) => {
    const idx = view.year * 12 + view.month - 1 + n;
    go(Math.floor(idx / 12), (idx % 12) + 1);
  };
  const rows = Math.ceil((grid.lead + grid.days.length) / 7);
  const cells: (DayInfo | null)[] = [...Array(grid.lead).fill(null), ...grid.days, ...Array(rows * 7 - grid.lead - grid.days.length).fill(null)];
  const first = grid.days[0].lunar;
  const last = grid.days[grid.days.length - 1].lunar;

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,26rem)_1fr]">
      <section aria-labelledby="lvn-month">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="lvn-month" className="text-3xl">Tháng {view.month}/{view.year}</h2>
            <p className="text-sm text-muted">Âm lịch: {first.day}/{first.month}{first.isLeapMonth ? " nhuận" : ""} đến {last.day}/{last.month}{last.isLeapMonth ? " nhuận" : ""} · năm {nameOf(grid.days[0].year)}{grid.days[0].year.stem !== grid.days[grid.days.length - 1].year.stem ? ` – ${nameOf(grid.days[grid.days.length - 1].year)}` : ""}</p>
          </div>
          <div className="flex items-center gap-1">
            <button type="button" onClick={() => shift(-1)} aria-label="Tháng trước" className="grid size-10 place-items-center rounded-sm border border-line text-soft hover:border-gold hover:text-gold-soft"><ChevronLeft className="size-5" /></button>
            <button type="button" onClick={() => shift(1)} aria-label="Tháng sau" className="grid size-10 place-items-center rounded-sm border border-line text-soft hover:border-gold hover:text-gold-soft"><ChevronRight className="size-5" /></button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-end gap-3">
          <div className="text-sm text-soft">
            <label htmlFor="lvn-m" className="mb-1 block">Tháng</label>
            <select id="lvn-m" value={view.month} onChange={(e) => go(view.year, Number(e.target.value))} className={field}>
              {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>Tháng {i + 1}</option>)}
            </select>
          </div>
          <div className="text-sm text-soft">
            <label htmlFor="lvn-y" className="mb-1 block">Năm</label>
            <input
              id="lvn-y" type="text" inputMode="numeric" maxLength={4} value={yearText} className={cn(field, "w-24")}
              onChange={(e) => {
                const v = e.target.value.replace(/\D/g, "").slice(0, 4);
                setYearText(v);
                if (v.length === 4) go(Number(v), view.month);
              }}
              aria-describedby="lvn-year-hint"
            />
          </div>
          <button type="button" onClick={() => { go(today.year, today.month, true); setSelected(today); }} className="h-10 rounded-sm border border-gold/60 px-4 text-sm text-gold-soft hover:bg-gold/10">Hôm nay</button>
        </div>
        <p id="lvn-year-hint" className="mt-1 text-xs text-muted">Từ {MIN_YEAR} đến {MAX_YEAR}.</p>

        <table className="mt-5 w-full table-fixed border-collapse">
          <caption className="sr-only">Lịch tháng {view.month} năm {view.year}, kèm ngày âm lịch</caption>
          <thead>
            <tr>{HEAD.map((h, i) => <th key={h} scope="col" className={cn("pb-2 text-xs font-medium", i === 6 ? "text-hoa" : "text-muted")}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }, (_, r) => (
              <tr key={r}>
                {cells.slice(r * 7, r * 7 + 7).map((d, c) => (
                  <td key={c} className="p-0.5 align-top">
                    {d && (
                      <button
                        type="button"
                        onClick={() => setSelected(d.solar)}
                        aria-pressed={same(d.solar, picked.solar)}
                        aria-current={same(d.solar, today) ? "date" : undefined}
                        aria-label={cellLabel(d)}
                        className={cn(
                          "relative flex h-14 w-full flex-col items-center justify-center rounded-sm border text-center transition-colors",
                          same(d.solar, picked.solar) ? "border-gold bg-gold/15" : "border-line/50 hover:border-gold/60",
                          same(d.solar, today) && "ring-1 ring-gold-soft",
                        )}
                      >
                        <span className={cn("font-display text-lg leading-none", c === 6 || d.holidays.some((h) => h.off) ? "text-hoa" : "text-ink")}>{d.solar.day}</span>
                        <span className={cn("mt-1 text-[0.68rem] leading-none", d.lunar.day === 1 ? "font-semibold text-gold-soft" : d.lunar.day === 15 ? "text-gold-soft" : "text-muted")}>
                          {d.lunar.day === 1 || d.solar.day === 1 ? `${d.lunar.day}/${d.lunar.month}${d.lunar.isLeapMonth ? "N" : ""}` : d.lunar.day}
                        </span>
                        {d.hoangDao && <span aria-hidden className="absolute top-1 right-1 size-1.5 rounded-full bg-gold" />}
                        {d.holidays.length > 0 && <span aria-hidden className="absolute top-1 left-1 size-1.5 rounded-full bg-hoa" />}
                      </button>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted" aria-label="Chú thích">
          <li><span aria-hidden className="mr-1.5 inline-block size-1.5 rounded-full bg-gold align-middle" />Ngày hoàng đạo</li>
          <li><span aria-hidden className="mr-1.5 inline-block size-1.5 rounded-full bg-hoa align-middle" />Ngày lễ</li>
          <li>Số nhỏ: ngày âm lịch; N: tháng nhuận</li>
        </ul>

        {grid.days.some((d) => d.holidays.length) && (
          <div className="mt-6">
            <h3 className="font-display text-xl">Ngày lễ trong tháng</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {grid.days.flatMap((d) => d.holidays.map((h) => (
                <li key={`${d.solar.day}-${h.name}`} className="flex gap-3"><span className="w-12 shrink-0 text-gold-soft">{d.solar.day}/{d.solar.month}</span><span className="text-soft">{h.name}{h.calendar === "am" ? ` (${h.day}/${h.month} âm)` : ""}</span></li>
              )))}
            </ul>
          </div>
        )}
      </section>

      <section aria-label="Chi tiết ngày đã chọn">
        <p className="mb-3 text-sm text-muted">Ngày đã chọn · {THAN[picked.than].hoangDao ? "hoàng đạo" : "hắc đạo"}</p>
        <DayDetail info={picked} headingLevel={3} />
      </section>
    </div>
  );
}
