import { Solar } from "lunar-typescript";
import { describe, expect, it } from "vitest";
import { BRANCHES, STEMS, mod } from "@/modules/lich/can-chi";
import type { BirthInput } from "@/modules/tu-vi/domain/chart";
import { PILLAR_KEYS, type Pillar } from "../domain/types";
import { annualPillar, computeBazi, solarTermJd, surroundingJie } from "../engine/compute";
import { LIFE_STAGE_NAMES, TEN_GOD_NAMES, voidBranches } from "../engine/tables";

// lunar-typescript dùng chữ Hán; bảng đổi sang tên Việt để so sánh.
const HAN_STEMS = "甲乙丙丁戊己庚辛壬癸";
const HAN_BRANCHES = "子丑寅卯辰巳午未申酉戌亥";
const HAN_GODS: Record<string, string> = { 比肩: "Tỷ Kiên", 劫财: "Kiếp Tài", 食神: "Thực Thần", 伤官: "Thương Quan", 偏财: "Thiên Tài", 正财: "Chính Tài", 七杀: "Thất Sát", 正官: "Chính Quan", 偏印: "Thiên Ấn", 正印: "Chính Ấn" };
const HAN_STAGES: Record<string, string> = { 长生: "Trường Sinh", 沐浴: "Mộc Dục", 冠带: "Quan Đới", 临官: "Lâm Quan", 帝旺: "Đế Vượng", 衰: "Suy", 病: "Bệnh", 死: "Tử", 墓: "Mộ", 绝: "Tuyệt", 胎: "Thai", 养: "Dưỡng" };
const gz = (s: string) => `${STEMS[HAN_STEMS.indexOf(s[0])]} ${BRANCHES[HAN_BRANCHES.indexOf(s[1])]}`;
const name = (p: { stem: number; branch: number } | null) => (p ? `${STEMS[p.stem]} ${BRANCHES[p.branch]}` : null);

const base: BirthInput = {
  calendar: "solar", year: 1990, month: 5, day: 20, isLeapMonth: false, hourMode: "clock", hour: 9, minute: 30, gender: "nam",
  timezone: "Asia/Shanghai", timeReference: "local", ziRule: "next-day", leapRule: "same-month",
};

/** Sinh ngẫu nhiên có hạt giống cố định để kết quả lặp lại được. */
function lcg(seed: number) {
  let s = seed;
  return () => (s = (s * 1103515245 + 12345) % 2 ** 31) / 2 ** 31;
}

