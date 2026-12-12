import { describe, expect, it } from "vitest";
import { HEXAGRAMS, complementBits, hexagramByBits, inverseBits, nuclearBits } from "../data/hexagrams";
import { TRIGRAMS } from "../data/trigrams";
import { buildCast, cryptoInt, maiHoa, readingGuide, tossCoins, type LineValue } from "../engine/cast";

const byN = (n: number) => HEXAGRAMS[n - 1];

describe("Dữ liệu quẻ", () => {
  it("đủ 64 quẻ, mỗi tổ hợp sáu hào xuất hiện đúng một lần, slug không trùng", () => {
    expect(HEXAGRAMS).toHaveLength(64);
    expect(new Set(HEXAGRAMS.map((h) => h.bits)).size).toBe(64);
    expect(new Set(HEXAGRAMS.map((h) => h.slug)).size).toBe(64);
    for (const h of HEXAGRAMS) {
      expect(h.lines).toHaveLength(6);
      expect(h.judgment && h.image && h.reading && h.key).toBeTruthy();
    }
    expect(HEXAGRAMS.filter((h) => h.all).map((h) => h.n)).toEqual([1, 2]);
  });

  it("bát quái có số Tiên Thiên 1–8 và đủ tám tổ hợp ba hào", () => {
    expect(TRIGRAMS.map((t) => t.xian).sort()).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(new Set(TRIGRAMS.map((t) => t.bits)).size).toBe(8);
  });

  it("vài quẻ đã biết: Thái, Ký Tế, tên ghép", () => {
    expect(byN(11).bits).toBe(0b000111);
    expect(byN(63).bits).toBe(0b010101);
    expect(byN(1).fullName).toBe("Thuần Càn");
    expect(byN(11).fullName).toBe("Địa Thiên Thái");
    expect(byN(64).fullName).toBe("Hỏa Thủy Vị Tế");
  });

  it("thác quẻ, tổng quẻ, hỗ quẻ", () => {
    expect(hexagramByBits(complementBits(byN(1).bits)).n).toBe(2);
    expect(hexagramByBits(complementBits(byN(29).bits)).n).toBe(30);
    expect(hexagramByBits(inverseBits(byN(3).bits)).n).toBe(4);
    expect(hexagramByBits(inverseBits(byN(11).bits)).n).toBe(12);
    expect(hexagramByBits(nuclearBits(byN(1).bits)).n).toBe(1);
    expect(hexagramByBits(nuclearBits(byN(63).bits)).n).toBe(64);
    expect(hexagramByBits(nuclearBits(byN(3).bits)).n).toBe(23);
  });
});

describe("Gieo quẻ", () => {
  it("ba đồng xu cho xác suất 1/8, 3/8, 3/8, 1/8", () => {
    const count: Record<number, number> = { 6: 0, 7: 0, 8: 0, 9: 0 };
    for (let k = 0; k < 8; k++) {
      const bits = [k & 1, (k >> 1) & 1, (k >> 2) & 1];
      let j = 0;
      count[tossCoins(() => bits[j++]).value]++;
    }
    expect(count).toEqual({ 6: 1, 7: 3, 8: 3, 9: 1 });
  });

  it("cryptoInt nằm trong khoảng và phân bố đều", () => {
    const n = 6, N = 60_000, seen = Array(n).fill(0);
    for (let i = 0; i < N; i++) seen[cryptoInt(n)]++;
    const chi = seen.reduce((s, o) => s + (o - N / n) ** 2 / (N / n), 0);
    expect(chi).toBeLessThan(25);
  });

  it("hào động sinh biến quẻ: Càn động hào Sơ thành Cấu", () => {
    const c = buildCast([9, 7, 7, 7, 7, 7]);
    expect(c.primary.n).toBe(1);
    expect(c.moving).toEqual([0]);
    expect(c.relating!.n).toBe(44);
    expect(buildCast([7, 8, 7, 8, 7, 8]).relating).toBeNull();
  });

  it("Mai Hoa: mùng 1 Tết Giáp Thìn, giờ Ngọ ra Sơn Thủy Mông động hào 2", () => {
    const m = maiHoa({ date: { year: 2024, month: 2, day: 10 }, hour: 12 });
    expect(m.lunar).toMatchObject({ year: 2024, month: 1, day: 1 });
    expect([m.yearBranch, m.hourBranch, m.upperNumber, m.lowerNumber, m.movingLine]).toEqual([5, 7, 7, 6, 2]);
    const c = buildCast(m.values);
    expect(c.primary.n).toBe(4);
    expect(c.moving).toEqual([1]);
  });
});

describe("Quy tắc đọc hào động", () => {
  const cast = (moving: number[], base: LineValue[] = [7, 7, 7, 7, 7, 7]) =>
    buildCast(base.map((v, i) => (moving.includes(i) ? (v === 7 ? 9 : 6) : v)) as LineValue[]);

  it("0–6 hào động", () => {
    expect(readingGuide(cast([])).focus[0]).toMatchObject({ kind: "judgment" });
    expect(readingGuide(cast([2])).focus[0]).toMatchObject({ kind: "line", pos: 2 });
    expect(readingGuide(cast([1, 4])).focus.map((f) => f.kind === "line" && f.pos)).toEqual([4, 1]);
    const three = cast([0, 1, 2]);
    expect(readingGuide(three).focus.map((f) => f.hex.n)).toEqual([1, three.relating!.n]);
    expect(three.relating!.n).toBe(12);
    const four = cast([0, 2, 3, 5]);
    expect(readingGuide(four).focus.map((f) => f.kind === "line" && f.pos)).toEqual([1, 4]);
    expect(readingGuide(four).focus[0].hex.n).toBe(four.relating!.n);
    expect(readingGuide(cast([0, 1, 2, 3, 5])).focus.map((f) => f.kind === "line" && f.pos)).toEqual([4]);
    expect(readingGuide(cast([0, 1, 2, 3, 4, 5])).focus[0]).toMatchObject({ kind: "all" });
    const allMovingOther = readingGuide(cast([0, 1, 2, 3, 4, 5], [7, 8, 7, 8, 7, 8]));
    expect(allMovingOther.focus[0]).toMatchObject({ kind: "judgment", hex: { n: 64 } });
  });
});
