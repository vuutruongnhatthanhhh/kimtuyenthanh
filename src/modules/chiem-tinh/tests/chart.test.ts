import { describe, expect, it } from "vitest";
import { computeNatal, dignity } from "../engine/chart";

describe("bản đồ sao", () => {
  const c = computeNatal({ name: "An", day: 20, month: 5, year: 1990, hour: 9, minute: 30, placeId: "ha-noi" });

  it("Mặt Trời 20/05/1990 ở cuối Kim Ngưu, quy đổi đúng UTC", () => {
    expect(c.utc).toBe("1990-05-20 02:30");
    expect(c.bodies[0].sign).toBe(1);
    expect(c.bodies[0].deg).toBeGreaterThan(28);
  });
  it("nhà trọn cung bắt đầu từ cung mọc, mọi hành tinh đều có nhà", () => {
    expect(c.angles).not.toBeNull();
    for (const b of c.bodies) expect(b.house).toBe(((b.sign - c.angles!.ascSign + 12) % 12) + 1);
    // 9:30 sáng ở Hà Nội tháng 5: Mặt Trời đã lên cao phía đông, nằm ở nhà 10–12.
    expect([10, 11, 12]).toContain(c.bodies[0].house);
  });
  it("góc chiếu nằm trong biên độ và không trùng lặp", () => {
    const keys = c.aspects.map((a) => `${a.a}-${a.b}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const a of c.aspects) expect(a.orb).toBeLessThanOrEqual(10);
    expect(c.aspects.map((a) => a.orb)).toEqual([...c.aspects.map((a) => a.orb)].sort((x, y) => x - y));
  });
  it("đếm nguyên tố đủ mười hành tinh", () => {
    expect(Object.values(c.elements).flat()).toHaveLength(10);
    expect(Object.values(c.modalities).flat()).toHaveLength(10);
  });
  it("không có giờ sinh: không có cung mọc, có cảnh báo", () => {
    const n = computeNatal({ day: 20, month: 5, year: 1990, placeId: "ha-noi" });
    expect(n.angles).toBeNull();
    expect(n.bodies.every((b) => b.house === null)).toBe(true);
    expect(n.warnings.length).toBeGreaterThan(0);
  });
  it("Mặt Trăng đổi cung trong ngày thì báo chưa chắc", () => {
    // Quét một tháng: phải có vài ngày Mặt Trăng đổi cung.
    const days = Array.from({ length: 30 }, (_, i) => computeNatal({ day: i + 1, month: 6, year: 2000 }).moonUncertain).filter(Boolean);
    expect(days.length).toBeGreaterThanOrEqual(10);
  });
  it("múi giờ lịch sử miền Nam được cảnh báo", () => {
    const n = computeNatal({ day: 1, month: 6, year: 1970, hour: 8, minute: 0, placeId: "tp-hcm" });
    expect(n.utc).toBe("1970-06-01 00:00");
    expect(n.warnings.join(" ")).toMatch(/UTC\+8/);
  });
  it("nơi sinh nước ngoài dùng múi giờ địa phương", () => {
    const n = computeNatal({ day: 1, month: 7, year: 2000, hour: 12, minute: 0, placeId: "london" });
    expect(n.utc).toBe("2000-07-01 11:00");
  });
  it("vị trí đắc thất", () => {
    expect(dignity("sun", 4)).toBe("domicile");
    expect(dignity("sun", 0)).toBe("exaltation");
    expect(dignity("sun", 10)).toBe("detriment");
    expect(dignity("sun", 6)).toBe("fall");
    expect(dignity("uranus", 0)).toBeNull();
  });
});