describe("đối chiếu với lunar-typescript (UTC+8, Trung Quốc)", () => {
  const rand = lcg(42);
  const samples = Array.from({ length: 1500 }, () => {
    const d = new Date(Date.UTC(1902, 0, 1) + Math.floor(rand() * 197 * 365.25) * 86400000);
    return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: Math.floor(rand() * 24), minute: Math.floor(rand() * 60), gender: rand() < 0.5 ? "nam" : "nu" } as const;
  });

  it("tứ trụ, tàng can, thập thần, trường sinh, không vong", () => {
    let checked = 0;
    for (const s of samples) {
      const chart = computeBazi({ ...base, ...s, timezone: "Asia/Shanghai" });
      // Bỏ qua điểm sát giờ giao tiết: hai bộ công thức thiên văn có thể lệch vài phút.
      const instant = Date.UTC(s.year, s.month - 1, s.day, s.hour - 8, s.minute);
      const near = [chart.terms.previous.utc, chart.terms.next.utc].some((t) => Math.abs(Date.parse(t) - instant) < 3 * 60000);
      if (near) continue;
      checked++;
      const ec = Solar.fromYmdHms(s.year, s.month, s.day, s.hour, s.minute, 0).getLunar().getEightChar();
      ec.setSect(1);
      const label = JSON.stringify(s);
      expect([name(chart.pillars.year), name(chart.pillars.month), name(chart.pillars.day), name(chart.pillars.hour)], label).toEqual(
        [ec.getYear(), ec.getMonth(), ec.getDay(), ec.getTime()].map(gz),
      );
      const get = { year: "Year", month: "Month", day: "Day", hour: "Time" } as const;
      for (const k of PILLAR_KEYS) {
        const p = chart.pillars[k] as Pillar;
        const g = get[k];
        expect(p.hidden.map((h) => STEMS[h.stem]), `${label} ${k}`).toEqual(ec[`get${g}HideGan`]().map((c: string) => STEMS[HAN_STEMS.indexOf(c)]));
        expect(p.hidden.map((h) => TEN_GOD_NAMES[h.tenGod])).toEqual(ec[`get${g}ShiShenZhi`]().map((c: string) => HAN_GODS[c]));
        if (k !== "day") expect(TEN_GOD_NAMES[p.stemGod!]).toBe(HAN_GODS[ec[`get${g}ShiShenGan`]()]);
        expect(LIFE_STAGE_NAMES[p.stage]).toBe(HAN_STAGES[ec[`get${g}DiShi`]()]);
      }
      const day = chart.pillars.day!;
      expect(voidBranches(day.stem, day.branch).map((b) => BRANCHES[b]).join("")).toBe([...ec.getDayXunKong()].map((c) => BRANCHES[HAN_BRANCHES.indexOf(c)]).join(""));
    }
    expect(checked).toBeGreaterThan(1400);
  });

  it("chiều đại vận, can chi đại vận và tuổi khởi vận", () => {
    let checked = 0;
    for (const s of samples.slice(0, 600)) {
      const chart = computeBazi({ ...base, ...s });
      const instant = Date.UTC(s.year, s.month - 1, s.day, s.hour - 8, s.minute);
      if ([chart.terms.previous.utc, chart.terms.next.utc].some((t) => Math.abs(Date.parse(t) - instant) < 3 * 60000)) continue;
      checked++;
      const yun = Solar.fromYmdHms(s.year, s.month, s.day, s.hour, s.minute, 0).getLunar().getEightChar().getYun(s.gender === "nam" ? 1 : 0, 2);
      const luck = chart.luck!;
      expect(luck.forward).toBe(yun.isForward());
      expect(luck.pillars.slice(0, 8).map(name)).toEqual(yun.getDaYun(9).slice(1).map((d) => gz(d.getGanZhi())));
      // Thời điểm giao tiết của hai bên lệch vài phút: cho phép lệch tối đa một "tháng" (6 giờ thực).
      const ours = luck.start.years * 12 + luck.start.months;
      const theirs = yun.getStartYear() * 12 + yun.getStartMonth();
      expect(Math.abs(ours - theirs), JSON.stringify(s)).toBeLessThanOrEqual(1);
    }
    expect(checked).toBeGreaterThan(550);
  });

  it("giờ Tý đêm: giữ trụ ngày cũ, can giờ theo ngày mới", () => {
    for (const day of [3, 11, 19, 27]) {
      const chart = computeBazi({ ...base, year: 2001, month: 7, day, hour: 23, minute: 30, ziRule: "same-day" });
      const ec = Solar.fromYmdHms(2001, 7, day, 23, 30, 0).getLunar().getEightChar();
      ec.setSect(2);
      expect([name(chart.pillars.day), name(chart.pillars.hour)]).toEqual([gz(ec.getDay()), gz(ec.getTime())]);
    }
  });
});

