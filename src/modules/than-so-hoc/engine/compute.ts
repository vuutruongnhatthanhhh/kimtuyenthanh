/**
 * Thần số học theo hệ Pythagoras. Hàm thuần, không gọi mạng; chạy được ngay trên trình duyệt.
 * Bảng chữ: A J S = 1, B K T = 2, C L U = 3, D M V = 4, E N W = 5, F O X = 6, G P Y = 7, H Q Z = 8, I R = 9.
 */
export const NUMEROLOGY_ENGINE_VERSION = "1.0.0";
export const MASTER_NUMBERS = [11, 22, 33] as const;

export interface NumerologyInput { fullName?: string; day: number; month: number; year: number }

/** Một con số kèm diễn giải phép tính, để người dùng tự kiểm lại. */
export interface Derived { value: number; steps: string }

export type ArrowId = "1-2-3" | "4-5-6" | "7-8-9" | "1-4-7" | "2-5-8" | "3-6-9" | "1-5-9" | "3-5-7";
export const ARROWS: Record<ArrowId, number[]> = {
  "1-2-3": [1, 2, 3], "4-5-6": [4, 5, 6], "7-8-9": [7, 8, 9], "1-4-7": [1, 4, 7], "2-5-8": [2, 5, 8], "3-6-9": [3, 6, 9], "1-5-9": [1, 5, 9], "3-5-7": [3, 5, 7],
};

export interface NumerologyChart {
  engineVersion: string;
  input: NumerologyInput;
  normalizedName: string | null;
  lifePath: Derived;
  /** Cách cộng dồn mọi chữ số, chỉ ghi lại khi cho kết quả khác. */
  lifePathAlt: Derived | null;
  birthday: Derived;
  attitude: Derived;
  expression: Derived | null;
  soulUrge: Derived | null;
  personality: Derived | null;
  maturity: Derived | null;
  /** Các chữ số 1–9 vắng trong tên (bài học cần học thêm). */
  karmicLessons: number[];
  /** Chữ số xuất hiện nhiều nhất trong tên. */
  hiddenPassion: { digits: number[]; count: number } | null;
  birthGrid: Record<number, number>;
  nameGrid: Record<number, number> | null;
  arrows: { full: ArrowId[]; empty: ArrowId[] };
  pinnacles: { value: number; fromAge: number; toAge: number | null; steps: string }[];
  challenges: { value: number; steps: string }[];
}

const LETTER_VALUE: Record<string, number> = Object.fromEntries(
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((c, i) => [c, (i % 9) + 1]),
);
const VOWELS = new Set(["A", "E", "I", "O", "U", "Y"]);

export const digitSum = (n: number) => String(Math.abs(n)).split("").reduce((a, d) => a + Number(d), 0);

/** Rút gọn về một chữ số, giữ số chủ đạo 11, 22, 33 nếu `keepMaster`. Trả về các bước trung gian. */
export function reduceTrace(n: number, keepMaster = true): number[] {
  const trace = [n];
  let x = n;
  while (x > 9 && !(keepMaster && (MASTER_NUMBERS as readonly number[]).includes(x))) {
    x = digitSum(x);
    trace.push(x);
  }
  return trace;
}
export const reduce = (n: number, keepMaster = true) => reduceTrace(n, keepMaster).at(-1)!;
const arrow = (n: number, keepMaster = true) => reduceTrace(n, keepMaster).join(" → ");

