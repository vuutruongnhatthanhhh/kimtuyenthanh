import { BRANCHES, hourToBranch, yearStemBranch } from "@/modules/lich/can-chi";
import { solarToLunar, type SolarDate } from "@/modules/lich/lunar";
import { hexagramByBits, nuclearBits, type Hexagram } from "../data/hexagrams";
import { trigramByXian } from "../data/trigrams";

export const ICHING_ENGINE_VERSION = "1.0.0";

/** 6 lão âm (động), 7 thiếu dương, 8 thiếu âm, 9 lão dương (động). */
export type LineValue = 6 | 7 | 8 | 9;
export type Rand = (n: number) => number;

/** Số nguyên đều trong [0, n) từ crypto.getRandomValues, loại bỏ phần dư để không lệch. */
export function cryptoInt(n: number): number {
  const limit = Math.floor(0x1_0000_0000 / n) * n;
  const buf = new Uint32Array(1);
  for (;;) {
    crypto.getRandomValues(buf);
    if (buf[0] < limit) return buf[0] % n;
  }
}

/** Một lần gieo ba đồng xu: mỗi đồng mặt dương tính 3, mặt âm tính 2. */
export function tossCoins(rand: Rand = cryptoInt): { coins: (2 | 3)[]; value: LineValue } {
  const coins = [0, 1, 2].map(() => (rand(2) === 1 ? 3 : 2) as 2 | 3);
  return { coins, value: (coins[0] + coins[1] + coins[2]) as LineValue };
}

export const isYangValue = (v: LineValue) => v === 7 || v === 9;
export const isMoving = (v: LineValue) => v === 6 || v === 9;

export interface CastResult {
  values: LineValue[];
  primary: Hexagram;
  /** Vị trí hào động, 0–5 từ dưới lên. */
  moving: number[];
  relating: Hexagram | null;
  nuclear: Hexagram;
}

/** Ghép sáu hào (từ dưới lên) thành bản quẻ, biến quẻ và hỗ quẻ. */
export function buildCast(values: LineValue[]): CastResult {
  if (values.length !== 6) throw new Error("Cần đủ sáu hào");
  let bits = 0, changed = 0;
  const moving: number[] = [];
  values.forEach((v, i) => {
    const yang = isYangValue(v);
    if (yang) bits |= 1 << i;
    if (isMoving(v)) moving.push(i);
    if (yang !== isMoving(v)) changed |= 1 << i;
  });
  return {
    values, primary: hexagramByBits(bits), moving,
    relating: moving.length ? hexagramByBits(changed) : null,
    nuclear: hexagramByBits(nuclearBits(bits)),
  };
}

export interface MaiHoaInput { date: SolarDate; hour: number }
export interface MaiHoaDetail {
  lunar: { year: number; month: number; day: number; isLeapMonth: boolean };
  yearBranch: number;
  hourBranch: number;
  upperNumber: number;
  lowerNumber: number;
  movingLine: number;
  values: LineValue[];
}

const mod1 = (n: number, m: number) => ((n - 1) % m) + 1;

/**
 * Mai Hoa Dịch Số, lập quẻ theo thời gian (giờ Việt Nam, UTC+7).
 * Số năm là thứ tự địa chi của năm âm (Tý = 1), cộng tháng âm và ngày âm ra thượng quái (chia 8);
 * cộng thêm số giờ (Tý = 1) ra hạ quái (chia 8) và hào động (chia 6). Dư 0 lấy 8 hoặc 6.
 * Quẻ dùng số Tiên Thiên: Càn 1, Đoài 2, Ly 3, Chấn 4, Tốn 5, Khảm 6, Cấn 7, Khôn 8.
 */
export function maiHoa({ date, hour }: MaiHoaInput): MaiHoaDetail {
  const lunar = solarToLunar(date);
  const yearBranch = yearStemBranch(lunar.year).branch + 1;
  const hourBranch = hourToBranch(hour) + 1;
  const base = yearBranch + lunar.month + lunar.day;
  const upperNumber = mod1(base, 8);
  const lowerNumber = mod1(base + hourBranch, 8);
  const movingLine = mod1(base + hourBranch, 6);
  const bits = (trigramByXian(upperNumber).bits << 3) | trigramByXian(lowerNumber).bits;
  const values = Array.from({ length: 6 }, (_, i) => {
    const yang = ((bits >> i) & 1) === 1;
    if (i === movingLine - 1) return yang ? 9 : 6;
    return yang ? 7 : 8;
  }) as LineValue[];
  return { lunar, yearBranch, hourBranch, upperNumber, lowerNumber, movingLine, values };
}

export const branchName = (n1: number) => BRANCHES[n1 - 1];

/** Một đoạn cần đọc: lời quẻ (judgment) hoặc lời hào (line) của một quẻ. */
export type Focus = { kind: "judgment"; hex: Hexagram } | { kind: "line"; hex: Hexagram; pos: number } | { kind: "all"; hex: Hexagram };
export interface ReadingGuide { rule: string; focus: Focus[] }

/**
 * Quy tắc đọc hào động theo Chu Hy (Dịch học khải mông). Phần tử đầu của `focus` là trọng tâm.
 */
export function readingGuide(c: CastResult): ReadingGuide {
  const { primary, relating, moving } = c;
  const still = (h: Hexagram) => [0, 1, 2, 3, 4, 5].filter((i) => !moving.includes(i)).map((pos) => ({ kind: "line" as const, hex: h, pos }));
  switch (moving.length) {
    case 0:
      return { rule: "Không có hào động: đọc lời quẻ của bản quẻ.", focus: [{ kind: "judgment", hex: primary }] };
    case 1:
      return { rule: "Một hào động: lời của hào động ấy là trọng tâm.", focus: [{ kind: "line", hex: primary, pos: moving[0] }] };
    case 2:
      return { rule: "Hai hào động: đọc cả hai, lấy hào ở trên làm chính.", focus: [{ kind: "line", hex: primary, pos: moving[1] }, { kind: "line", hex: primary, pos: moving[0] }] };
    case 3:
      return { rule: "Ba hào động: đọc lời quẻ của bản quẻ và biến quẻ; bản quẻ là chính, biến quẻ là xu hướng.", focus: [{ kind: "judgment", hex: primary }, { kind: "judgment", hex: relating! }] };
    case 4: {
      const s = still(relating!);
      return { rule: "Bốn hào động: đọc hai hào không động của biến quẻ, lấy hào ở dưới làm chính.", focus: [s[0], s[1]] };
    }
    case 5:
      return { rule: "Năm hào động: đọc hào duy nhất không động của biến quẻ.", focus: still(relating!) };
    default:
      if (primary.all) return { rule: `Sáu hào đều động ở quẻ ${primary.name}: đọc lời ${primary.n === 1 ? "Dụng Cửu" : "Dụng Lục"}.`, focus: [{ kind: "all", hex: primary }] };
      return { rule: "Sáu hào đều động: đọc lời quẻ của biến quẻ.", focus: [{ kind: "judgment", hex: relating! }] };
  }
}
