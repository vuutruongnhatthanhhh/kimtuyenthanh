import { astro } from "iztro";
import { describe, expect, it } from "vitest";
import { BRANCHES, STEMS } from "@/modules/lich/can-chi";
import { lunarToSolar } from "@/modules/lich/lunar";
import type { BirthInput } from "../domain/chart";
import { PALACE_IDS } from "../domain/palaces";
import { MAIN_STARS, starName } from "../domain/stars";
import { computeChart } from "../engine/compute-chart";
import { minorStars, tuViPosition, trietPositions, tuanPositions } from "../engine/placement";

export const base: BirthInput = {
  calendar: "solar", year: 1990, month: 5, day: 20, isLeapMonth: false, hourMode: "clock", hour: 9, minute: 30, gender: "nam",
  timezone: "Asia/Ho_Chi_Minh", timeReference: "local", ziRule: "next-day", leapRule: "same-month",
};

const Z = "子丑寅卯辰巳午未申酉戌亥", G = "甲乙丙丁戊己庚辛壬癸";
const ZH: Record<string, string> = {
  紫微: "tu-vi", 天机: "thien-co", 太阳: "thai-duong", 武曲: "vu-khuc", 天同: "thien-dong", 廉贞: "liem-trinh", 天府: "thien-phu", 太阴: "thai-am",
  贪狼: "tham-lang", 巨门: "cu-mon", 天相: "thien-tuong", 天梁: "thien-luong", 七杀: "that-sat", 破军: "pha-quan", 左辅: "ta-phu", 右弼: "huu-bat",
  文昌: "van-xuong", 文曲: "van-khuc", 天魁: "thien-khoi", 天钺: "thien-viet", 禄存: "loc-ton", 天马: "thien-ma", 擎羊: "kinh-duong", 陀罗: "da-la",
  地空: "dia-khong", 地劫: "dia-kiep", 红鸾: "hong-loan", 天喜: "thien-hy", 咸池: "dao-hoa", 天刑: "thien-hinh", 天姚: "thien-rieu", 孤辰: "co-than",
  寡宿: "qua-tu", 龙池: "long-tri", 凤阁: "phuong-cac", 天哭: "thien-khoc", 天虚: "thien-hu", 华盖: "hoa-cai", 三台: "tam-thai", 八座: "bat-toa",
  台辅: "thai-phu", 封诰: "phong-cao", 天才: "thien-tai", 天寿: "thien-tho",
};
const PAL: Record<string, string> = { 命宫: "menh", 父母: "phu-mau", 福德: "phuc-duc", 田宅: "dien-trach", 官禄: "quan-loc", 仆役: "no-boc", 迁移: "thien-di", 疾厄: "tat-ach", 财帛: "tai-bach", 子女: "tu-tuc", 夫妻: "phu-the", 兄弟: "huynh-de" };
const CUC: Record<string, number> = { 水: 2, 木: 3, 金: 4, 土: 5, 火: 6 };
const MUT: Record<string, string> = { 禄: "hoa-loc", 权: "hoa-quyen", 科: "hoa-khoa", 忌: "hoa-ky" };

describe("golden test: đối chiếu với iztro (mã nguồn độc lập) ở các quy tắc chung giữa các phái", () => {
  it("600 lá số khớp cung, can cung, cục, 14 chính tinh, phụ tinh chung, tứ hóa, đại vận", () => {
    let seen = 0;
    for (let i = 0; i < 600; i++) {
      const y = 1930 + ((i * 37) % 95), m = 1 + ((i * 5) % 12), day = 1 + ((i * 11) % 29), hour = 1 + ((i * 7) % 11), male = i % 2 === 0;
      const ref = astro.byLunar(`${y}-${m}-${day}`, hour, male ? "男" : "女", false, false, "zh-CN");
      const c = computeChart({ ...base, calendar: "lunar", year: y, month: m, day, hour: hour * 2, gender: male ? "nam" : "nu" });
      const tag = `${y}-${m}-${day} chi ${hour} ${male}`;
      expect(c.cuc.number, tag).toBe(CUC[ref.fiveElementsClass[0]]);
      const positions: Record<string, number> = {};
      c.palaces.forEach((p) => [...p.mainStars, ...p.minorStars].forEach((s) => (positions[s] = p.branch)));
      for (const rp of ref.palaces) {
        const b = Z.indexOf(rp.earthlyBranch);
        const mine = c.palaces.find((p) => p.branch === b)!;
        expect(mine.id, tag).toBe(PAL[rp.name as string]);
        expect(mine.stem, tag).toBe(G.indexOf(rp.heavenlyStem));
        expect(mine.isBody, tag).toBe(rp.isBodyPalace);
        expect(mine.decade, tag).toEqual(rp.decadal.range);
        for (const s of [...rp.majorStars, ...rp.minorStars, ...rp.adjectiveStars]) {
          const id = ZH[s.name as string];
          if (!id) continue;
          const stem = c.pillars.year.stem;
          // Dị bản giữa các phái, được kiểm tra riêng.
          if (stem === 6 && (id === "thien-khoi" || id === "thien-viet")) continue;
          expect(positions[id], `${tag} ${id}`).toBe(b);
          seen++;
          if (s.mutagen && stem !== 4 && stem !== 6 && stem !== 8)
            expect(mine.transforms, `${tag} ${s.mutagen}`).toContainEqual({ id: MUT[s.mutagen as string], star: id });
        }
      }
    }
    expect(seen).toBeGreaterThan(600 * 35);
  });
});

