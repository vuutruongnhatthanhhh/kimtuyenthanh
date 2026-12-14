import { describe, expect, it } from "vitest";
import { PROVINCES } from "../data/plates";
import { analyzePlate, carColorsFor, detectPlatePatterns, formatPlate, parsePlate } from "../engine/plate";

describe("biển số xe", () => {
  it("đọc biển ô tô và xe máy", () => {
    expect(parsePlate("51g-123.45", "o-to")).toEqual({ kind: "o-to", code: "51", series: "G", number: "12345", province: "TP. Hồ Chí Minh" });
    expect(parsePlate("29A 1234", "o-to")?.number).toBe("1234");
    expect(parsePlate("29-B1 686.86", "xe-may")).toMatchObject({ code: "29", series: "B1", number: "68686", province: "Hà Nội" });
    expect(parsePlate("29-B1 686.86", "o-to")).toBeNull();
    expect(parsePlate("51G-12", "o-to")).toBeNull();
    expect(parsePlate("ABC-12345", "o-to")).toBeNull();
  });

  it("định dạng biển", () => {
    expect(formatPlate(parsePlate("51G12345", "o-to")!)).toBe("51G-123.45");
    expect(formatPlate(parsePlate("29A1234", "o-to")!)).toBe("29A-1234");
    expect(formatPlate(parsePlate("29B168686", "xe-may")!)).toBe("29-B1 686.86");
  });

  it("dạng biển đẹp", () => {
    const ids = (n: string) => detectPlatePatterns(n, 2026).map((p) => p.id);
    expect(ids("99999")).toEqual(["ngu-quy"]);
    expect(ids("19999")).toEqual(["tu-quy"]);
    expect(ids("67888")).toEqual(["tam-hoa"]);
    expect(ids("12345")).toEqual(["sanh-tien"]);
    expect(ids("1234")).toEqual(["sanh-tien"]);
    expect(ids("50789")).toEqual(["tien"]);
    expect(ids("68686")).toEqual(["lap"]);
    expect(ids("51188")).toEqual(["kep"]);
    expect(ids("12321")).toEqual(["ganh"]);
    expect(ids("1990")).toEqual(["nam-sinh"]);
    expect(ids("40527")).toEqual([]);
  });

  it("quẻ, nút và hợp mệnh", () => {
    const r = analyzePlate(parsePlate("51G-123.45", "o-to")!, { year: 1990, month: 5, day: 20 }, 2026);
    expect(r.digits).toBe("5112345");
    expect(r.nut).toBe(5);
    expect([r.hexagram.firstSum, r.hexagram.secondSum]).toEqual([7, 14]);
    expect(r.hexagram.main.n).toBe(4);
    expect(r.hexagram.changed.n).toBe(18);
    expect(r.menh?.napAm.name).toBe("Lộ Bàng Thổ");
    expect(r.colors?.map((c) => c.element)).toEqual(["tho", "hoa", "moc"]);
  });

  it("màu xe theo mệnh và bảng mã tỉnh", () => {
    expect(carColorsFor("kim").map((c) => c.element)).toEqual(["kim", "tho", "hoa"]);
    expect(new Set(PROVINCES.map(([, n]) => n)).size).toBe(63);
    expect(new Set(PROVINCES.map(([c]) => c)).size).toBe(PROVINCES.length);
  });
});
