import { STEM_ELEMENTS, type Element } from "@/modules/lich/can-chi";
import { PILLAR_KEYS, type BaziChart, type Pillar, type PillarKey, type TenGod } from "../domain/types";
import { GOD_GROUP, branchGod } from "../engine/tables";

export const TEN_GOD_ORDER: TenGod[] = ["ty-kien", "kiep-tai", "thuc-than", "thuong-quan", "thien-tai", "chinh-tai", "that-sat", "chinh-quan", "thien-an", "chinh-an"];

export interface GodPresence {
  god: TenGod;
  /** Lộ trên thiên can (trừ Nhật chủ). */
  stems: PillarKey[];
  /** Là khí chính của địa chi. */
  branches: PillarKey[];
  /** Chỉ có trong khí giữa hoặc khí phụ. */
  hiddenOnly: PillarKey[];
  /** Nổi bật: lộ từ hai chỗ trở lên, hoặc đứng ở can tháng hay khí chính chi tháng. */
  prominent: boolean;
  present: boolean;
}

export const presentPillars = (chart: BaziChart) => PILLAR_KEYS.map((k) => chart.pillars[k]).filter((p): p is Pillar => p !== null);

/** Thống kê thập thần trong lá số, dùng cho phần đọc thập thần. */
export function godPresence(chart: BaziChart): GodPresence[] {
  const ps = presentPillars(chart);
  return TEN_GOD_ORDER.map((god) => {
    const stems = ps.filter((p) => p.stemGod === god).map((p) => p.key);
    const branches = ps.filter((p) => branchGod(chart.dayMaster, p.branch) === god).map((p) => p.key);
    const hiddenOnly = ps.filter((p) => p.hidden.slice(1).some((h) => h.tenGod === god)).map((p) => p.key);
    const prominent = stems.length + branches.length >= 2 || stems.includes("month") || branches.includes("month");
    return { god, stems, branches, hiddenOnly, prominent, present: stems.length + branches.length + hiddenOnly.length > 0 };
  });
}

export const GROUP_GODS: Record<"ty-kiep" | "thuc-thuong" | "tai" | "quan-sat" | "an", [TenGod, TenGod]> = {
  "ty-kiep": ["ty-kien", "kiep-tai"], "thuc-thuong": ["thuc-than", "thuong-quan"], tai: ["thien-tai", "chinh-tai"], "quan-sat": ["that-sat", "chinh-quan"], an: ["thien-an", "chinh-an"],
};

/** Nhóm thập thần vắng hẳn trong lá số, kể cả tàng can. */
export function absentGroups(chart: BaziChart) {
  const present = new Set(godPresence(chart).filter((g) => g.present).map((g) => GOD_GROUP[g.god]));
  return (["ty-kiep", "thuc-thuong", "tai", "quan-sat", "an"] as const).filter((g) => !present.has(g));
}

export const dayMasterElement = (chart: BaziChart): Element => STEM_ELEMENTS[chart.dayMaster];
