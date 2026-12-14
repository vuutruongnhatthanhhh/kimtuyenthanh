import { nameOf, napAmOf, yearStemBranch, type Element } from "@/modules/lich/can-chi";
import { isValidSolar, solarToLunar, type SolarDate } from "@/modules/lich/lunar";
import { hexagramByBits, type Hexagram } from "@/modules/kinh-dich/data/hexagrams";
import { trigramByXian, type Trigram } from "@/modules/kinh-dich/data/trigrams";
import { CONTROLLED_BY, GENERATED_BY } from "@/modules/phong-thuy/engine/bat-trach";
import { CARRIERS, COMBOS, DIGITS, PATTERN_INFO, type NumberCombo } from "../data/numbers";

export const SIM_ENGINE_VERSION = "1.0.0";

/** Chuẩn hóa số di động Việt Nam về 10 số bắt đầu bằng 0. Nhận khoảng trắng, dấu chấm, gạch, +84 hoặc 84. */
export function normalizePhone(raw: string): string | null {
  let s = raw.replace(/[\s.\-()]/g, "");
  if (s.startsWith("+84")) s = "0" + s.slice(3);
  else if (/^84\d{9}$/.test(s)) s = "0" + s.slice(2);
  return /^0[35789]\d{8}$/.test(s) ? s : null;
}

/** Hiển thị dạng 0xxx xxx xxx. */
export const formatPhone = (n: string) => `${n.slice(0, 4)} ${n.slice(4, 7)} ${n.slice(7)}`;

export const carrierOf = (n: string) => CARRIERS.find((c) => c.prefixes.includes(n.slice(0, 3)))?.name ?? null;

const digitsOf = (n: string) => [...n].map(Number);

/** Tổng nút: tổng các chữ số lấy hàng đơn vị; dư 0 gọi là 10 nút. */
export function nut(n: string): number {
  const r = digitsOf(n).reduce((a, b) => a + b, 0) % 10;
  return r === 0 ? 10 : r;
}

export function yinYang(n: string): { duong: number; am: number } {
  const duong = digitsOf(n).filter((d) => d % 2 === 1).length;
  return { duong, am: n.length - duong };
}

export function elementCounts(n: string): Record<Element, number> {
  const c: Record<Element, number> = { kim: 0, moc: 0, thuy: 0, hoa: 0, tho: 0 };
  for (const d of digitsOf(n)) c[DIGITS[d].element]++;
  return c;
}

export interface Pattern { id: string; name: string; tail: string; about: string }

const allSame = (s: string) => [...s].every((c) => c === s[0]);
const isStep = (s: string) => [...s].every((c, i) => i === 0 || Number(c) === Number(s[i - 1]) + 1);
const isPalin = (s: string) => s === [...s].reverse().join("");
const info = (id: string) => PATTERN_INFO.find((p) => p.id === id)!;

/** Nhận dạng đuôi số. Mỗi nhóm chỉ lấy dạng mạnh nhất (ví dụ có tứ quý thì không kể tam hoa). */
export function detectPatterns(n: string, thisYear = new Date().getFullYear()): Pattern[] {
  const out: Pattern[] = [];
  const add = (id: string, len: number) => out.push({ id, name: info(id).name, tail: n.slice(-len), about: info(id).about });
  const same = [6, 5, 4, 3].find((k) => allSame(n.slice(-k)));
  if (same) add(({ 6: "luc-quy", 5: "ngu-quy", 4: "tu-quy", 3: "tam-hoa" } as const)[same as 3 | 4 | 5 | 6], same);
  if (!same) {
    const step = [6, 5, 4, 3].find((k) => isStep(n.slice(-k)));
    if (step) add("tien", step);
    const t6 = n.slice(-6);
    if (t6.slice(0, 3) === t6.slice(3) || (t6.slice(0, 2) === t6.slice(2, 4) && t6.slice(2, 4) === t6.slice(4))) add("taxi", 6);
    else {
      const t4 = n.slice(-4);
      if (t4[0] !== t4[1] && t4.slice(0, 2) === t4.slice(2)) add("lap", 4);
      if (t4[0] === t4[1] && t4[2] === t4[3] && t4[0] !== t4[2]) add("kep", 4);
    }
    const repeated = out.some((p) => p.id === "taxi" || p.id === "lap" || p.id === "kep");
    const g = repeated ? undefined : [6, 5, 4].find((k) => isPalin(n.slice(-k)) && !allSame(n.slice(-k)));
    if (g) add("ganh", g);
  }
  const y = Number(n.slice(-4));
  if (y >= 1940 && y <= thisYear) add("nam-sinh", 4);
  const t6 = n.slice(-6);
  const dd = Number(t6.slice(0, 2)), mm = Number(t6.slice(2, 4)), yy = Number(t6.slice(4));
  const fullYear = yy + (2000 + yy <= thisYear ? 2000 : 1900);
  if (isValidSolar({ year: fullYear, month: mm, day: dd })) add("ngay-sinh", 6);
  return out;
}

