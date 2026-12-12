import { describe, expect, it } from "vitest";
import { branchRelations, computeCompatibility, isKimLau, kuaNumber, kuaStar, lifePathGroup, stemRelation, tamTaiBranches } from "../engine/compute";
import { buildFindings, talkPrompts } from "../interpretation/findings";

describe("cung phi", () => {
  it("khớp bảng tra phổ biến", () => {
    // [năm âm lịch, nam, nữ]
    const cases: [number, number, number][] = [
      [1984, 7, 8], [1985, 6, 9], [1986, 2, 1], [1990, 1, 8], [1991, 9, 6], [1995, 2, 1], [2000, 9, 6], [2004, 2, 1], [1900, 1, 8],
    ];
    for (const [y, m, f] of cases) {
      expect(kuaNumber(y, "nam"), `${y} nam`).toBe(m);
      expect(kuaNumber(y, "nu"), `${y} nữ`).toBe(f);
    }
  });
  // Năm 2100 trở đi công thức chữ số đổi hằng số (8 trừ), chu kỳ chín năm vẫn liền mạch.
  it("công thức chữ số cho ra cùng kết quả mọi năm 1900–2099", () => {
    const reduce = (n: number) => (n === 0 ? 0 : ((n - 1) % 9) + 1);
    for (let y = 1900; y <= 2099; y++) {
      const r = reduce((y % 100 % 10) + Math.floor((y % 100) / 10));
      let m = y < 2000 ? 10 - r : 9 - r;
      let f = y < 2000 ? 5 + r : 6 + r;
      m = reduce(m) || 9;
      f = reduce(f) || 9;
      if (m === 5) m = 2;
      if (f === 5) f = 8;
      expect(kuaNumber(y, "nam"), `${y} nam`).toBe(m);
      expect(kuaNumber(y, "nu"), `${y} nữ`).toBe(f);
    }
  });
  it("bảng Bát trạch đối xứng và mỗi hàng đủ tám quẻ", () => {
    const ks = [1, 2, 3, 4, 6, 7, 8, 9];
    for (const a of ks) {
      expect(kuaStar(a, a)).toBe("phuc-vi");
      expect(new Set(ks.map((b) => kuaStar(a, b))).size).toBe(8);
      for (const b of ks) expect(kuaStar(a, b)).toBe(kuaStar(b, a));
    }
    expect(kuaStar(1, 4)).toBe("sinh-khi");
    expect(kuaStar(6, 2)).toBe("dien-nien");
    expect(kuaStar(1, 2)).toBe("tuyet-menh");
  });
});

describe("can chi", () => {
  it("quan hệ địa chi", () => {
    expect(branchRelations(8, 0)).toEqual(["tam-hop"]); // Thân Tý
    expect(branchRelations(0, 1)).toEqual(["luc-hop"]); // Tý Sửu
    expect(branchRelations(0, 6)).toEqual(["luc-xung"]); // Tý Ngọ
    expect(branchRelations(0, 7)).toEqual(["luc-hai"]); // Tý Mùi
    expect(branchRelations(2, 11)).toEqual(["luc-hop", "tuong-pha"]); // Dần Hợi
    expect(branchRelations(2, 5)).toEqual(["luc-hai", "tam-hinh"]); // Dần Tỵ
    expect(branchRelations(0, 3)).toEqual(["vo-le-hinh"]); // Tý Mão
    expect(branchRelations(4, 4)).toEqual(["dong-chi", "tu-hinh"]); // Thìn Thìn
    expect(branchRelations(0, 2)).toEqual([]); // Tý Dần
  });
  it("quan hệ thiên can", () => {
    expect(stemRelation(0, 5)).toBe("hop");
    expect(stemRelation(0, 6)).toBe("xung");
    expect(stemRelation(3, 3)).toBe("dong-can");
    expect(stemRelation(0, 1)).toBeNull();
  });
  it("tam tai và kim lâu", () => {
    expect(tamTaiBranches(0)).toEqual([2, 3, 4]); // Tý gặp Dần Mão Thìn
    expect(tamTaiBranches(6)).toEqual([8, 9, 10]); // Ngọ gặp Thân Dậu Tuất
    expect(tamTaiBranches(3)).toEqual([5, 6, 7]);
    expect(tamTaiBranches(9)).toEqual([11, 0, 1]);
    expect([19, 21, 24, 26, 29, 30].map(isKimLau)).toEqual([true, true, true, true, false, true]);
  });
  it("nhóm số chủ đạo", () => {
    expect([1, 5, 7, 2, 4, 8, 3, 6, 9, 11, 22, 33].map(lifePathGroup)).toEqual([0, 0, 0, 1, 1, 1, 2, 2, 2, 1, 1, 2]);
  });
});

describe("so hai người", () => {
  const a = { name: "An", gender: "nam" as const, day: 20, month: 5, year: 1990, hour: 10 };
  const b = { name: "Bình", gender: "nu" as const, day: 15, month: 1, year: 1993 };
  const c = computeCompatibility(a, b, 2026);

  it("đổi năm âm lịch trước Tết", () => {
    // 15/01/1993 còn trước Tết Quý Dậu (23/01/1993) nên vẫn là Nhâm Thân.
    expect(c.people[1].lunarYear).toBe(1992);
    expect(c.people[1].yearSB).toEqual({ stem: 8, branch: 8 });
    expect(c.people[0].yearSB).toEqual({ stem: 6, branch: 6 }); // Canh Ngọ
  });
  it("kết quả xác định", () => {
    expect(c.napAm).toBe("generates"); // Lộ Bàng Thổ sinh Kiếm Phong Kim
    expect(c.yearStem).toBeNull(); // Canh và Nhâm không hợp không xung
    expect(c.yearBranch).toEqual([]); // Ngọ và Thân bình hòa
  });
  it("năm cưới có đủ sáu năm", () => {
    expect(c.weddingYears.map((w) => w.year)).toEqual([2026, 2027, 2028, 2029, 2030, 2031]);
    // Kim Lâu chỉ xét người nữ: Nhâm Thân tuổi mụ năm 2026 là 35 → dư 8 → Kim Lâu; người nam không xét.
    expect(c.weddingYears[0].notes).toContainEqual({ person: 1, kind: "kim-lau", age: 35 });
    expect(c.weddingYears.flatMap((w) => w.notes).some((n) => n.kind === "kim-lau" && n.person === 0)).toBe(false);
    // Tuổi Ngọ gặp tam tai các năm Thân, Dậu, Tuất (2028–2030); tuổi Thân gặp Dần, Mão, Thìn (2034–2036, ngoài khoảng).
    const tamTai = c.weddingYears.filter((w) => w.notes.some((n) => n.kind === "tam-tai")).map((w) => [w.year, w.notes.filter((n) => n.kind === "tam-tai").map((n) => n.person)]);
    expect(tamTai).toEqual([[2028, [0]], [2029, [0]], [2030, [0]]]);
    expect(c.weddingYears.flatMap((w) => w.notes).some((n) => n.kind === "xung-tuoi")).toBe(false);
  });
  it("diễn giải không rỗng, mỗi mục có căn cứ", () => {
    const f = buildFindings(c);
    expect(f.length).toBeGreaterThan(5);
    for (const x of f) {
      expect(x.text.length).toBeGreaterThan(20);
      expect(x.basis.length).toBeGreaterThan(5);
    }
    expect(talkPrompts(c, f).length).toBeGreaterThanOrEqual(3);
  });
});