/** Bỏ dấu tiếng Việt, đổi Đ thành D, chỉ giữ chữ cái Latinh và khoảng trắng. */
export function normalizeName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "D")
    .toUpperCase()
    .replace(/[^A-Z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Tổng theo từng từ trong tên, mỗi từ rút gọn riêng rồi cộng lại (giữ số chủ đạo). */
function nameNumber(words: string[], pick: (c: string) => boolean, label: string): Derived | null {
  const parts = words.map((w) => {
    const letters = w.split("").filter(pick);
    const sum = letters.reduce((a, c) => a + LETTER_VALUE[c], 0);
    return { w, letters, sum, value: sum === 0 ? 0 : reduce(sum) };
  });
  const total = parts.reduce((a, p) => a + p.value, 0);
  if (total === 0) return null;
  const detail = parts.filter((p) => p.sum > 0).map((p) => `${p.w} (${p.letters.map((c) => LETTER_VALUE[c]).join("+")} = ${arrow(p.sum)})`).join("; ");
  return { value: reduce(total), steps: `${label}: ${detail}. Cộng: ${parts.filter((p) => p.sum > 0).map((p) => p.value).join(" + ")} = ${arrow(total)}.` };
}

/** Bộ số từ họ tên, không cần ngày sinh (dùng cho mục Đặt tên). */
export function nameNumbers(fullName: string): { normalized: string; expression: Derived; soulUrge: Derived | null; personality: Derived | null } | null {
  const normalized = normalizeName(fullName);
  if (!normalized) return null;
  const words = normalized.split(" ");
  const expression = nameNumber(words, () => true, "Mọi chữ cái");
  if (!expression) return null;
  return { normalized, expression, soulUrge: nameNumber(words, (c) => VOWELS.has(c), "Nguyên âm"), personality: nameNumber(words, (c) => !VOWELS.has(c), "Phụ âm") };
}

export function computeNumerology(input: NumerologyInput): NumerologyChart {
  const { day, month, year } = input;

  // ---- Đường đời: rút gọn ngày, tháng, năm riêng rồi cộng
  const [d, m, y] = [reduce(day), reduce(month), reduce(year)];
  const lp = reduce(d + m + y);
  const lifePath: Derived = {
    value: lp,
    steps: `Ngày ${arrow(day)}; tháng ${arrow(month)}; năm ${year} → ${reduceTrace(year).slice(1).join(" → ")}. Cộng: ${d} + ${m} + ${y} = ${arrow(d + m + y)}.`,
  };
  const digits = `${day}${month}${year}`.split("").map(Number);
  const allSum = digits.reduce((a, b) => a + b, 0);
  const alt = reduce(allSum);
  const lifePathAlt = alt !== lp ? { value: alt, steps: `Cộng dồn mọi chữ số: ${digits.join(" + ")} = ${arrow(allSum)}.` } : null;

  const birthday: Derived = { value: reduce(day), steps: `Ngày sinh ${arrow(day)}.` };
  const attitude: Derived = { value: reduce(reduce(day, false) + reduce(month, false), false), steps: `Ngày ${reduce(day, false)} + tháng ${reduce(month, false)} = ${arrow(reduce(day, false) + reduce(month, false), false)}.` };

  // ---- Bộ số từ tên
  const normalizedName = input.fullName ? normalizeName(input.fullName) || null : null;
  const words = normalizedName?.split(" ") ?? [];
  const expression = normalizedName ? nameNumber(words, () => true, "Mọi chữ cái") : null;
  const soulUrge = normalizedName ? nameNumber(words, (c) => VOWELS.has(c), "Nguyên âm") : null;
  const personality = normalizedName ? nameNumber(words, (c) => !VOWELS.has(c), "Phụ âm") : null;
  const maturity = expression ? { value: reduce(lp + expression.value), steps: `Đường đời ${lp} + Sứ mệnh ${expression.value} = ${arrow(lp + expression.value)}.` } : null;

  const nameGrid = normalizedName ? countDigits(normalizedName.replace(/ /g, "").split("").map((c) => LETTER_VALUE[c])) : null;
  const karmicLessons = nameGrid ? [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => nameGrid[n] === 0) : [];
  let hiddenPassion: NumerologyChart["hiddenPassion"] = null;
  if (nameGrid) {
    const max = Math.max(...Object.values(nameGrid));
    if (max > 0) hiddenPassion = { digits: [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((n) => nameGrid[n] === max), count: max };
  }

  // ---- Biểu đồ ngày sinh và các mũi tên
  const birthGrid = countDigits(digits);
  const ids = Object.keys(ARROWS) as ArrowId[];
  const arrows = {
    full: ids.filter((id) => ARROWS[id].every((n) => birthGrid[n] > 0)),
    empty: ids.filter((id) => ARROWS[id].every((n) => birthGrid[n] === 0)),
  };

  // ---- Bốn đỉnh cao và bốn thử thách
  const [m1, d1, y1] = [reduce(month, false), reduce(day, false), reduce(year, false)];
  const p1 = reduce(m1 + d1), p2 = reduce(d1 + y1), p4 = reduce(m1 + y1);
  const p3 = reduce(reduce(p1, false) + reduce(p2, false));
  const end1 = 36 - reduce(lp, false);
  const pinnacles = [
    { value: p1, fromAge: 0, toAge: end1, steps: `Tháng ${m1} + ngày ${d1} = ${arrow(m1 + d1)}` },
    { value: p2, fromAge: end1 + 1, toAge: end1 + 9, steps: `Ngày ${d1} + năm ${y1} = ${arrow(d1 + y1)}` },
    { value: p3, fromAge: end1 + 10, toAge: end1 + 18, steps: `Đỉnh 1 + đỉnh 2 = ${reduce(p1, false)} + ${reduce(p2, false)} = ${arrow(reduce(p1, false) + reduce(p2, false))}` },
    { value: p4, fromAge: end1 + 19, toAge: null, steps: `Tháng ${m1} + năm ${y1} = ${arrow(m1 + y1)}` },
  ];
  const c1 = Math.abs(m1 - d1), c2 = Math.abs(d1 - y1), c3 = Math.abs(c1 - c2), c4 = Math.abs(m1 - y1);
  const challenges = [
    { value: c1, steps: `|tháng ${m1} − ngày ${d1}| = ${c1}` },
    { value: c2, steps: `|ngày ${d1} − năm ${y1}| = ${c2}` },
    { value: c3, steps: `|${c1} − ${c2}| = ${c3}` },
    { value: c4, steps: `|tháng ${m1} − năm ${y1}| = ${c4}` },
  ];

  return {
    engineVersion: NUMEROLOGY_ENGINE_VERSION, input, normalizedName, lifePath, lifePathAlt, birthday, attitude, expression, soulUrge, personality, maturity,
    karmicLessons, hiddenPassion, birthGrid, nameGrid, arrows, pinnacles, challenges,
  };
}

function countDigits(list: number[]): Record<number, number> {
  const out: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  for (const n of list) if (n >= 1 && n <= 9) out[n]++;
  return out;
}

/** Năm cá nhân của năm dương lịch `year`: ngày + tháng + năm, rút về 1–9. */
export function personalYear(input: NumerologyInput, year: number): Derived {
  const [d, m, y] = [reduce(input.day, false), reduce(input.month, false), reduce(year, false)];
  return { value: reduce(d + m + y, false), steps: `Ngày ${d} + tháng ${m} + năm ${year} (${y}) = ${arrow(d + m + y, false)}` };
}
export const personalMonth = (py: number, month: number) => reduce(py + month, false);

/** Tuổi tròn tại năm `year` (đã qua sinh nhật hay chưa không xét). */
export const ageInYear = (input: NumerologyInput, year: number) => year - input.year;
