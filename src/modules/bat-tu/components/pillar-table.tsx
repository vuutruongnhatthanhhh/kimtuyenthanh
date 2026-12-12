import type { ReactNode } from "react";
import { BRANCHES, BRANCH_ELEMENTS, ELEMENT_NAMES, STEMS, STEM_ELEMENTS, type Element } from "@/modules/lich/can-chi";
import { cn } from "@/lib/utils";
import { PILLAR_KEYS, PILLAR_NAMES, type BaziChart, type Pillar } from "../domain/types";
import { LIFE_STAGE_NAMES, TEN_GOD_NAMES, TEN_GOD_SHORT, branchGod } from "../engine/tables";
import { SHENSHA_TEXT } from "../knowledge/others";

/** Màu ngũ hành trên nền giấy cổ, đủ tương phản để đọc. */
export const ELEMENT_INK: Record<Element, string> = { kim: "#5c5348", moc: "#3c5a12", thuy: "#174a5c", hoa: "#94300f", tho: "#7a4b06" };

const ROW_LABEL = "py-2 pr-2 text-left align-middle text-[0.7rem] font-medium text-[#6b4d2b] sm:pr-4 sm:text-sm";
const CELL = "px-1 py-2 text-center align-middle sm:px-3";

function Glyph({ text, element, big }: { text: string; element: Element; big?: boolean }) {
  return (
    <span className="flex flex-col items-center leading-none">
      <span className={cn("font-display font-semibold", big ? "text-[1.7rem] sm:text-5xl" : "text-xl sm:text-3xl")} style={{ color: ELEMENT_INK[element] }}>{text}</span>
      <span className="mt-1 text-[0.62rem] font-medium tracking-wide sm:text-xs" style={{ color: ELEMENT_INK[element] }}>{ELEMENT_NAMES[element]}</span>
    </span>
  );
}

/** Bảng tứ trụ: Năm, Tháng, Ngày, Giờ theo cột. */
export function PillarTable({ chart }: { chart: BaziChart }) {
  const cols = PILLAR_KEYS.map((k) => chart.pillars[k]);
  const shenFor = (p: Pillar) => chart.shenSha.filter((s) => s.id !== "khong-vong" && s.pillars.includes(p.key));
  const rows: [string, (p: Pillar) => ReactNode][] = [
    ["Thập thần", (p) => <span className="text-xs font-semibold text-[#8a3410] sm:text-sm">{p.stemGod ? TEN_GOD_NAMES[p.stemGod] : "Nhật chủ"}</span>],
    ["Thiên can", (p) => <Glyph text={STEMS[p.stem]} element={STEM_ELEMENTS[p.stem]} big />],
    ["Địa chi", (p) => <Glyph text={BRANCHES[p.branch]} element={BRANCH_ELEMENTS[p.branch]} big />],
    [
      "Tàng can",
      (p) => (
        <ul className="space-y-0.5 text-[0.68rem] leading-tight sm:text-sm">
          {p.hidden.map((h, i) => (
            <li key={h.stem} className={i === 0 ? "font-semibold" : "opacity-80"}>
              <span style={{ color: ELEMENT_INK[STEM_ELEMENTS[h.stem]] }}>{STEMS[h.stem]}</span>
              <span className="text-[#6b4d2b]"> · <abbr title={TEN_GOD_NAMES[h.tenGod]} className="no-underline">{TEN_GOD_SHORT[h.tenGod]}</abbr></span>
            </li>
          ))}
        </ul>
      ),
    ],
    ["Nạp âm", (p) => <span className="text-[0.68rem] leading-tight sm:text-sm">{p.napAm.name}</span>],
    ["Trường sinh", (p) => <span className="text-[0.68rem] sm:text-sm">{LIFE_STAGE_NAMES[p.stage]}</span>],
    [
      "Thần sát",
      (p) => (
        <span className="flex flex-col items-center gap-0.5 text-[0.62rem] leading-tight text-[#5f4528] sm:text-xs">
          {shenFor(p).map((s) => <span key={s.id}>{SHENSHA_TEXT[s.id].name}</span>)}
          {p.voidByDay && <span className="bg-[#3b2616] px-1 text-parchment">Không vong</span>}
          {shenFor(p).length === 0 && !p.voidByDay && <span aria-hidden="true">–</span>}
        </span>
      ),
    ],
  ];
  return (
    <div className="parchment old-frame overflow-hidden rounded-sm px-2 py-3 shadow-lift sm:px-6 sm:py-5">
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">Tứ trụ: thiên can, địa chi, tàng can và các thông tin đi kèm của bốn trụ năm, tháng, ngày, giờ</caption>
        <colgroup><col className="w-[4.2rem] sm:w-28" /><col /><col /><col /><col /></colgroup>
        <thead>
          <tr className="border-b border-[#8b6535]/40">
            <th scope="col" className={ROW_LABEL}><span className="sr-only">Mục</span></th>
            {PILLAR_KEYS.map((k) => (
              <th key={k} scope="col" className={cn(CELL, "font-display text-base font-semibold sm:text-xl", k === "day" && "text-[#8a3410]")}>
                Trụ {PILLAR_NAMES[k].toLowerCase()}
                {k === "day" && <span className="block text-[0.62rem] font-sans font-medium sm:text-xs">Bản thân</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, render]) => (
            <tr key={label} className="border-b border-[#8b6535]/20 last:border-0">
              <th scope="row" className={ROW_LABEL}>{label}</th>
              {cols.map((p, i) => (
                <td key={PILLAR_KEYS[i]} className={cn(CELL, PILLAR_KEYS[i] === "day" && "bg-[#b98d45]/18")}>
                  {p ? render(p) : label === "Thiên can" ? <span className="text-xs text-[#6b4d2b] italic">chưa có giờ</span> : null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 px-1 text-[0.66rem] text-[#6b4d2b] sm:text-xs">
        Khí chính in đậm. Thập thần của địa chi lấy theo khí chính: {cols.filter((p): p is Pillar => p !== null).map((p) => `${BRANCHES[p.branch]} ${TEN_GOD_NAMES[branchGod(chart.dayMaster, p.branch)]}`).join(", ")}.
      </p>
    </div>
  );
}
