import { describe, expect, it } from "vitest";
import { computeNumerology, normalizeName, personalMonth, personalYear, reduce } from "../engine/compute";

describe("rút gọn", () => {
  it("giữ số chủ đạo khi được yêu cầu", () => {
    expect(reduce(29)).toBe(11);
    expect(reduce(29, false)).toBe(2);
    expect(reduce(1990)).toBe(1);
    expect(reduce(2003)).toBe(5);
    expect(reduce(22)).toBe(22);
    expect(reduce(38)).toBe(11);
    expect(reduce(9)).toBe(9);
  });
});

describe("tên tiếng Việt", () => {
  it("bỏ dấu, đổi Đ", () => {
    expect(normalizeName("  Đặng   Thị Ngọc-Ánh ")).toBe("DANG THI NGOC ANH");
    expect(normalizeName("Nguyễn Hữu Ưng")).toBe("NGUYEN HUU UNG");
  });
});

describe("các con số chính", () => {
  // 20/05/1990: ngày 2, tháng 5, năm 1 → 8. Cộng dồn: 2+0+5+1+9+9+0 = 26 → 8.
  const c = computeNumerology({ fullName: "Trần An", day: 20, month: 5, year: 1990 });

  it("đường đời", () => {
    expect(c.lifePath.value).toBe(8);
    expect(c.lifePathAlt).toBeNull();
  });

  it.each([
    // [ngày, tháng, năm, đường đời]: rút gọn ngày, tháng, năm riêng (giữ 11, 22, 33) rồi cộng.
    [19, 9, 1999, 11], // 1 + 9 + 1 = 11
    [29, 4, 2005, 22], // 11 + 4 + 7 = 22
    [13, 11, 1986, 3], // 4 + 11 + 6 = 21 → 3
    [11, 2, 1999, 5], // 11 + 2 + 1 = 14 → 5
    [10, 10, 2000, 4], // 1 + 1 + 2 = 4
  ])("%i/%i/%i có đường đời %i", (day, month, year, expected) => {
    expect(computeNumerology({ day, month, year }).lifePath.value).toBe(expected);
  });

  it("ghi lại kết quả của cách cộng dồn khi khác", () => {
    // 29/02/1980: 11 + 2 + 9 = 22; cộng dồn 2+9+2+1+9+8+0 = 31 → 4.
    const c2 = computeNumerology({ day: 29, month: 2, year: 1980 });
    expect(c2.lifePath.value).toBe(22);
    expect(c2.lifePathAlt?.value).toBe(4);
  });

  it("bộ số từ tên", () => {
    // TRAN: T2 R9 A1 N5 = 17 → 8; AN: A1 N5 = 6. Sứ mệnh 8 + 6 = 14 → 5.
    expect(c.expression?.value).toBe(5);
    // Nguyên âm: A (1) + A (1) = 2. Phụ âm: T R N (16 → 7) + N (5) = 12 → 3.
    expect(c.soulUrge?.value).toBe(2);
    expect(c.personality?.value).toBe(3);
    expect(c.maturity?.value).toBe(reduce(8 + 5));
    expect(c.karmicLessons).toEqual([3, 4, 6, 7, 8]);
  });

  it("biểu đồ ngày sinh và mũi tên", () => {
    // 2 0 5 1 9 9 0: 1, 2, 5, 9×2
    expect(c.birthGrid).toEqual({ 1: 1, 2: 1, 3: 0, 4: 0, 5: 1, 6: 0, 7: 0, 8: 0, 9: 2 });
    expect(c.arrows.full).toEqual(["1-5-9"]);
    expect(c.arrows.empty).toEqual([]);
    const e = computeNumerology({ day: 1, month: 1, year: 2000 });
    expect(e.arrows.empty).toEqual(["4-5-6", "7-8-9", "3-6-9", "3-5-7"]);
  });

  it("đỉnh cao và thử thách", () => {
    // tháng 5, ngày 2, năm 1; đường đời 8 nên đỉnh 1 kết thúc ở 36 − 8 = 28 tuổi.
    expect(c.pinnacles.map((p) => p.value)).toEqual([7, 3, 1, 6]);
    expect(c.pinnacles.map((p) => p.fromAge)).toEqual([0, 29, 38, 47]);
    expect(c.challenges.map((x) => x.value)).toEqual([3, 1, 2, 4]);
  });

  it("năm và tháng cá nhân", () => {
    // 2026 → 10 → 1; ngày 2 + tháng 5 + 1 = 8.
    expect(personalYear(c.input, 2026).value).toBe(8);
    expect(personalMonth(8, 12)).toBe(2);
  });
});
