import type { Element } from "@/modules/lich/can-chi";
import type { SolarDate } from "@/modules/lich/lunar";
import { CONTROLLED_BY, GENERATED_BY } from "@/modules/phong-thuy/engine/bat-trach";
import { elementCounts, findCombos, matchMenh, nut, simHexagram, yinYang, type MenhMatch, type SimHexagram } from "@/modules/sim-so/engine/sim";
import type { NumberCombo } from "@/modules/sim-so/data/numbers";
import { provinceOf } from "../data/plates";

export const PLATE_ENGINE_VERSION = "1.0.0";

export type VehicleKind = "o-to" | "xe-may";

export interface Plate {
  kind: VehicleKind;
  /** Mã tỉnh, 2 số. */
  code: string;
  /** Sê-ri: chữ cái, với xe máy kèm một chữ số (ví dụ B1). */
  series: string;
  /** Số thứ tự đăng ký, 4 hoặc 5 số. */
  number: string;
  province: string | null;
}

/**
 * Đọc biển số. Nhận chữ hoa thường, khoảng trắng, dấu chấm, gạch.
 * Ô tô: 2 số mã tỉnh + 1–2 chữ cái + 4–5 số. Xe máy: 2 số + 1–2 chữ cái + 1 số sê-ri + 4–5 số.
 */
export function parsePlate(raw: string, kind: VehicleKind): Plate | null {
  const s = raw.toUpperCase().replace(/[\s.\-–]/g, "");
  const m = kind === "o-to" ? /^(\d{2})([A-Z]{1,2})(\d{4,5})$/.exec(s) : /^(\d{2})([A-Z]{1,2}\d)(\d{4,5})$/.exec(s);
  if (!m) return null;
  return { kind, code: m[1], series: m[2], number: m[3], province: provinceOf(m[1]) };
}

/** Hiển thị: 51G-123.45, 29A-1234, 29-B1 123.45. */
export function formatPlate(p: Plate): string {
  const n = p.number.length === 5 ? `${p.number.slice(0, 3)}.${p.number.slice(3)}` : p.number;
  return p.kind === "o-to" ? `${p.code}${p.series}-${n}` : `${p.code}-${p.series} ${n}`;
}

/** Mọi chữ số trên biển, theo thứ tự. */
export const plateDigits = (p: Plate) => (p.code + p.series + p.number).replace(/\D/g, "");

export interface PlatePattern { id: string; name: string; tail: string; about: string }

const PATTERNS: Record<string, { name: string; about: string }> = {
  "ngu-quy": { name: "Ngũ quý", about: "Năm số giống nhau. Rất hiếm, thường được đấu giá cao." },
  "tu-quy": { name: "Tứ quý", about: "Bốn số cuối giống nhau." },
  "tam-hoa": { name: "Tam hoa", about: "Ba số cuối giống nhau." },
  "sanh-tien": { name: "Sảnh tiến", about: "Cả dãy số tăng đều từng bậc, gợi sự đi lên." },
  "tien": { name: "Số tiến", about: "Ba số cuối tăng đều." },
  "ganh": { name: "Số gánh", about: "Đọc xuôi ngược như nhau, như 12321 hoặc 1221." },
  "lap": { name: "Số lặp", about: "Một cặp số lặp lại hai lần, như 6868." },
  "kep": { name: "Số kép", about: "Hai cặp số đôi liền nhau, như 1188." },
  "nam-sinh": { name: "Đuôi năm sinh", about: "Bốn số cuối là một năm." },
};

const allSame = (s: string) => [...s].every((c) => c === s[0]);
const isStep = (s: string) => [...s].every((c, i) => i === 0 || Number(c) === Number(s[i - 1]) + 1);
const isPalin = (s: string) => s === [...s].reverse().join("");

/** Dạng đẹp của dãy số thứ tự (4–5 số). */
export function detectPlatePatterns(n: string, thisYear = new Date().getFullYear()): PlatePattern[] {
  const out: PlatePattern[] = [];
  const add = (id: string, tail: string) => out.push({ id, ...PATTERNS[id], tail });
  if (allSame(n)) add(n.length === 5 ? "ngu-quy" : "tu-quy", n);
  else if (allSame(n.slice(-4))) add("tu-quy", n.slice(-4));
  else if (allSame(n.slice(-3))) add("tam-hoa", n.slice(-3));
  if (!allSame(n.slice(-3))) {
    if (isStep(n)) add("sanh-tien", n);
    else if (isStep(n.slice(-3))) add("tien", n.slice(-3));
    const t4 = n.slice(-4);
    if (t4[0] !== t4[1] && t4.slice(0, 2) === t4.slice(2)) add("lap", t4);
    else if (t4[0] === t4[1] && t4[2] === t4[3] && t4[0] !== t4[2]) add("kep", t4);
    else if (isPalin(n)) add("ganh", n);
  }
  const y = Number(n.slice(-4));
  if (y >= 1940 && y <= thisYear) add("nam-sinh", n.slice(-4));
  return out;
}

export interface CarColor { element: Element; relation: "ban-menh" | "tuong-sinh" | "nen-tranh" }
/** Màu xe theo mệnh: màu bản mệnh, màu của hành sinh ra mệnh, và màu hành khắc mệnh nên tránh. */
export const carColorsFor = (e: Element): CarColor[] => [
  { element: e, relation: "ban-menh" },
  { element: GENERATED_BY[e], relation: "tuong-sinh" },
  { element: CONTROLLED_BY[e], relation: "nen-tranh" },
];

export interface PlateResult {
  plate: Plate;
  digits: string;
  nut: number;
  yinYang: { duong: number; am: number };
  elements: Record<Element, number>;
  patterns: PlatePattern[];
  combos: (NumberCombo & { atEnd: boolean })[];
  hexagram: SimHexagram;
  menh: MenhMatch | null;
  colors: CarColor[] | null;
}

export function analyzePlate(p: Plate, birth?: SolarDate | null, thisYear?: number): PlateResult {
  const digits = plateDigits(p);
  const menh = birth ? matchMenh(digits, birth) : null;
  return {
    plate: p, digits, nut: nut(p.number), yinYang: yinYang(digits), elements: elementCounts(digits),
    patterns: detectPlatePatterns(p.number, thisYear), combos: findCombos(p.number), hexagram: simHexagram(digits),
    menh, colors: menh ? carColorsFor(menh.napAm.element) : null,
  };
}
