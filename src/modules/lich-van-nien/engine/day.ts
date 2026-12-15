import { fromJdn, solarLongitude, toJdn } from "@/modules/lich/astronomy";
import { dayStemBranch, monthStemBranch, mod, napAmOf, xungChieu, yearStemBranch, type Element, type StemBranch } from "@/modules/lich/can-chi";
import { MAX_YEAR, MIN_YEAR, VN_UTC_OFFSET, lunarToSolar, solarToLunar, type LunarDate, type SolarDate } from "@/modules/lich/lunar";
import {
  DUONG_CONG, HY_THAN, LUNAR_HOLIDAYS, NGUYET_KY, SOLAR_HOLIDAYS, TAI_THAN, TAM_NUONG, TASKS, TERMS, THAN, XIU,
  type Direction, type Holiday, type Task,
} from "../data/tables";

const TZ = VN_UTC_OFFSET;
export const WEEKDAYS = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
/** Khung giờ của 12 chi, giờ Tý bắt đầu 23 giờ hôm trước. */
export const HOUR_RANGES = ["23–1", "1–3", "3–5", "5–7", "7–9", "9–11", "11–13", "13–15", "15–17", "17–19", "19–21", "21–23"];

const jdnOf = (d: SolarDate) => toJdn(d.year, d.month, d.day);
/** Kinh độ Mặt Trời lúc 24 giờ (giờ Việt Nam) của ngày jdn: ngày có tiết khí bắt đầu được tính vào tiết mới. */
const longitudeEndOfDay = (jdn: number) => solarLongitude(jdn + 0.5 - TZ / 24);

/** Chỉ số tiết khí (0..23, 0 = Tiểu hàn) đang hiệu lực vào cuối ngày jdn. */
export function termIndexOf(jdn: number): number {
  return mod(Math.floor(longitudeEndOfDay(jdn) / 15) - 19, 24);
}

/** Chi của tháng theo tiết khí: tháng Dần bắt đầu từ Lập xuân (315°). */
export function solarMonthBranch(jdn: number): number {
  return mod(2 + Math.floor(mod(longitudeEndOfDay(jdn) - 315, 360) / 30), 12);
}

/** 12 trực: Kiến là ngày có chi trùng chi tháng. */
export const trucIndex = (dayBranch: number, monthBranch: number) => mod(dayBranch - monthBranch, 12);

/** Thần trực nhật (Thanh Long… Câu Trận). `base` là chi tháng khi xét ngày, hoặc chi ngày khi xét giờ. */
export const thanIndex = (base: number, branch: number) => mod(branch - 2 * mod(base - 2, 6), 12);

/** Nhị thập bát tú xoay vòng 28 ngày; mốc: 01/01/2000 là sao Vị. */
export const xiuIndex = (jdn: number) => mod(jdn - toJdn(2000, 1, 1) + 16, 28);

/** Thời điểm (JD theo UT) Mặt Trời tới kinh độ `lon`, tìm quanh `guess`. */
function sunReaches(lon: number, guess: number): number {
  let jd = guess;
  for (let i = 0; i < 8; i++) {
    const diff = mod(solarLongitude(jd) - lon + 180, 360) - 180;
    jd -= diff * (365.2422 / 360);
    if (Math.abs(diff) < 1e-7) break;
  }
  return jd;
}

export interface TermMoment { index: number; date: SolarDate; hour: number; minute: number }

/** Ngày giờ (giờ Việt Nam) của 24 tiết khí trong năm dương lịch `year`. */
export function termsOfYear(year: number): TermMoment[] {
  return TERMS.map((t, index) => {
    const local = sunReaches(t.longitude, toJdn(year, 1, 6) - 0.5 + index * 15.22) + TZ / 24 + 0.5;
    const jdn = Math.floor(local);
    const totalMinutes = Math.round((local - jdn) * 1440);
    const carry = totalMinutes >= 1440 ? 1 : 0;
    const m = totalMinutes - carry * 1440;
    return { index, date: fromJdn(jdn + carry), hour: Math.floor(m / 60), minute: m % 60 };
  });
}

export type Taboo = "tam-nuong" | "nguyet-ky" | "duong-cong";
export const TABOO_NAMES: Record<Taboo, string> = { "tam-nuong": "Tam nương", "nguyet-ky": "Nguyệt kỵ", "duong-cong": "Dương Công kỵ nhật" };

export function taboosOf(l: Pick<LunarDate, "day" | "month">): Taboo[] {
  const out: Taboo[] = [];
  if (TAM_NUONG.includes(l.day)) out.push("tam-nuong");
  if (NGUYET_KY.includes(l.day)) out.push("nguyet-ky");
  if (DUONG_CONG.some(([m, d]) => m === l.month && d === l.day)) out.push("duong-cong");
  return out;
}

export interface DayHoliday extends Holiday { calendar: "duong" | "am" }

