/**
 * So hai người theo các phép xem tuổi truyền thống, Bát Tự và Thần số học.
 * Không chấm điểm, không kết luận hợp hay không hợp: chỉ liệt kê từng quan hệ kèm căn cứ.
 */
import type { BaziChart } from "@/modules/bat-tu/domain/types";
import { computeBazi } from "@/modules/bat-tu/engine/compute";
import { BREAKS, PUNISH_TRIPLES, RUDE_PUNISH, SELF_PUNISH, STEM_CLASHES, STEM_COMBOS, TRIPLE_COMBOS } from "@/modules/bat-tu/engine/tables";
import {
  STEM_ELEMENTS, lucHai, mod, napAmOf, nhiHop, relate, tamHop, xungChieu, yearStemBranch,
  type Element, type ElementRelation, type StemBranch,
} from "@/modules/lich/can-chi";
import { solarToLunar, type SolarDate } from "@/modules/lich/lunar";
import { computeNumerology, personalYear, type Derived } from "@/modules/than-so-hoc/engine/compute";
import type { BirthInput } from "@/modules/tu-vi/domain/chart";

export const COMPAT_ENGINE_VERSION = "1.0.0";

export interface PersonInput {
  name?: string;
  gender: "nam" | "nu";
  day: number;
  month: number;
  year: number;
  /** Giờ đồng hồ đại diện cho giờ địa chi; bỏ trống nếu không biết. */
  hour?: number;
}

export type BranchRelation = "dong-chi" | "tam-hop" | "luc-hop" | "luc-xung" | "luc-hai" | "tuong-pha" | "tam-hinh" | "vo-le-hinh" | "tu-hinh";
export type StemRelation = "hop" | "xung" | "dong-can" | null;
export type KuaStar = "sinh-khi" | "thien-y" | "dien-nien" | "phuc-vi" | "hoa-hai" | "luc-sat" | "ngu-quy" | "tuyet-menh";

export interface Person {
  label: string;
  input: PersonInput;
  solar: SolarDate;
  /** Năm âm lịch (đổi tại Tết), dùng cho xem tuổi và cung phi theo thói quen ở Việt Nam. */
  lunarYear: number;
  yearSB: StemBranch;
  napAm: { name: string; element: Element };
  kua: number;
  bazi: BaziChart;
  lifePath: Derived;
}

/** Kim Lâu theo tục lệ chỉ xét tuổi người nữ (cô dâu). */
export interface WeddingYearNote { year: number; notes: { person: 0 | 1; kind: "kim-lau" | "tam-tai" | "xung-tuoi"; age?: number }[] }

export interface Compatibility {
  engineVersion: string;
  people: [Person, Person];
  napAm: ElementRelation;
  yearStem: StemRelation;
  yearBranch: BranchRelation[];
  dayStem: StemRelation;
  dayElements: ElementRelation;
  dayBranch: BranchRelation[];
  /** Hành mạnh của người này trùng hành người kia đang cần (theo đánh giá vượng nhược đơn giản). */
  complement: [Element[], Element[]];
  kua: { group: ["dong" | "tay", "dong" | "tay"]; star: KuaStar };
  lifePathGroup: { same: boolean; groups: [number, number] };
  thisYear: number;
  personalYears: [Derived, Derived];
  weddingYears: WeddingYearNote[];
}

// ---- Cung phi (Bát trạch)
export const KUA_NAMES: Record<number, string> = { 1: "Khảm", 2: "Khôn", 3: "Chấn", 4: "Tốn", 6: "Càn", 7: "Đoài", 8: "Cấn", 9: "Ly" };
export const KUA_ELEMENT: Record<number, Element> = { 1: "thuy", 2: "tho", 3: "moc", 4: "moc", 6: "kim", 7: "kim", 8: "tho", 9: "hoa" };
export const EAST_GROUP = [1, 3, 4, 9];

/**
 * Quái số theo năm âm lịch: nam giảm dần, nữ tăng dần theo chu kỳ 9 năm (năm 1990 nam Khảm, nữ số 5).
 * Số 5 không có quẻ: nam quy về Khôn, nữ quy về Cấn.
 */
