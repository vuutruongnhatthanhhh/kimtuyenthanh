"use client";

import { useMemo, useState } from "react";
import { cn, formatDate } from "@/lib/utils";
import { TERMS } from "../data/tables";
import { WEEKDAYS, termsOfYear } from "../engine/day";
import { toJdn } from "@/modules/lich/astronomy";
import { solarToLunar, type SolarDate } from "@/modules/lich/lunar";
import { YearField } from "./year-field";

const pad = (n: number) => String(n).padStart(2, "0");
const SEASON: Record<string, string> = { Xuân: "text-moc", Hạ: "text-hoa", Thu: "text-kim", Đông: "text-thuy" };

export function TermsTable({ today }: { today: SolarDate }) {
  const [year, setYear] = useState(today.year);
  const terms = useMemo(() => termsOfYear(year), [year]);
  const todayJdn = toJdn(today.year, today.month, today.day);
  const current = year === today.year ? [...terms].reverse().find((t) => toJdn(t.date.year, t.date.month, t.date.day) <= todayJdn)?.index : undefined;
  return (
    <div>
      <YearField id="tk-year" year={year} onChange={setYear} />
      <div className="mt-6 overflow-x-auto" role="region" aria-label={`Bảng 24 tiết khí năm ${year}`} tabIndex={0}>
        <table className="w-full border-collapse text-left text-sm md:min-w-[40rem]">
          <caption className="sr-only">24 tiết khí năm {year}, giờ Việt Nam (UTC+7)</caption>
          <thead>
            <tr className="border-b border-line text-muted">
              <th scope="col" className="py-2 pr-4 font-medium">Tiết khí</th>
              <th scope="col" className="py-2 pr-4 font-medium">Bắt đầu</th>
              <th scope="col" className="py-2 pr-4 font-medium">Âm lịch</th>
              <th scope="col" className="hidden py-2 pr-4 font-medium sm:table-cell">Kinh độ</th>
              <th scope="col" className="hidden py-2 font-medium md:table-cell">Ý nghĩa</th>
            </tr>
          </thead>
          <tbody>
            {terms.map((t) => {
              const info = TERMS[t.index];
              const l = solarToLunar(t.date);
              return (
                <tr key={t.index} className={cn("border-b border-line/50 align-top", current === t.index && "bg-gold/10")}>
                  <th scope="row" className="py-3 pr-4 font-normal">
                    <span className="block font-display text-lg text-ink">{info.name}</span>
                    <span className="text-xs text-muted"><span lang="zh-Hant">{info.han}</span> · <span className={SEASON[info.season]}>{info.season}</span>{current === t.index ? " · đang hiệu lực" : ""}</span>
                    <span className="mt-1 block text-xs text-soft md:hidden">{info.meaning}</span>
                  </th>
                  <td className="py-3 pr-4 whitespace-nowrap">{formatDate(t.date)}<span className="block text-xs text-muted">{WEEKDAYS[(toJdn(t.date.year, t.date.month, t.date.day) + 1) % 7]}, {pad(t.hour)}:{pad(t.minute)}</span></td>
                  <td className="py-3 pr-4 whitespace-nowrap text-soft">{l.day}/{l.month}{l.isLeapMonth ? " nhuận" : ""}</td>
                  <td className="hidden py-3 pr-4 text-soft sm:table-cell">{info.longitude}°</td>
                  <td className="hidden py-3 text-soft md:table-cell">{info.meaning}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted">Giờ Việt Nam (UTC+7), tính từ vị trí Mặt Trời theo Meeus, sai số khoảng một hai phút.</p>
    </div>
  );
}
