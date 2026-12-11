import { fromJdn, newMoon, solarLongitude, toJdn } from "./astronomy";

export const VN_UTC_OFFSET = 7;
export const MIN_YEAR = 1900;
export const MAX_YEAR = 2100;

export interface SolarDate { year: number; month: number; day: number }
export interface LunarDate { year: number; month: number; day: number; isLeapMonth: boolean; monthLength: number }

const cache = new Map<string, number>();
function memo(key: string, compute: () => number) {
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  if (cache.size > 20000) cache.clear();
  const value = compute();
  cache.set(key, value);
  return value;
}

/** JDN của ngày mồng một của tuần trăng k tại múi giờ tz. */
const monthStart = (k: number, tz: number) => memo(`m${k}/${tz}`, () => Math.floor(newMoon(k) + 0.5 + tz / 24));
/** Cung 30° (0..11) của Mặt Trời lúc 0 giờ địa phương ngày jdn. */
const sunSector = (jdn: number, tz: number) => memo(`s${jdn}/${tz}`, () => Math.floor(solarLongitude(jdn - 0.5 - tz / 24) / 30));

function lunationAt(jdn: number, tz: number): number {
  let k = Math.floor((jdn - 2451550.1) / 29.530588861);
  while (monthStart(k + 1, tz) <= jdn) k++;
  while (monthStart(k, tz) > jdn) k--;
  return k;
}

/** Tuần trăng chứa Đông chí của năm dương lịch `year` (tháng 11 âm). */
function month11(year: number, tz: number): number {
  return memo(`e${year}/${tz}`, () => {
    const k = lunationAt(toJdn(year, 12, 31), tz);
    return sunSector(monthStart(k, tz), tz) >= 9 ? k - 1 : k;
  });
}

/** Các tháng từ tháng 11 năm `base` tới trước tháng 11 năm sau. */
function monthsFrom(base: number, tz: number) {
  const a = month11(base, tz);
  const n = month11(base + 1, tz) - a;
  let leap = -1;
  if (n === 13) {
    // Tháng đầu tiên không chứa trung khí là tháng nhuận.
    for (let i = 1; i < 13 && leap < 0; i++) {
      if (sunSector(monthStart(a + i, tz), tz) === sunSector(monthStart(a + i + 1, tz), tz)) leap = i;
    }
  }
  return Array.from({ length: n }, (_, i) => {
    const raw = 11 + i - (leap > 0 && i >= leap ? 1 : 0);
    const start = monthStart(a + i, tz);
    return {
      month: raw > 12 ? raw - 12 : raw,
      year: raw > 12 ? base + 1 : base,
      isLeapMonth: i === leap,
      start,
      length: monthStart(a + i + 1, tz) - start,
    };
  });
}

export const daysInSolarMonth = (year: number, month: number) =>
  month === 2 ? ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 29 : 28) : [4, 6, 9, 11].includes(month) ? 30 : 31;

export const isValidSolar = ({ year, month, day }: SolarDate) =>
  [year, month, day].every(Number.isInteger) && month >= 1 && month <= 12 && day >= 1 && day <= daysInSolarMonth(year, month);

function assertRange(year: number) {
  // Nới một năm ở mỗi đầu để xử lý ranh giới giao thừa.
  if (year < MIN_YEAR - 1 || year > MAX_YEAR + 1) throw new RangeError(`Năm nằm ngoài phạm vi ${MIN_YEAR}–${MAX_YEAR}.`);
}

export function solarToLunar(date: SolarDate, tz = VN_UTC_OFFSET): LunarDate {
  if (!isValidSolar(date)) throw new RangeError("Ngày dương lịch không tồn tại.");
  assertRange(date.year);
  const jdn = toJdn(date.year, date.month, date.day);
  const base = jdn >= monthStart(month11(date.year, tz), tz) ? date.year : date.year - 1;
  const m = monthsFrom(base, tz).find((x) => jdn >= x.start && jdn < x.start + x.length);
  if (!m) throw new Error("Không xác định được tháng âm lịch.");
  return { year: m.year, month: m.month, day: jdn - m.start + 1, isLeapMonth: m.isLeapMonth, monthLength: m.length };
}

export function lunarToSolar(d: { year: number; month: number; day: number; isLeapMonth: boolean }, tz = VN_UTC_OFFSET): SolarDate {
  assertRange(d.year);
  const m = monthsFrom(d.month >= 11 ? d.year : d.year - 1, tz).find(
    (x) => x.year === d.year && x.month === d.month && x.isLeapMonth === d.isLeapMonth,
  );
  if (!m) throw new RangeError(d.isLeapMonth ? `Năm ${d.year} âm lịch không có tháng ${d.month} nhuận.` : "Tháng âm lịch không tồn tại.");
  if (!Number.isInteger(d.day) || d.day < 1 || d.day > m.length) throw new RangeError(`Tháng ${d.month} âm lịch này chỉ có ${m.length} ngày.`);
  return fromJdn(m.start + d.day - 1);
}

/** Tháng nhuận của năm âm lịch, hoặc null. */
export function leapMonthOf(lunarYear: number, tz = VN_UTC_OFFSET): number | null {
  const all = [...monthsFrom(lunarYear - 1, tz), ...monthsFrom(lunarYear, tz)];
  return all.find((m) => m.year === lunarYear && m.isLeapMonth)?.month ?? null;
}

export function addDays(d: SolarDate, n: number): SolarDate {
  return fromJdn(toJdn(d.year, d.month, d.day) + n);
}