describe("quy tắc riêng của lệ Việt Nam (bảng tra chép tay từ nguồn)", () => {
  const args = { yearStem: 0, yearBranch: 0, month: 1, day: 1, forward: true, menh: 0, than: 0 };
  const at = (o: object) => minorStars({ ...args, hour: 0, ...o });
  it("Hỏa, Linh khởi theo bài ca và đi ngược chiều nhau", () => {
    const start = (b: number) => [BRANCHES[at({ yearBranch: b })["hoa-tinh"]], BRANCHES[at({ yearBranch: b })["linh-tinh"]]];
    expect(start(8)).toEqual(["Dần", "Tuất"]);
    expect(start(6)).toEqual(["Sửu", "Mão"]);
    expect(start(9)).toEqual(["Mão", "Tuất"]);
    expect(start(7)).toEqual(["Dậu", "Tuất"]);
    expect(at({ yearBranch: 0, hour: 2 })).toMatchObject({ "hoa-tinh": 4, "linh-tinh": 8 });
    expect(at({ yearBranch: 0, hour: 2, forward: false })).toMatchObject({ "hoa-tinh": 0, "linh-tinh": 0 });
  });
  it("Khôi Việt tuổi Canh, Tân tại Ngọ, Dần", () => expect(at({ yearStem: 6 })).toMatchObject({ "thien-khoi": 6, "thien-viet": 2 }));
  it("Triệt theo can năm", () => {
    expect(trietPositions(0).map((b) => BRANCHES[b])).toEqual(["Thân", "Dậu"]);
    expect(trietPositions(9).map((b) => BRANCHES[b])).toEqual(["Tý", "Sửu"]);
  });
  it.each([[0, 0, "Tuất,Hợi"], [0, 2, "Tý,Sửu"], [0, 4, "Dần,Mão"], [0, 6, "Thìn,Tỵ"], [0, 8, "Ngọ,Mùi"], [0, 10, "Thân,Dậu"], [6, 6, "Tuất,Hợi"]])("Tuần %i/%i", (s, b, r) =>
    expect(tuanPositions(s, b).map((x) => BRANCHES[x]).join()).toBe(r));
  it.each([[2, 1, "Sửu"], [2, 30, "Thìn"], [3, 1, "Thìn"], [4, 1, "Hợi"], [5, 1, "Ngọ"], [6, 1, "Dậu"], [6, 6, "Dần"]])("Tử Vi: cục %i, ngày %i tại %s", (cuc, day, b) =>
    expect(BRANCHES[tuViPosition(cuc, day)]).toBe(b));
});

describe("cấu trúc lá số", () => {
  const c = computeChart(base);
  it("đủ 12 cung theo chiều thuận, đủ 14 chính tinh, đúng 4 hóa, 1 cung Thân", () => {
    expect(c.palaces.map((p) => p.id)).toEqual([...PALACE_IDS]);
    expect(c.palaces.flatMap((p) => p.mainStars).sort()).toEqual([...MAIN_STARS].sort());
    expect(c.palaces.flatMap((p) => p.transforms)).toHaveLength(4);
    expect(c.palaces.filter((p) => p.isBody)).toHaveLength(1);
    expect(c.palaces.filter((p) => p.tuan)).toHaveLength(2);
    expect(c.palaces.filter((p) => p.triet)).toHaveLength(2);
  });
  it("mọi sao đều có tên", () => c.palaces.forEach((p) => [...p.minorStars, ...Object.values(p.rings)].forEach((s) => expect(starName(s)).not.toBe(s))));
  it("tam phương tứ chính của Mệnh là Quan, Tài, Di", () => {
    expect(c.palaces[0].relations.tamHop.sort()).toEqual(["quan-loc", "tai-bach"]);
    expect(c.palaces[0].relations.xungChieu).toBe("thien-di");
  });
  it("tất định", () => expect(computeChart(base)).toEqual(c));
  it("can chi giờ: ngày Ất khởi giờ Tý là Bính, nên giờ Tỵ là Tân", () => {
    expect(STEMS[c.pillars.day.stem]).toBe("Ất");
    expect(STEMS[c.pillars.hour!.stem]).toBe("Tân");
  });
});

describe("ranh giới", () => {
  it("giờ Tý 23:00 đổi ngày theo quy ước đã chọn", () => {
    const next = computeChart({ ...base, hour: 23, minute: 0 });
    const same = computeChart({ ...base, hour: 23, minute: 0, ziRule: "same-day" });
    expect(next.effectiveSolar.day).toBe(21);
    expect(same.effectiveSolar.day).toBe(20);
    expect(next.hourBranch).toBe(0);
    expect(next.warnings.join()).toContain("23:00");
  });
  it("23:30 đêm giao thừa sang năm âm lịch mới", () => {
    expect(computeChart({ ...base, year: 2024, month: 2, day: 9, hour: 23, minute: 30 }).lunar).toMatchObject({ year: 2024, month: 1, day: 1 });
    expect(computeChart({ ...base, year: 2024, month: 2, day: 9, hour: 22, minute: 59 }).lunar.year).toBe(2023);
  });
  it("tháng nhuận theo hai quy ước", () => {
    const i: BirthInput = { ...base, calendar: "lunar", year: 2025, month: 6, day: 20, isLeapMonth: true };
    expect(computeChart(i).calcMonth).toBe(6);
    expect(computeChart({ ...i, leapRule: "split-15" }).calcMonth).toBe(7);
    expect(lunarToSolar({ year: 2025, month: 6, day: 20, isLeapMonth: true })).toEqual({ year: 2025, month: 8, day: 13 });
  });
  it("thiếu giờ sinh thì không lập lá số", () => expect(() => computeChart({ ...base, hourMode: "unknown", hour: undefined })).toThrow());
  it("cảnh báo múi giờ lịch sử Sài Gòn", () => expect(computeChart({ ...base, year: 1965, hour: 9, minute: 20 }).warnings.join()).toContain("UTC+8"));
});
