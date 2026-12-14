import { describe, expect, it } from "vitest";
import { NAME_WORDS } from "../data/names";
import { analyzeName, initialOf, preferredElements, splitName, suggestNames, toneMixOf, toneOf } from "../engine/name";

describe("đặt tên", () => {
  it("thanh điệu và âm đầu", () => {
    expect(["Nguyễn", "Minh", "Ánh", "Hải", "Hoàng", "Lộc", "Trần"].map(toneOf)).toEqual(["nga", "ngang", "sac", "hoi", "huyen", "nang", "huyen"]);
    expect(["Nghĩa", "Giang", "An", "Quân", "Đức", "Thảo"].map(initialOf)).toEqual(["ngh", "gi", "", "qu", "đ", "th"]);
    expect(toneMixOf(["T", "B", "T"])).toBe("xen-ke");
    expect(toneMixOf(["B", "B", "B"])).toBe("toan-bang");
    expect(toneMixOf(["T", "B", "B"])).toBe("co-ca-hai");
  });

  it("tách họ tên", () => {
    expect(splitName("  nguyễn  văn an ")).toEqual(["Nguyễn", "Văn", "An"]);
    expect(splitName("An")).toBeNull();
    expect(splitName("Nguyễn An1")).toBeNull();
  });

  it("phân tích tên", () => {
    const a = analyzeName(["Nguyễn", "Minh", "Anh"], { year: 1990, month: 5, day: 20 });
    expect(a.tonePattern).toEqual(["T", "B", "B"]);
    expect(a.toneMix).toBe("co-ca-hai");
    expect(a.initials).toBe("NMA");
    expect(a.ascii).toBe("Nguyen Minh Anh");
    expect(a.numbers?.expression.value).toBe(9);
    expect(a.menh?.napAm.name).toBe("Lộ Bàng Thổ");
    expect(a.words[1].fit).toBe("hop");
    expect(a.words[2].fit).toBeNull();
    expect(a.words[0].entries).toEqual([]);
    expect(analyzeName(["Nguyễn", "Ngọc", "Ngân"]).sameInitial).toBe(true);
  });

  it("gợi ý tên: đúng giới, đúng ý nghĩa, đa dạng và ổn định", () => {
    const input = { surname: "nguyễn", gender: "nu" as const, tags: ["xinh-dep" as const], elements: preferredElements("tho") };
    const s = suggestNames(input);
    expect(s.length).toBeGreaterThan(20);
    expect(s.every((x) => x.given.gender !== "nam" && x.given.role !== "dem")).toBe(true);
    expect(s.every((x) => x.given.tags.includes("xinh-dep") || ("tags" in x.middle && x.middle.tags.includes("xinh-dep")))).toBe(true);
    const counts = new Map<string, number>();
    for (const x of s) counts.set(x.given.word + x.given.han, (counts.get(x.given.word + x.given.han) ?? 0) + 1);
    expect(Math.max(...counts.values())).toBeLessThanOrEqual(2);
    expect(s[0].full.startsWith("Nguyễn ")).toBe(true);
    expect(suggestNames(input).map((x) => x.full)).toEqual(s.map((x) => x.full));
    expect(suggestNames({ ...input, middle: "thị" }).every((x) => x.middle.word === "Thị")).toBe(true);
  });

  it("từ điển không trùng chữ Hán cho cùng một âm", () => {
    const keys = NAME_WORDS.map((w) => `${w.word}|${w.han}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