describe("lịch tiết khí", () => {
  it("giờ giao 12 tiết lệch dưới một phút so với lunar-typescript, 1901–2099", () => {
    const NAMES: Record<string, number> = { 立春: 315, 惊蛰: 345, 清明: 15, 立夏: 45, 芒种: 75, 小暑: 105, 立秋: 135, 白露: 165, 寒露: 195, 立冬: 225, 大雪: 255, 小寒: 285 };
    let worst = 0;
    for (let y = 1901; y <= 2099; y++) {
      const table = Solar.fromYmd(y, 6, 1).getLunar().getJieQiTable();
      for (const [n, lon] of Object.entries(NAMES)) {
        const s = table[n];
        const ms = Date.UTC(s.getYear(), s.getMonth() - 1, s.getDay(), s.getHour() - 8, s.getMinute(), s.getSecond());
        worst = Math.max(worst, Math.abs((solarTermJd(lon, ms / 86400000 + 2440587.5) - 2440587.5) * 1440 - ms / 60000));
      }
    }
    expect(worst).toBeLessThan(1);
  });

  it("Lập Xuân 2024 lúc 04/02/2024 khoảng 15:27 giờ Việt Nam", () => {
    const { prev } = surroundingJie(2460345.5);
    expect(prev.lon).toBe(315);
    const t = new Date(Math.round((prev.jd - 2440587.5) * 86400000) + 7 * 3600000);
    expect(t.toISOString().slice(0, 16)).toMatch(/^2024-02-04T15:2[67]/);
  });

  it("đổi năm tại Lập Xuân, không phải Tết", () => {
    const vn = { ...base, timezone: "Asia/Ho_Chi_Minh" };
    // Tết Giáp Thìn là 10/02/2024, nhưng từ Lập Xuân 04/02 năm Bát Tự đã là Giáp Thìn.
    expect(name(computeBazi({ ...vn, year: 2024, month: 2, day: 5, hour: 9 }).pillars.year)).toBe("Giáp Thìn");
    expect(name(computeBazi({ ...vn, year: 2024, month: 2, day: 3, hour: 9 }).pillars.year)).toBe("Quý Mão");
    expect(name(computeBazi({ ...vn, year: 2024, month: 2, day: 3, hour: 9 }).pillars.month)).toBe("Ất Sửu");
  });

  it("múi giờ Việt Nam lệch một giờ so với Trung Quốc ở thời điểm giao tiết", () => {
    // Lập Xuân 2024 ≈ 15:27 UTC+7. Sinh 15:00 giờ Việt Nam là trước Lập Xuân.
    const vn = computeBazi({ ...base, timezone: "Asia/Ho_Chi_Minh", year: 2024, month: 2, day: 4, hour: 15, minute: 0 });
    expect(name(vn.pillars.year)).toBe("Quý Mão");
    expect(vn.warnings.some((w) => w.includes("Lập Xuân"))).toBe(true);
  });
});

describe("tính chất chung", () => {
  const chart = computeBazi({ ...base, timezone: "Asia/Ho_Chi_Minh" });

  it("tất định", () => expect(computeBazi({ ...base, timezone: "Asia/Ho_Chi_Minh" })).toEqual(chart));

  it("không biết giờ: ba trụ và có cảnh báo", () => {
    const c = computeBazi({ ...base, hourMode: "unknown", hour: undefined, minute: undefined });
    expect(c.pillars.hour).toBeNull();
    expect(c.warnings.join(" ")).toMatch(/ba trụ/);
  });

  it("đếm ngũ hành khớp số chữ", () => {
    expect(Object.values(chart.elements.visible).reduce((a, b) => a + b)).toBe(8);
    const hidden = PILLAR_KEYS.reduce((n, k) => n + chart.pillars[k]!.hidden.length, 0);
    expect(Object.values(chart.elements.withHidden).reduce((a, b) => a + b)).toBe(4 + hidden);
  });

  it("đại vận nối tiếp trong lục thập hoa giáp", () => {
    const ps = chart.luck!.pillars;
    for (let i = 1; i < ps.length; i++) {
      const step = chart.luck!.forward ? 1 : -1;
      expect(ps[i].stem).toBe(mod(ps[i - 1].stem + step, 10));
      expect(ps[i].startAge - ps[i - 1].startAge).toBe(10);
    }
  });

  it("lưu niên đúng can chi năm", () => {
    expect(name(annualPillar(chart, 2026))).toBe("Bính Ngọ");
  });
});
