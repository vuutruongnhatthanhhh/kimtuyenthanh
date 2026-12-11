import { describe, expect, it } from "vitest";
import type { BirthInput } from "../domain/chart";
import { computeChart } from "../engine/compute-chart";
import { interpretChart } from "../interpretation/interpret";
import { CATALOG } from "../knowledge/catalog";
import { PAIRS } from "../knowledge/others";
import { RULES, SOURCES, ruleById } from "../rules/registry";
import { birthInputSchema } from "../schemas/birth-input";
import { buildReading } from "../services/reading";

const base: BirthInput = {
  calendar: "solar", year: 1990, month: 5, day: 20, isLeapMonth: false, hourMode: "clock", hour: 9, minute: 30, gender: "nam",
  timezone: "Asia/Ho_Chi_Minh", timeReference: "local", ziRule: "next-day", leapRule: "same-month",
};
const samples = Array.from({ length: 300 }, (_, i) =>
  computeChart({ ...base, year: 1940 + (i % 70), month: 1 + (i % 12), day: 1 + ((i * 7) % 28), hour: (i * 5) % 24, gender: i % 2 ? "nam" : "nu" }),
);

describe("interpretation engine", () => {
  it("đủ 10 phần và tất định", () => {
    const r = interpretChart(samples[0], "preview");
    expect(r.sections).toHaveLength(10);
    expect(interpretChart(samples[0], "preview")).toEqual(r);
  });

  it("mọi nhận định đều truy được cơ sở và chỉ nhắc sao có thật trong các cung liên quan", () => {
    for (const c of samples) {
      const present = new Map(c.palaces.map((p) => [p.id, [...p.mainStars, ...p.minorStars, ...p.transforms.map((t) => t.id)] as string[]]));
      for (const f of interpretChart(c, "preview").sections.flatMap((s) => s.findings)) {
        expect(f.text.length, f.id).toBeGreaterThan(20);
        expect(f.text, f.id).not.toMatch(/undefined|null|\(\)/);
        expect(f.basis.palaces.length, f.id).toBeGreaterThan(0);
        for (const r of f.basis.rules) expect(ruleById(r), r).toBeDefined();
        for (const e of f.basis.entries) expect(CATALOG.has(e), e).toBe(true);
        const pool = f.basis.palaces.flatMap((p) => present.get(p)!);
        for (const s of f.basis.stars) expect(pool, `${f.id} ${s}`).toContain(s);
      }
    }
  });

  it("chế độ strict không để lọt nội dung chưa thẩm định", () => {
    const r = interpretChart(samples[1], "strict");
    expect(r.sections.flatMap((s) => s.findings).every((f) => f.reviewStatus === "verified")).toBe(true);
    expect(r.sections.some((s) => s.hidden > 0)).toBe(true);
    const full = buildReading(base, "strict");
    if (full.kind !== "chart") throw new Error("thiếu lá số");
    expect(Object.values(full.stars).every((s) => s.text === null || s.status === "verified")).toBe(true);
    for (const [id, p] of Object.entries(full.palaces)) {
      expect(p.findings.every((f) => f.reviewStatus === "verified"), id).toBe(true);
      if (CATALOG.get(`palace.${id}`)?.reviewStatus !== "verified") expect(p.meaning, id).toBeNull();
    }
  });

  it("hai người khác nhau nhận nội dung khác nhau", () => {
    const texts = samples.slice(0, 60).map((c) => JSON.stringify(interpretChart(c, "preview").sections.map((s) => s.findings.map((f) => f.text))));
    expect(new Set(texts).size).toBe(60);
  });

  it("có nội dung cho mọi cặp chính tinh đồng cung có thể xảy ra", () => {
    const seen = new Set(samples.flatMap((c) => c.palaces.filter((p) => p.mainStars.length === 2).map((p) => p.mainStars.join("+"))));
    expect([...seen].filter((k) => !PAIRS[k])).toEqual([]);
    expect(seen.size).toBe(24);
  });

  it("không có câu chữ khẳng định hay gây sợ hãi", () => {
    const banned = /chắc chắn sẽ|chết|yểu|tử vong|ung thư|ngoại tình|ly dị|phá sản|giải hạn|đổi vận|100%/i;
    for (const e of CATALOG.values()) expect(e.interpretation, e.id).not.toMatch(banned);
  });

  it("mọi quy tắc trỏ tới nguồn đã khai báo", () => {
    for (const r of RULES) for (const s of r.sources) expect(SOURCES[s], s).toBeDefined();
  });
});

describe("kiểm tra dữ liệu đầu vào", () => {
  const ok = (o: object) => birthInputSchema.safeParse({ ...base, ...o }).success;
  it("hợp lệ", () => expect(ok({})).toBe(true));
  it.each([
    { day: 31, month: 4 }, { year: 1800 }, { month: 13 }, { hour: 24 }, { hour: undefined }, { timezone: "Sao/Hoa" }, { gender: "x" },
    { name: "a".repeat(61) }, { calendar: "lunar", year: 1991, isLeapMonth: true },
  ])("từ chối %j", (o) => expect(ok(o)).toBe(false));
  it("cho phép thiếu giờ khi chọn không biết giờ", () => expect(ok({ hourMode: "unknown", hour: undefined })).toBe(true));
});
