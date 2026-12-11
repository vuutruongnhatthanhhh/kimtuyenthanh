import { toJdn } from "./astronomy";
import type { SolarDate } from "./lunar";

export type Element = "kim" | "moc" | "thuy" | "hoa" | "tho";
export type Polarity = "duong" | "am";
export const ELEMENT_NAMES: Record<Element, string> = { kim: "Kim", moc: "Mộc", thuy: "Thủy", hoa: "Hỏa", tho: "Thổ" };

export const STEMS = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"] as const;
export const BRANCHES = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"] as const;
export const STEM_ELEMENTS: Element[] = ["moc", "moc", "hoa", "hoa", "tho", "tho", "kim", "kim", "thuy", "thuy"];
export const BRANCH_ELEMENTS: Element[] = ["thuy", "tho", "moc", "moc", "tho", "hoa", "hoa", "tho", "kim", "kim", "tho", "thuy"];
/** Dùng chung cho can và chi: chỉ số chẵn (từ 0) là dương. */
export const polarityOf = (i: number): Polarity => (i % 2 === 0 ? "duong" : "am");

export const mod = (n: number, m: number) => ((n % m) + m) % m;

export interface StemBranch { stem: number; branch: number }
export const nameOf = (sb: StemBranch) => `${STEMS[sb.stem]} ${BRANCHES[sb.branch]}`;

export const yearStemBranch = (lunarYear: number): StemBranch => ({ stem: mod(lunarYear - 4, 10), branch: mod(lunarYear - 4, 12) });

/** Ngũ hổ độn: tháng Giêng luôn là tháng Dần. */
export const monthStemBranch = (yearStem: number, lunarMonth: number): StemBranch => ({
  stem: mod(yearStem * 2 + 1 + lunarMonth, 10),
  branch: mod(lunarMonth + 1, 12),
});

export function dayStemBranch(d: SolarDate): StemBranch {
  const j = toJdn(d.year, d.month, d.day);
  return { stem: mod(j + 9, 10), branch: mod(j + 1, 12) };
}

/** Ngũ thử độn: can giờ Tý suy từ can ngày. */
export const hourStemBranch = (dayStem: number, hourBranch: number): StemBranch => ({
  stem: mod(dayStem * 2 + hourBranch, 10),
  branch: hourBranch,
});

export const hourToBranch = (hour: number) => Math.floor(mod(hour + 1, 24) / 2);

/** 30 nạp âm theo thứ tự lục thập hoa giáp, mỗi mục ứng với một cặp can chi. */
const NAP_AM_ROWS: [string, Element][] = [
  ["Hải Trung Kim", "kim"], ["Lư Trung Hỏa", "hoa"], ["Đại Lâm Mộc", "moc"], ["Lộ Bàng Thổ", "tho"], ["Kiếm Phong Kim", "kim"],
  ["Sơn Đầu Hỏa", "hoa"], ["Giản Hạ Thủy", "thuy"], ["Thành Đầu Thổ", "tho"], ["Bạch Lạp Kim", "kim"], ["Dương Liễu Mộc", "moc"],
  ["Tuyền Trung Thủy", "thuy"], ["Ốc Thượng Thổ", "tho"], ["Tích Lịch Hỏa", "hoa"], ["Tùng Bách Mộc", "moc"], ["Trường Lưu Thủy", "thuy"],
  ["Sa Trung Kim", "kim"], ["Sơn Hạ Hỏa", "hoa"], ["Bình Địa Mộc", "moc"], ["Bích Thượng Thổ", "tho"], ["Kim Bạch Kim", "kim"],
  ["Phú Đăng Hỏa", "hoa"], ["Thiên Hà Thủy", "thuy"], ["Đại Trạch Thổ", "tho"], ["Thoa Xuyến Kim", "kim"], ["Tang Đố Mộc", "moc"],
  ["Đại Khê Thủy", "thuy"], ["Sa Trung Thổ", "tho"], ["Thiên Thượng Hỏa", "hoa"], ["Thạch Lựu Mộc", "moc"], ["Đại Hải Thủy", "thuy"],
];
export const NAP_AM = NAP_AM_ROWS.map(([name, element]) => ({ name, element }));

/** Vị trí 0..59 trong lục thập hoa giáp. Can và chi phải cùng âm dương. */
export function sexagenaryIndex({ stem, branch }: StemBranch): number {
  if (mod(stem - branch, 2) !== 0) throw new RangeError("Can và chi phải cùng âm dương.");
  return mod(6 * stem - 5 * branch, 60);
}
export const napAmOf = (sb: StemBranch) => NAP_AM[Math.floor(sexagenaryIndex(sb) / 2)];

const SINH: Record<Element, Element> = { moc: "hoa", hoa: "tho", tho: "kim", kim: "thuy", thuy: "moc" };
const KHAC: Record<Element, Element> = { moc: "tho", tho: "thuy", thuy: "hoa", hoa: "kim", kim: "moc" };
export type ElementRelation = "same" | "generates" | "generated-by" | "controls" | "controlled-by";

/** Quan hệ của hành a đối với hành b. */
export function relate(a: Element, b: Element): ElementRelation {
  if (a === b) return "same";
  if (SINH[a] === b) return "generates";
  if (SINH[b] === a) return "generated-by";
  return KHAC[a] === b ? "controls" : "controlled-by";
}

export const tamHop = (b: number) => [mod(b + 4, 12), mod(b + 8, 12)];
export const xungChieu = (b: number) => mod(b + 6, 12);
export const nhiHop = (b: number) => mod(1 - b, 12);
export const lucHai = (b: number) => mod(7 - b, 12);
