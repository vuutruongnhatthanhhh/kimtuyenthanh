"use client";

import { Popover } from "radix-ui";
import { BRANCHES, ELEMENT_NAMES, STEMS, nameOf, type Element } from "@/modules/lich/can-chi";
import { cn, formatDate, pad2 } from "@/lib/utils";
import { ENGINE_VERSION, SCHOOL_NAME, type Chart, type Palace } from "../domain/chart";
import { PALACE_NAMES, type PalaceId } from "../domain/palaces";
import { MAIN_STAR_ELEMENTS, starName } from "../domain/stars";
import type { Reading } from "../services/reading";

/** Vị trí [hàng, cột] của từng địa chi trên lưới 4×4 truyền thống. */
const CELL: Record<number, [number, number]> = {
  5: [1, 1], 6: [1, 2], 7: [1, 3], 8: [1, 4], 4: [2, 1], 9: [2, 4], 3: [3, 1], 10: [3, 4], 2: [4, 1], 1: [4, 2], 0: [4, 3], 11: [4, 4],
};
/** Màu ngũ hành trên nền giấy cổ, đủ tương phản để đọc. */
const INK: Record<Element, string> = { kim: "#5c5348", moc: "#3c5a12", thuy: "#174a5c", hoa: "#94300f", tho: "#7a4b06" };