export function kuaNumber(lunarYear: number, gender: "nam" | "nu"): number {
  const raw = gender === "nam" ? mod(-(lunarYear - 1990), 9) + 1 : mod(lunarYear - 1990 + 4, 9) + 1;
  return raw === 5 ? (gender === "nam" ? 2 : 8) : raw;
}

/** Bảng Bát trạch: với mỗi quẻ, quẻ của người kia rơi vào sao nào. Thứ tự: Sinh khí, Thiên y, Diên niên, Phục vị, Họa hại, Lục sát, Ngũ quỷ, Tuyệt mệnh. */
const STAR_ORDER: KuaStar[] = ["sinh-khi", "thien-y", "dien-nien", "phuc-vi", "hoa-hai", "luc-sat", "ngu-quy", "tuyet-menh"];
const BA_ZHAI: Record<number, number[]> = {
  1: [4, 3, 9, 1, 7, 6, 8, 2],
  2: [8, 7, 6, 2, 3, 9, 4, 1],
  3: [9, 1, 4, 3, 2, 8, 6, 7],
  4: [1, 9, 3, 4, 6, 7, 2, 8],
  6: [7, 8, 2, 6, 4, 1, 3, 9],
  7: [6, 2, 8, 7, 1, 4, 9, 3],
  8: [2, 6, 7, 8, 9, 3, 1, 4],
  9: [3, 4, 1, 9, 8, 2, 7, 6],
};
export const kuaStar = (a: number, b: number): KuaStar => STAR_ORDER[BA_ZHAI[a].indexOf(b)];

// ---- Quan hệ can chi giữa hai người
export function stemRelation(a: number, b: number): StemRelation {
  if (a === b) return "dong-can";
  if (STEM_COMBOS.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) return "hop";
  if (STEM_CLASHES.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) return "xung";
  return null;
}
export const stemComboElement = (a: number, b: number) => STEM_COMBOS.find(([x, y]) => (x === a && y === b) || (x === b && y === a))?.[2];

export function branchRelations(a: number, b: number): BranchRelation[] {
  const out: BranchRelation[] = [];
  if (a === b) {
    out.push("dong-chi");
    if (SELF_PUNISH.includes(a)) out.push("tu-hinh");
    return out;
  }
  if (tamHop(a).includes(b)) out.push("tam-hop");
  if (nhiHop(a) === b) out.push("luc-hop");
  if (xungChieu(a) === b) out.push("luc-xung");
  if (lucHai(a) === b) out.push("luc-hai");
  if (BREAKS.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) out.push("tuong-pha");
  if (PUNISH_TRIPLES.some((t) => t.includes(a) && t.includes(b))) out.push("tam-hinh");
  if (RUDE_PUNISH.includes(a) && RUDE_PUNISH.includes(b)) out.push("vo-le-hinh");
  return out;
}

/** Ba năm Tam tai của một tuổi: nhóm tam hợp Thân Tý Thìn gặp Dần Mão Thìn, v.v. */
const TAM_TAI: Record<string, number[]> = { thuy: [2, 3, 4], hoa: [8, 9, 10], moc: [5, 6, 7], kim: [11, 0, 1] };
export function tamTaiBranches(branch: number): number[] {
  const group = TRIPLE_COMBOS.find(([bs]) => bs.includes(branch))!;
  return TAM_TAI[group[1]];
}
/** Tuổi mụ chia 9 dư 1, 3, 6, 8 là phạm Kim Lâu theo tục lệ. */
export const isKimLau = (tuoiMu: number) => [1, 3, 6, 8].includes(tuoiMu % 9);

/** Nhóm số chủ đạo hay được xếp cùng nhịp: 1-5-7, 2-4-8, 3-6-9. Số Master quy về số gốc. */
export const lifePathGroup = (lp: number) => {
  const root = lp > 9 ? (lp === 11 ? 2 : lp === 22 ? 4 : 6) : lp;
  return [1, 5, 7].includes(root) ? 0 : [2, 4, 8].includes(root) ? 1 : 2;
};