/** Các cặp, cụm số quen thuộc trong 6 số cuối; cụm dài được ưu tiên, cụm ngắn nằm trong cụm dài thì bỏ. */
export function findCombos(n: string): (NumberCombo & { atEnd: boolean })[] {
  const tail = n.slice(-6);
  const found: (NumberCombo & { atEnd: boolean; at: number })[] = [];
  const used = new Set<number>();
  for (const c of COMBOS) {
    for (let i = tail.indexOf(c.code); i !== -1; i = tail.indexOf(c.code, i + 1)) {
      const span = Array.from({ length: c.code.length }, (_, k) => i + k);
      if (c.code.length > 2 || !span.every((p) => used.has(p))) {
        if (!found.some((f) => f.code === c.code)) found.push({ ...c, atEnd: i + c.code.length === tail.length, at: i });
        span.forEach((p) => used.add(p));
      }
    }
  }
  return found.sort((a, b) => Number(b.atEnd) - Number(a.atEnd) || b.at - a.at).map((c) => ({ code: c.code, name: c.name, about: c.about, atEnd: c.atEnd }));
}

const mod1 = (x: number, m: number) => ((x - 1) % m) + 1;

export interface SimHexagram {
  firstSum: number;
  secondSum: number;
  upper: Trigram;
  lower: Trigram;
  movingLine: number;
  main: Hexagram;
  changed: Hexagram;
}

/**
 * Lập quẻ theo cách phổ biến khi xem sim: tổng năm số đầu chia 8 ra thượng quái, tổng năm số sau chia 8 ra hạ quái
 * (dư 0 lấy 8, số Tiên Thiên), tổng cả dãy chia 6 ra hào động (dư 0 lấy 6).
 */
export function simHexagram(n: string): SimHexagram {
  const d = digitsOf(n);
  const half = Math.floor(d.length / 2);
  const firstSum = d.slice(0, half).reduce((a, b) => a + b, 0);
  const secondSum = d.slice(half).reduce((a, b) => a + b, 0);
  const upper = trigramByXian(mod1(Math.max(firstSum, 1), 8));
  const lower = trigramByXian(mod1(Math.max(secondSum, 1), 8));
  const movingLine = mod1(Math.max(firstSum + secondSum, 1), 6);
  const bits = (upper.bits << 3) | lower.bits;
  return { firstSum, secondSum, upper, lower, movingLine, main: hexagramByBits(bits), changed: hexagramByBits(bits ^ (1 << (movingLine - 1))) };
}

export type DigitRelation = "same" | "support" | "drain" | "control" | "controlled";
/** Quan hệ của hành một con số với hành bản mệnh. */
export function relationToMenh(menh: Element, e: Element): DigitRelation {
  if (e === menh) return "same";
  if (e === GENERATED_BY[menh]) return "support";
  if (e === CONTROLLED_BY[menh]) return "control";
  if (GENERATED_BY[e] === menh) return "drain";
  return "controlled";
}

export interface MenhMatch {
  canChi: string;
  napAm: { name: string; element: Element };
  counts: Record<DigitRelation, number>;
  lastDigit: { d: number; relation: DigitRelation };
  /** Số chữ số tương hợp (cùng hành hoặc sinh mệnh) trừ số chữ số khắc mệnh. */
  balance: "hop" | "can-bang" | "nghieng-khac";
}

export function matchMenh(n: string, birth: SolarDate): MenhMatch {
  const sb = yearStemBranch(solarToLunar(birth).year);
  const napAm = napAmOf(sb);
  const counts: Record<DigitRelation, number> = { same: 0, support: 0, drain: 0, control: 0, controlled: 0 };
  for (const d of digitsOf(n)) counts[relationToMenh(napAm.element, DIGITS[d].element)]++;
  const last = Number(n[n.length - 1]);
  const good = counts.same + counts.support;
  const balance = good - counts.control >= 2 ? "hop" : counts.control - good >= 2 ? "nghieng-khac" : "can-bang";
  return { canChi: nameOf(sb), napAm, counts, lastDigit: { d: last, relation: relationToMenh(napAm.element, DIGITS[last].element) }, balance };
}

export interface SimResult {
  number: string;
  carrier: string | null;
  nut: number;
  yinYang: { duong: number; am: number };
  elements: Record<Element, number>;
  dominant: Element[];
  patterns: Pattern[];
  combos: (NumberCombo & { atEnd: boolean })[];
  distinctTail: number;
  hexagram: SimHexagram;
  menh: MenhMatch | null;
}

export function analyzeSim(n: string, birth?: SolarDate | null, thisYear?: number): SimResult {
  const elements = elementCounts(n);
  const max = Math.max(...Object.values(elements));
  return {
    number: n, carrier: carrierOf(n), nut: nut(n), yinYang: yinYang(n), elements,
    dominant: (Object.keys(elements) as Element[]).filter((e) => elements[e] === max),
    patterns: detectPatterns(n, thisYear), combos: findCombos(n),
    distinctTail: new Set(n.slice(-6)).size,
    hexagram: simHexagram(n),
    menh: birth ? matchMenh(n, birth) : null,
  };
}