export function StarButton({ id, reading, className, style }: { id: string; reading: Reading; className?: string; style?: React.CSSProperties }) {
  const info = reading.stars[id];
  const home = reading.chart.palaces.find((p) => [...p.mainStars, ...p.minorStars, ...p.transforms.map((t) => t.id), ...Object.values(p.rings)].includes(id));
  return (
    <Popover.Root>
      <Popover.Trigger className={cn("relative z-10 rounded-xs text-left hover:underline hover:underline-offset-2", className)} style={style}>{info?.name ?? starName(id)}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content sideOffset={6} collisionPadding={12} className="z-50 w-72 rounded-sm border border-gold/50 bg-raised p-4 text-sm text-ink shadow-lift">
          <p className="font-display text-xl text-gold-soft">{info?.name ?? starName(id)}</p>
          {home && <p className="text-muted">Tại cung {home.name}, {BRANCHES[home.branch]}</p>}
          <p className="mt-2 text-soft">{info?.text ?? "Vị trí sao đã được tính, nội dung giải thích đang chờ thẩm định."}</p>
          <p className="mt-3 border-t border-line pt-2 text-xs text-muted">
            Trạng thái miếu, hãm: chưa hiển thị vì các nguồn chưa thống nhất.
            {info?.status === "pending_review" && info.text && " Nguồn: Ban biên soạn Mệnh An, đang chờ chuyên gia thẩm định."}
          </p>
          <Popover.Arrow className="fill-gold/50" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}

type Role = "selected" | "related" | "none";

function Cell({ p, reading, role, onSelect, zoomed }: { p: Palace; reading: Reading; role: Role; onSelect: () => void; zoomed: boolean }) {
  const [row, col] = CELL[p.branch];
  const full = zoomed ? "" : "max-sm:hidden";
  const hoa = p.transforms.map((t) => t.id);
  const isSat = (s: string) => reading.stars[s]?.group === "sat-tinh";
  const isCat = (s: string) => reading.stars[s]?.group === "cat-tinh";
  const main = [...p.minorStars.filter(isCat), ...hoa, ...p.minorStars.filter(isSat)];
  const other = p.minorStars.filter((s) => !isCat(s) && !isSat(s));
  return (
    <div
      style={{ gridRow: row, gridColumn: col }}
      className={cn(
        "relative flex min-w-0 flex-col border border-[#8b6535]/45 p-1.5 transition-colors duration-300 sm:p-2.5",
        role === "selected" && "bg-[#b98d45]/45 shadow-[inset_0_0_0_2px_#7a4b06]",
        role === "related" && "bg-[#b98d45]/22",
        role === "none" && "hover:bg-[#b98d45]/12",
      )}
    >
      <button type="button" onClick={onSelect} aria-pressed={role === "selected"} aria-label={`Xem cung ${p.name}`} className="absolute inset-0 focus-visible:outline-[#7a4b06]" />
      <div className="pointer-events-none flex flex-wrap items-baseline justify-between gap-x-1 text-[0.68rem] leading-tight sm:text-xs">
        <span className="font-semibold text-[#8a3410] sm:text-sm">{p.name}{p.isBody && <span className="ml-1 bg-[#8a3410] px-1 text-[0.62rem] font-medium text-parchment sm:text-[0.68rem]">Thân</span>}</span>
        <span className={cn("text-[#5f4528]", full)}>{STEMS[p.stem]} {BRANCHES[p.branch]}</span>
      </div>
      <div className="pointer-events-none mt-1 flex flex-col items-center text-center leading-tight sm:mt-1.5">
        {p.mainStars.map((s) => <StarButton key={s} id={s} reading={reading} style={{ color: INK[MAIN_STAR_ELEMENTS[s]] }} className="pointer-events-auto text-center font-display text-[0.82rem] font-semibold sm:text-lg" />)}
        {p.mainStars.length === 0 && <span className="text-[0.66rem] text-[#6b5233] italic sm:text-xs">vô chính diệu</span>}
      </div>
      <div className={cn("pointer-events-none mt-1.5 grid grid-cols-2 gap-x-2 text-[0.72rem] leading-snug", full)}>
        <div className="flex flex-col items-start font-medium">
          {main.map((s) => <StarButton key={s} id={s} reading={reading} className={cn("pointer-events-auto", isSat(s) || s === "hoa-ky" ? "text-[#94300f]" : "text-[#3c5a12]")} />)}
        </div>
        <div className="flex flex-col items-end text-[#4a3520]">
          {other.map((s) => <StarButton key={s} id={s} reading={reading} className="pointer-events-auto text-right" />)}
        </div>
      </div>
      <div className={cn("pointer-events-none mt-auto flex items-end justify-between gap-2 pt-1.5 text-[0.68rem] leading-tight text-[#5f4528]", full)}>
        <span className="whitespace-nowrap" title="Khung tuổi đại vận">{p.decade[0]}–{p.decade[1]}</span>
        <span className="flex gap-1">
          {p.tuan && <span className="bg-[#3b2616] px-1 text-parchment">Tuần</span>}
          {p.triet && <span className="bg-[#3b2616] px-1 text-parchment">Triệt</span>}
        </span>
        <span>{starName(p.rings.trangSinh)}</span>
      </div>
      {(p.tuan || p.triet) && !zoomed && <span className="pointer-events-none mt-auto text-[0.6rem] text-[#5f4528] sm:hidden">{[p.tuan && "Tuần", p.triet && "Triệt"].filter(Boolean).join(", ")}</span>}
    </div>
  );
}

function Center({ chart, selected, zoomed }: { chart: Chart; selected: PalaceId; zoomed: boolean }) {
  const { lunar, solar, pillars, input } = chart;
  // Điểm nối tam phương tứ chính: tâm mỗi ô cung được kéo về mép vùng trung tâm.
  const anchor = (id: PalaceId): [number, number] => {
    const [r, c] = CELL[chart.palaces.find((p) => p.id === id)!.branch];
    const clamp = (n: number) => Math.min(100, Math.max(0, (n - 1.5) * 50));
    return [clamp(c), clamp(r)];
  };
  const sel = chart.palaces.find((p) => p.id === selected)!;
  const tri = [selected, ...sel.relations.tamHop].map(anchor);
  const [from, to] = [anchor(selected), anchor(sel.relations.xungChieu)];
  const rows: [string, string][] = [
    ["Dương lịch", formatDate(solar)],
    ["Âm lịch", `${lunar.day}/${lunar.month}${lunar.isLeapMonth ? " nhuận" : ""}/${lunar.year}`],
    ["Giờ sinh", `${input.hourMode === "clock" ? `${pad2(chart.clock.hour)}:${pad2(chart.clock.minute)}, ` : ""}giờ ${BRANCHES[chart.hourBranch]}`],
    ["Giới tính", chart.yinYangGender],
    ["Can chi", `${nameOf(pillars.year)}, ${nameOf(pillars.month)}, ${nameOf(pillars.day)}, ${nameOf(pillars.hour!)}`],
    ["Nạp âm", `${chart.napAm.name} (${ELEMENT_NAMES[chart.napAm.element]})`],
    ["Cục", chart.cuc.name],
    ["Mệnh", `tại ${BRANCHES[chart.menhBranch]}`],
    ["Thân", `cư ${PALACE_NAMES[chart.thanPalace]}, tại ${BRANCHES[chart.thanBranch]}`],
  ];
  return (
    <div style={{ gridRow: "2 / 4", gridColumn: "2 / 4" }} className="relative flex flex-col items-center justify-center overflow-hidden border border-[#8b6535]/45 p-1.5 text-center sm:p-4">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
        <polygon points={tri.map((x) => x.join()).join(" ")} fill="#b98d45" fillOpacity=".13" stroke="#8a3410" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeOpacity=".28" />
        <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke="#8a3410" strokeWidth="1" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" strokeOpacity=".35" />
      </svg>
      <div className="relative w-full">
        <p className={cn("font-display text-base leading-tight font-semibold sm:text-2xl")}>{input.name || "Lá số Tử Vi"}</p>
        <dl className={cn("mx-auto mt-1.5 grid max-w-sm grid-cols-[auto_1fr] gap-x-2 text-left text-[0.64rem] leading-snug sm:mt-3 sm:gap-x-3 sm:text-[0.8rem] sm:leading-relaxed")}>
          {rows.map(([k, v]) => (
            <div key={k} className={cn("contents", !zoomed && ["Can chi", "Mệnh"].includes(k) && "max-sm:hidden")}>
              <dt className="text-[#6b4d2b]">{k}</dt><dd className="font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <p className={cn("mt-2 text-[0.66rem] text-[#6b4d2b]", !zoomed && "max-sm:hidden")}>{SCHOOL_NAME}. Bộ quy tắc {chart.engineVersion || ENGINE_VERSION}</p>
      </div>
    </div>
  );
}

export function ChartGrid({ reading, selected, onSelect, zoomed }: { reading: Reading; selected: PalaceId; onSelect: (id: PalaceId) => void; zoomed: boolean }) {
  const { chart } = reading;
  const sel = chart.palaces.find((p) => p.id === selected)!;
  const related = new Set<PalaceId>([...sel.relations.tamHop, sel.relations.xungChieu]);
  return (
    <div className={cn("overflow-x-auto", zoomed && "-mx-4 px-4 sm:mx-0 sm:px-0")}>
      <div
        role="group"
        aria-label="Lá số mười hai cung"
        className={cn("parchment grid grid-cols-4 grid-rows-[repeat(4,minmax(0,auto))] border-2 border-[#8b6535] shadow-lift", zoomed ? "w-[60rem] sm:w-full sm:min-w-[60rem]" : "w-full")}
      >
        {chart.palaces.map((p) => (
          <Cell key={p.id} p={p} reading={reading} zoomed={zoomed} onSelect={() => onSelect(p.id)} role={p.id === selected ? "selected" : related.has(p.id) ? "related" : "none"} />
        ))}
        <Center chart={chart} selected={selected} zoomed={zoomed} />
      </div>
    </div>
  );
}
