import { describe, expect, it } from "vitest";
import { analyzeSim, detectPatterns, findCombos, matchMenh, normalizePhone, nut, simHexagram, yinYang } from "../engine/sim";

describe("sim số", () => {
  it("chuẩn hóa số điện thoại", () => {
    expect(normalizePhone("+84 912 345 678")).toBe("0912345678");
    expect(normalizePhone("84912345678")).toBe("0912345678");
    expect(normalizePhone("0912.345.678")).toBe("0912345678");
    expect(normalizePhone("0123456789")).toBeNull();
    expect(normalizePhone("091234567")).toBeNull();
    expect(normalizePhone("09123456789")).toBeNull();
  });

  it("nút và âm dương", () => {
    expect(nut("0912345678")).toBe(5);
    expect(nut("0900000001")).toBe(10);
    expect(yinYang("0912345678")).toEqual({ duong: 5, am: 5 });
  });

  it("lập quẻ từ dãy số", () => {
    const h = simHexagram("0912345678");
    expect([h.firstSum, h.secondSum]).toEqual([15, 30]);
    expect(h.upper.name).toBe("Cấn");
    expect(h.lower.name).toBe("Khảm");
    expect(h.movingLine).toBe(3);
    expect(h.main.n).toBe(4);
    expect(h.changed.n).toBe(18);
  });

  it("nhận dạng đuôi số", () => {
    const ids = (n: string) => detectPatterns(n, 2026).map((p) => p.id);
    expect(ids("0912345678")).toEqual(["tien"]);
    expect(ids("0988886666")).toEqual(["tu-quy"]);
    expect(ids("0988888888")).toEqual(["luc-quy"]);
    expect(ids("0977686686")).toEqual(["taxi"]);
    expect(ids("0977126868")).toEqual(["lap"]);
    expect(ids("0977126688")).toEqual(["kep"]);
    expect(ids("0977126886")).toEqual(["ganh"]);
    expect(ids("0977121990")).toEqual(["nam-sinh"]);
    expect(ids("0977200590")).toEqual(["ngay-sinh"]);
  });

  it("tìm cặp số, cụm dài được ưu tiên", () => {
    expect(findCombos("0912345678").map((c) => c.code)).toEqual(["78", "56"]);
    expect(findCombos("0912344078").map((c) => c.code)).toEqual(["4078"]);
    expect(findCombos("0912346868").map((c) => c.code)).toEqual(["68"]);
  });

  it("so với mệnh nạp âm", () => {
    const m = matchMenh("0912345678", { year: 1990, month: 5, day: 20 });
    expect(m.canChi).toBe("Canh Ngọ");
    expect(m.napAm.element).toBe("tho");
    expect(m.counts).toEqual({ same: 2, support: 2, drain: 2, control: 2, controlled: 2 });
    expect(m.balance).toBe("hop");
    expect(m.lastDigit).toEqual({ d: 8, relation: "control" });
  });

  it("tổng hợp", () => {
    const r = analyzeSim("0912345678", null, 2026);
    expect(r.carrier).toBe("Vinaphone");
    expect(r.dominant).toHaveLength(5);
    expect(r.menh).toBeNull();
    expect(analyzeSim("0868123456").carrier).toBe("Viettel");
    expect(analyzeSim("0558123456").carrier).toBe("Reddi");
  });
});