export function holidaysOf(s: SolarDate, l: LunarDate): DayHoliday[] {
  const out: DayHoliday[] = SOLAR_HOLIDAYS.filter((h) => h.day === s.day && h.month === s.month).map((h) => ({ ...h, calendar: "duong" as const }));
  if (!l.isLeapMonth) {
    out.push(...LUNAR_HOLIDAYS.filter((h) => h.day === l.day && h.month === l.month).map((h) => ({ ...h, calendar: "am" as const })));
    if (l.month === 12 && l.day === l.monthLength) out.push({ day: l.day, month: 12, name: "Tất niên, đêm Giao thừa", calendar: "am" });
  }
  return out;
}

export interface HourInfo { branch: number; range: string; than: number; hoangDao: boolean }
export interface DayInfo {
  solar: SolarDate;
  jdn: number;
  weekday: number;
  lunar: LunarDate;
  year: StemBranch;
  month: StemBranch;
  day: StemBranch;
  napAm: { name: string; element: Element };
  term: { index: number; startsToday: TermMoment | null };
  truc: number;
  xiu: number;
  than: number;
  hoangDao: boolean;
  hours: HourInfo[];
  xung: number;
  hyThan: Direction;
  taiThan: Direction;
  taboos: Taboo[];
  holidays: DayHoliday[];
}

const termCache = new Map<number, TermMoment[]>();
function cachedTerms(year: number) {
  let t = termCache.get(year);
  if (!t) {
    if (termCache.size > 50) termCache.clear();
    t = termsOfYear(year);
    termCache.set(year, t);
  }
  return t;
}

export function dayInfo(solar: SolarDate): DayInfo {
  const jdn = jdnOf(solar);
  const lunar = solarToLunar(solar);
  const year = yearStemBranch(lunar.year);
  const day = dayStemBranch(solar);
  const termIdx = termIndexOf(jdn);
  const startsToday = cachedTerms(solar.year).find((t) => t.index === termIdx && jdnOf(t.date) === jdn) ?? null;
  const than = thanIndex(mod(lunar.month + 1, 12), day.branch);
  return {
    solar,
    jdn,
    weekday: mod(jdn + 1, 7),
    lunar,
    year,
    month: monthStemBranch(year.stem, lunar.month),
    day,
    napAm: napAmOf(day),
    term: { index: termIdx, startsToday },
    truc: trucIndex(day.branch, solarMonthBranch(jdn)),
    xiu: xiuIndex(jdn),
    than,
    hoangDao: THAN[than].hoangDao,
    hours: HOUR_RANGES.map((range, branch) => {
      const t = thanIndex(day.branch, branch);
      return { branch, range, than: t, hoangDao: THAN[t].hoangDao };
    }),
    xung: xungChieu(day.branch),
    hyThan: HY_THAN[day.stem],
    taiThan: TAI_THAN[day.stem],
    taboos: taboosOf(lunar),
    holidays: holidaysOf(solar, lunar),
  };
}

export const inRange = (year: number) => Number.isInteger(year) && year >= MIN_YEAR && year <= MAX_YEAR;

/** Các ngày của tháng dương lịch, kèm vài ô đệm để lưới bắt đầu từ thứ Hai. */
export function monthGrid(year: number, month: number): { lead: number; days: DayInfo[] } {
  const first = toJdn(year, month, 1);
  const lead = mod(first, 7); // JDN chia 7 dư 0 là thứ Hai
  const count = toJdn(month === 12 ? year + 1 : year, month === 12 ? 1 : month + 1, 1) - first;
  return { lead, days: Array.from({ length: count }, (_, i) => dayInfo(fromJdn(first + i))) };
}

export interface GoodDay { info: DayInfo; xiuGood: boolean }

/**
 * Ngày hợp việc theo lịch vạn sự: ngày hoàng đạo, trực hợp việc, không rơi vào
 * Tam nương, Nguyệt kỵ, Dương Công kỵ, và (nếu có năm sinh) không xung chi tuổi.
 */
export function findGoodDays(task: Task, from: SolarDate, days: number, birthBranch: number | null = null): GoodDay[] {
  const start = jdnOf(from);
  const out: GoodDay[] = [];
  for (let j = start; j < start + days; j++) {
    const s = fromJdn(j);
    if (!inRange(s.year)) break;
    const info = dayInfo(s);
    if (!info.hoangDao || !task.truc.includes(info.truc) || info.taboos.length) continue;
    if (birthBranch !== null && info.xung === birthBranch) continue;
    out.push({ info, xiuGood: XIU[info.xiu].good });
  }
  return out;
}

export const taskById = (id: string) => TASKS.find((t) => t.id === id);

export interface YearHoliday { holiday: DayHoliday; solar: SolarDate; lunar: LunarDate }

/** Ngày lễ âm và dương lịch rơi vào năm dương lịch `year`, xếp theo ngày. */
export function holidaysOfYear(year: number): YearHoliday[] {
  const out: YearHoliday[] = [];
  for (let j = toJdn(year, 1, 1); j <= toJdn(year, 12, 31); j++) {
    const s = fromJdn(j);
    const l = solarToLunar(s);
    for (const h of holidaysOf(s, l)) out.push({ holiday: h, solar: s, lunar: l });
  }
  return out;
}

/** Ngày dương lịch của mồng 1 Tết âm lịch năm `year`. */
export const tetOf = (year: number) => lunarToSolar({ year, month: 1, day: 1, isLeapMonth: false });
