"use client";

import { useMemo, useState } from "react";
import { cn, formatDate } from "@/lib/utils";
import { nameOf, yearStemBranch } from "@/modules/lich/can-chi";
import type { SolarDate } from "@/modules/lich/lunar";
import { WEEKDAYS, holidaysOfYear } from "../engine/day";
import { toJdn } from "@/modules/lich/astronomy";
import { YearField } from "./year-field";

export function HolidaysList({ today }: { today: SolarDate }) {
  const [year, setYear] = useState(today.year);
  const [only, setOnly] = useState<"all" | "am" | "off">("all");
  const all = useMemo(() => holidaysOfYear(year), [year]);
  const list = all.filter((x) => only === "all" || (only === "am" ? x.holiday.calendar === "am" : x.holiday.off));
  const todayJdn = toJdn(today.year, today.month, today.day);
  return (
    <div>
      <div className="flex flex-wrap items-end gap-6">
        <YearField id="nl-year" year={year} onChange={setYear} />
        <fieldset>
          <legend className="mb-1 text-sm text-soft">Hiển thị</legend>
          <div className="flex rounded-sm border border-line bg-deep/50 p-1">
            {([["all", "Tất cả"], ["am", "Lễ âm lịch"], ["off", "Ngày nghỉ"]] as const).map(([v, label]) => (
              <label key={v} className="relative cursor-pointer">
                <input type="radio" name="nl-only" value={v} checked={only === v} onChange={() => setOnly(v)} className="peer sr-only" />
                <span className="flex h-8 items-center rounded-sm px-3 text-sm text-soft peer-checked:bg-gold peer-checked:font-medium peer-checked:text-deep peer-focus-visible:outline-2 peer-focus-visible:outline-gold-soft">{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">{list.length} ngày trong năm {year}. Tết Nguyên Đán năm {nameOf(yearStemBranch(year))} rơi vào {formatDate(all.find((x) => x.holiday.name === "Tết Nguyên Đán")!.solar)}.</p>
      <ol className="mt-6 divide-y divide-line/50 border-y border-line/50">
        {list.map(({ holiday: h, solar, lunar }) => {
          const j = toJdn(solar.year, solar.month, solar.day);
          return (
            <li key={`${j}-${h.name}`} className={cn("grid gap-1 py-3 sm:grid-cols-[9rem_7rem_1fr] sm:gap-4", j < todayJdn && "opacity-60")}>
              <span className="font-display text-lg text-ink">{formatDate(solar)} <span className="block font-sans text-xs text-muted">{WEEKDAYS[(j + 1) % 7]}</span></span>
              <span className="text-sm text-gold-soft">{lunar.day}/{lunar.month}{lunar.isLeapMonth ? " nhuận" : ""} âm</span>
              <span>
                <span className="text-ink">{h.name}</span>
                <span className="ml-2 text-xs text-muted">{h.calendar === "am" ? "theo âm lịch" : "theo dương lịch"}{h.off ? " · nghỉ lễ" : ""}</span>
                {h.note && <span className="block text-sm text-soft">{h.note}</span>}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 text-xs text-muted">Ngày nghỉ lễ theo Điều 112 Bộ luật Lao động 2019. Lịch nghỉ Tết và nghỉ bù cụ thể do Chính phủ công bố mỗi năm.</p>
    </div>
  );
}
