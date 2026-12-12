import { describe, expect, it } from "vitest";
import { DECK, cardBySlug } from "../data/deck";
import { SPREADS, cryptoInt, drawAt, shuffle } from "../engine/draw";

describe("bộ bài", () => {
  it("đủ 78 lá, slug không trùng, đủ nội dung", () => {
    expect(DECK).toHaveLength(78);
    expect(new Set(DECK.map((c) => c.slug)).size).toBe(78);
    expect(DECK.filter((c) => c.arcana === "major")).toHaveLength(22);
    for (const c of DECK) {
      expect(c.id).toBe(DECK.indexOf(c));
      for (const t of [c.up, c.rev, c.upright, c.reversed, c.love, c.work]) expect(t.length).toBeGreaterThan(10);
    }
    expect(cardBySlug("at-coc")?.name).toBe("Át Cốc");
    expect(cardBySlug("vua-tien")?.en).toBe("King of Pentacles");
    expect(DECK[21].en).toBe("The World");
  });
});

describe("xáo bài", () => {
  it("là một hoán vị", () => {
    const p = shuffle(78);
    expect([...p].sort((a, b) => a - b)).toEqual(Array.from({ length: 78 }, (_, i) => i));
  });
  it("crypto cho phân phối đều (kiểm định khi bình phương)", () => {
    const n = 6, N = 60000, count = Array(n).fill(0);
    for (let i = 0; i < N; i++) count[cryptoInt(n)]++;
    const chi = count.reduce((s, c) => s + (c - N / n) ** 2 / (N / n), 0);
    expect(chi).toBeLessThan(20.5); // p ≈ 0.001 với 5 bậc tự do
  });
  it("mỗi lá có thể nằm ở vị trí đầu với xác suất như nhau", () => {
    const first = Array(10).fill(0);
    for (let i = 0; i < 20000; i++) first[shuffle(10)[0]]++;
    for (const c of first) expect(Math.abs(c - 2000)).toBeLessThan(250);
  });
  it("rút theo vị trí chọn, tắt lá ngược thì không có lá ngược", () => {
    const order = shuffle(78);
    const d = drawAt(order, [5, 40, 77], false);
    expect(d.map((x) => x.card)).toEqual([order[5], order[40], order[77]]);
    expect(d.every((x) => !x.reversed)).toBe(true);
    const fixed = drawAt([0, 1, 2], [0, 1, 2], true, () => 1);
    expect(fixed.every((x) => x.reversed)).toBe(true);
  });
  it("các trải bài có số vị trí đúng", () => {
    expect(SPREADS.map((s) => s.positions.length)).toEqual([1, 3, 3, 5, 10]);
  });
});
