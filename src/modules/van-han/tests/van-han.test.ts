import { describe, expect, it } from "vitest";
import { computeBazi } from "@/modules/bat-tu/engine/compute";
import { GOD_YEAR } from "../knowledge/gods";
import { CON_GIAP_2027 } from "../knowledge/year-2027";
import { RELATION_TEXT } from "../knowledge/relations";
import { AREA_IDS, FEATURED_YEAR } from "../config";
import { branchRelations, computeFortune, monthStart, taiTueOf } from "../engine/fortune";
import type { BirthInput } from "@/modules/tu-vi/domain/chart";

const base: BirthInput = {
  calendar: "solar", year: 1990, month: 5, day: 20, isLeapMonth: false, hourMode: "clock", hour: 9, minute: 30, gender: "nam",
  timezone: "Asia/Ho_Chi_Minh", timeReference: "local", ziRule: "next-day", leapRule: "same-month",
};
const chartOf = (o: Partial<BirthInput> = {}) => computeBazi({ ...base, ...o });

describe("năm 2027", () => {
  it("là Đinh Mùi, nạp âm Thiên Hà Thủy", () => {
    const f = computeFortune(chartOf(), 2027);
    expect(f.name).toBe("Đinh Mùi");
    expect(f.napAm).toBe("Thiên Hà Thủy");
  });

  it("quan hệ của chi Mùi với mười hai tuổi khớp cách hiểu phổ biến", () => {
    const rel = (b: number) => branchRelations(7, b);
    expect(rel(1)).toEqual(expect.arrayContaining(["xung", "hinh"]));
    expect(rel(6)).toEqual(["luc-hop"]);
    expect(rel(3)).toEqual(["tam-hop"]);
    expect(rel(11)).toEqual(["tam-hop"]);
    expect(rel(10)).toEqual(expect.arrayContaining(["hinh", "pha"]));
    expect(rel(0)).toEqual(["hai"]);
    for (const b of [2, 4, 5, 8, 9]) expect(rel(b)).toEqual([]);
  });

  it("Thái Tuế: Mùi trị, Sửu xung, Tuất hình, Tý hại, Ngọ không phạm", () => {
    expect(taiTueOf(7, 7)).toBe("tri");
    expect(taiTueOf(7, 1)).toBe("xung");
    expect(taiTueOf(7, 10)).toBe("hinh");
    expect(taiTueOf(7, 0)).toBe("hai");
    expect(taiTueOf(7, 6)).toBeNull();
  });

  it("thập thần của can Đinh với mười Nhật chủ", () => {
    // Giáp Thương Quan, Ất Thực Thần, Bính Kiếp Tài, Đinh Tỷ Kiên, Mậu Chính Ấn, Kỷ Thiên Ấn, Canh Chính Quan, Tân Thất Sát, Nhâm Chính Tài, Quý Thiên Tài.
    const expected = ["thuong-quan", "thuc-than", "kiep-tai", "ty-kien", "chinh-an", "thien-an", "chinh-quan", "that-sat", "chinh-tai", "thien-tai"];
    // Mỗi ngày có can ngày riêng; chọn ngày bằng cách duyệt.
    const seen = new Map<number, string>();
    for (let d = 1; d <= 20 && seen.size < 10; d++) {
      const c = chartOf({ day: d });
      if (!seen.has(c.dayMaster)) seen.set(c.dayMaster, computeFortune(c, 2027).stemGod);
    }
    expect(seen.size).toBe(10);
    for (let dm = 0; dm < 10; dm++) expect(seen.get(dm)).toBe(expected[dm]);
  });

  it("ngày bắt đầu tháng: Lập Xuân 2027 rơi vào 4/2", () => {
    expect(monthStart(2027, 1)).toEqual({ day: 4, month: 2, year: 2027 });
    const jan = monthStart(2027, 12);
    expect(jan.month).toBe(1);
    expect(jan.year).toBe(2028);
  });
});

describe("kết quả vận hạn", () => {
  const f = computeFortune(chartOf(), FEATURED_YEAR);
  it("đủ bốn lĩnh vực, mười hai tháng, điểm trong 1–5", () => {
    expect(f.areas.map((a) => a.id)).toEqual(AREA_IDS);
    expect(f.months).toHaveLength(12);
    for (const x of [...f.areas, ...f.months]) {
      expect(x.score).toBeGreaterThanOrEqual(1);
      expect(x.score).toBeLessThanOrEqual(5);
    }
    expect(f.overall).toBeGreaterThanOrEqual(1);
    expect(f.overall).toBeLessThanOrEqual(5);
    expect(f.personalYear).toBeGreaterThanOrEqual(1);
    expect(f.personalYear).toBeLessThanOrEqual(9);
  });
  it("tháng đầu là tháng Dần: Đinh năm cho Nhâm Dần", () => {
    expect(f.months[0].name).toBe("Nhâm Dần");
    expect(f.months[11].name).toBe("Quý Sửu");
  });
  it("không biết giờ sinh vẫn tính được", () => {
    const r = computeFortune(chartOf({ hourMode: "unknown", hour: undefined, minute: undefined }), 2027);
    expect(r.areas).toHaveLength(4);
    expect(r.relations.every((x) => x.pillar !== "hour")).toBe(true);
  });
  it("nhiều ngày sinh khác nhau đều chạy được và có đủ lời văn", () => {
    for (let y = 1950; y <= 2010; y += 7) {
      for (const g of ["nam", "nu"] as const) {
        const r = computeFortune(chartOf({ year: y, month: 1 + (y % 12), day: 1 + (y % 28), gender: g }), 2027);
        expect(r.tagline.length).toBeGreaterThan(20);
        for (const a of r.areas) expect(a.text.length).toBeGreaterThan(40);
        for (const rel of r.relations) expect(rel.text).toBe(RELATION_TEXT[rel.pillar][rel.kind]);
      }
    }
  });
});

describe("kho nội dung", () => {
  it("đủ mười thập thần, mỗi thập thần đủ bốn lĩnh vực và điểm nền hợp lệ", () => {
    expect(Object.keys(GOD_YEAR)).toHaveLength(10);
    for (const g of Object.values(GOD_YEAR)) {
      for (const id of AREA_IDS) {
        expect(g.areas[id].text.length).toBeGreaterThan(40);
        expect(g.areas[id].advice.length).toBeGreaterThan(10);
        expect([1, 2, 3, 4, 5]).toContain(g.areas[id].base);
      }
      expect(g.dos.length).toBeGreaterThanOrEqual(3);
      expect(g.donts.length).toBeGreaterThanOrEqual(2);
    }
  });
  it("đủ mười hai tuổi", () => {
    expect(Object.keys(CON_GIAP_2027)).toHaveLength(12);
  });
});