function toBirthInput(p: PersonInput): BirthInput {
  const known = p.hour !== undefined;
  return {
    name: p.name, calendar: "solar", year: p.year, month: p.month, day: p.day, isLeapMonth: false,
    hourMode: known ? "branch" : "unknown", hour: p.hour, minute: known ? 30 : undefined, gender: p.gender,
    timezone: "Asia/Ho_Chi_Minh", timeReference: "local", ziRule: "next-day", leapRule: "same-month",
  };
}

function person(p: PersonInput, fallback: string): Person {
  const solar = { year: p.year, month: p.month, day: p.day };
  const lunarYear = solarToLunar(solar).year;
  const yearSB = yearStemBranch(lunarYear);
  return {
    label: p.name?.trim() || fallback, input: p, solar, lunarYear, yearSB, napAm: napAmOf(yearSB),
    kua: kuaNumber(lunarYear, p.gender), bazi: computeBazi(toBirthInput(p)), lifePath: computeNumerology({ day: p.day, month: p.month, year: p.year }).lifePath,
  };
}

/** Hành chiếm từ một phần tư số chữ trở lên (kể cả tàng can). */
function strongElements(c: BaziChart): Element[] {
  const entries = Object.entries(c.elements.withHidden) as [Element, number][];
  const total = entries.reduce((s, [, n]) => s + n, 0);
  return entries.filter(([, n]) => n * 4 >= total).map(([e]) => e);
}

export function computeCompatibility(a: PersonInput, b: PersonInput, thisYear: number): Compatibility {
  const pa = person(a, "Người thứ nhất"), pb = person(b, "Người thứ hai");
  const da = pa.bazi.pillars.day!, db = pb.bazi.pillars.day!;
  const weddingYears: WeddingYearNote[] = [];
  for (let y = thisYear; y <= thisYear + 5; y++) {
    const yb = yearStemBranch(y).branch;
    const notes: WeddingYearNote["notes"] = [];
    ([pa, pb] as const).forEach((p, i) => {
      const age = y - p.lunarYear + 1;
      if (p.input.gender === "nu" && age > 0 && isKimLau(age)) notes.push({ person: i as 0 | 1, kind: "kim-lau", age });
      if (tamTaiBranches(p.yearSB.branch).includes(yb)) notes.push({ person: i as 0 | 1, kind: "tam-tai" });
      if (xungChieu(p.yearSB.branch) === yb) notes.push({ person: i as 0 | 1, kind: "xung-tuoi" });
    });
    weddingYears.push({ year: y, notes });
  }
  const supportive = (p: Person, from: Person) => strongElements(from.bazi).filter((e) => p.bazi.strength.supportive.includes(e));
  return {
    engineVersion: COMPAT_ENGINE_VERSION,
    people: [pa, pb],
    napAm: relate(pa.napAm.element, pb.napAm.element),
    yearStem: stemRelation(pa.yearSB.stem, pb.yearSB.stem),
    yearBranch: branchRelations(pa.yearSB.branch, pb.yearSB.branch),
    dayStem: stemRelation(da.stem, db.stem),
    dayElements: relate(STEM_ELEMENTS[da.stem], STEM_ELEMENTS[db.stem]),
    dayBranch: branchRelations(da.branch, db.branch),
    complement: [supportive(pb, pa), supportive(pa, pb)],
    kua: { group: [EAST_GROUP.includes(pa.kua) ? "dong" : "tay", EAST_GROUP.includes(pb.kua) ? "dong" : "tay"], star: kuaStar(pa.kua, pb.kua) },
    lifePathGroup: { same: lifePathGroup(pa.lifePath.value) === lifePathGroup(pb.lifePath.value), groups: [lifePathGroup(pa.lifePath.value), lifePathGroup(pb.lifePath.value)] },
    thisYear,
    personalYears: [personalYear(a, thisYear), personalYear(b, thisYear)],
    weddingYears,
  };
}
