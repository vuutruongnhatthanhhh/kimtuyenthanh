import { describe, expect, it } from "vitest";
import { DIRECTIONS, buildYears, computeFengShui, hoangOcIndex, isEastGroup, readDegree, starsFor } from "../engine/bat-trach";

describe("La bàn", () => {
  it("đổi số độ ra hướng và 24 sơn", () => {
    const r = (d: number) => [readDegree(d).direction.name, readDegree(d).mountain];
    expect(r(0)).toEqual(["Bắc", "Tý"]);
    expect(r(350)).toEqual(["Bắc", "Nhâm"]);
    expect(r(10)).toEqual(["Bắc", "Quý"]);
    expect(r(45)).toEqual(["Đông Bắc", "Cấn"]);
    expect(r(90)).toEqual(["Đông", "Mão"]);
    expect(r(135)).toEqual(["Đông Nam", "Tốn"]);
    expect(r(180)).toEqual(["Nam", "Ngọ"]);
    expect(r(225)).toEqual(["Tây Nam", "Khôn"]);
    expect(r(270)).toEqual(["Tây", "Dậu"]);
    expect(r(315)).toEqual(["Tây Bắc", "Càn"]);
    expect(r(-90)).toEqual(["Tây", "Dậu"]);
  });

  it("cảnh báo khi sát ranh giới hai cung", () => {
    expect(readDegree(21).nearBoundary).toBe(true);
    expect(readDegree(24).nearBoundary).toBe(true);
    expect(readDegree(30).nearBoundary).toBe(false);
  });
});

describe("Bát Trạch", () => {
  it("mỗi cung có đúng bốn hướng tốt, và hướng tốt cùng nhóm Đông/Tây với người", () => {
    for (const kua of [1, 2, 3, 4, 6, 7, 8, 9]) {
      const good = starsFor(kua).filter((s) => s.star.good);
      expect(good).toHaveLength(4);
      for (const g of good) expect(isEastGroup(g.direction.kua)).toBe(isEastGroup(kua));
      expect(starsFor(kua).find((s) => s.direction.kua === kua)!.star.id).toBe("phuc-vi");
    }
  });

  it("cung Khảm: Sinh Khí Đông Nam, Tuyệt Mệnh Tây Nam", () => {
    const s = Object.fromEntries(starsFor(1).map((x) => [x.direction.id, x.star.id]));
    expect(s).toMatchObject({ "dong-nam": "sinh-khi", dong: "thien-y", nam: "dien-nien", bac: "phuc-vi", "tay-nam": "tuyet-menh" });
  });

  it("dùng năm âm lịch: sinh trước Tết tính theo năm trước", () => {
    expect(computeFengShui({ gender: "nam", date: { year: 1990, month: 5, day: 20 }, fromYear: 2026 }).kuaName).toBe("Khảm");
    const early = computeFengShui({ gender: "nam", date: { year: 1990, month: 1, day: 10 }, fromYear: 2026 });
    expect([early.lunarYear, early.kuaName, early.canChi]).toEqual([1989, "Khôn", "Kỷ Tỵ"]);
    expect(computeFengShui({ gender: "nu", date: { year: 1990, month: 5, day: 20 }, fromYear: 2026 }).kuaName).toBe("Cấn");
  });

  it("đánh giá nhà: nam Khảm, nhà hướng Nam tọa Bắc", () => {
    const r = computeFengShui({ gender: "nam", date: { year: 1990, month: 5, day: 20 }, facing: "nam", fromYear: 2026 });
    expect(r.house!.facingStar.id).toBe("dien-nien");
    expect(r.house!.sitting.name).toBe("Bắc");
    expect(r.house!.groupMatch).toBe(true);
    expect(r.napAm.name).toBe("Lộ Bàng Thổ");
    const d = computeFengShui({ gender: "nam", date: { year: 1990, month: 5, day: 20 }, degree: 228, fromYear: 2026 });
    expect(d.house!.facing.name).toBe("Tây Nam");
    expect(d.house!.facingStar.id).toBe("tuyet-menh");
    expect(d.house!.groupMatch).toBe(false);
  });

  it("có đủ tám hướng, cách nhau 45°", () => {
    expect(DIRECTIONS.map((d) => d.angle)).toEqual([0, 45, 90, 135, 180, 225, 270, 315]);
  });
});

describe("Tuổi làm nhà", () => {
  it("Hoang Ốc theo tuổi mụ", () => {
    expect([9, 10, 11, 20, 30, 37, 60, 70].map(hoangOcIndex)).toEqual([-1, 0, 1, 1, 2, 3, 5, 0]);
  });

  it("Kim Lâu và Tam Tai cho tuổi Canh Ngọ 1990", () => {
    const ys = buildYears(1990, 2026, 4);
    expect(ys.map((y) => y.tuoiMu)).toEqual([37, 38, 39, 40]);
    expect(ys[0]).toMatchObject({ canChi: "Bính Ngọ", kimLau: true, tamTai: false });
    expect(ys.map((y) => y.tamTai)).toEqual([false, false, true, true]);
  });
});
