import { Solar, Lunar } from "lunar-typescript";
import { describe, expect, it } from "vitest";
import { fromJdn, toJdn } from "../astronomy";
import { BRANCHES, NAP_AM, STEMS, dayStemBranch, hourStemBranch, hourToBranch, monthStemBranch, nameOf, napAmOf, nhiHop, relate, sexagenaryIndex, tamHop, xungChieu, yearStemBranch } from "../can-chi";
import { leapMonthOf, lunarToSolar, solarToLunar } from "../lunar";
import { localOffsetMinutes, toUtc7 } from "../time-zone";

const d = (y: number, m: number, day: number) => ({ year: y, month: m, day });

describe("đối chiếu độc lập với lunar-typescript (lịch Trung Quốc, UTC+8)", () => {
  it("khớp mọi ngày từ 1930 đến 2100", () => {
    const bad: string[] = [];
    for (let j = toJdn(1930, 1, 1); j <= toJdn(2100, 12, 31); j++) {
      const s = fromJdn(j);
      const mine = solarToLunar(s, 8);
      const ref = Solar.fromYmd(s.year, s.month, s.day).getLunar();
      if (mine.year !== ref.getYear() || mine.month !== Math.abs(ref.getMonth()) || mine.day !== ref.getDay() || mine.isLeapMonth !== ref.getMonth() < 0)
        bad.push(`${s.year}-${s.month}-${s.day}`);
    }
    // Trăng mới 28/09/2057 rơi sát 0 giờ UTC+8 (sai khác vài giây, phụ thuộc dự báo ΔT), không ảnh hưởng lịch UTC+7.
    expect(bad.filter((x) => !/^2057-(9|10)-/.test(x))).toEqual([]);
  });
});

describe("lịch Việt Nam UTC+7: các năm khác lịch Trung Quốc", () => {
  // Sự kiện lịch sử đã được công bố rộng rãi, không sinh từ engine.
  it.each([
    ["Tết Mậu Thân 1968", d(1968, 1, 29)], ["Tết Ất Sửu 1985", d(1985, 1, 21)], ["Tết Đinh Hợi 2007", d(2007, 2, 17)],
    ["Tết Canh Tuất 2030", d(2030, 2, 2)], ["Tết Giáp Thìn 2024", d(2024, 2, 10)], ["Tết Ất Tỵ 2025", d(2025, 1, 29)], ["Tết Bính Ngọ 2026", d(2026, 2, 17)],
  ])("%s", (_n, date) => expect(solarToLunar(date)).toMatchObject({ year: date.year, month: 1, day: 1, isLeapMonth: false }));

  it.each([[1985, 2], [1987, 7], [2020, 4], [2023, 2], [2025, 6], [2024, null]])("năm %i nhuận tháng %s", (y, m) => expect(leapMonthOf(y as number)).toBe(m));

  it("giao thừa thuộc năm âm lịch cũ", () => expect(solarToLunar(d(2024, 2, 9))).toMatchObject({ year: 2023, month: 12, day: 30 }));
  it("ngày trong tháng nhuận", () => expect(solarToLunar(d(2025, 7, 25))).toMatchObject({ month: 6, day: 1, isLeapMonth: true }));

  it("đổi đi rồi đổi lại giữ nguyên mọi ngày 1900–2100", () => {
    for (let j = toJdn(1900, 1, 1); j <= toJdn(2100, 12, 31); j += 3) {
      const s = fromJdn(j);
      expect(lunarToSolar(solarToLunar(s))).toEqual(s);
    }
  });

  it("từ chối dữ liệu không hợp lệ", () => {
    expect(() => solarToLunar(d(2023, 2, 29))).toThrow();
    expect(() => solarToLunar(d(1800, 1, 1))).toThrow();
    expect(() => lunarToSolar({ ...d(2024, 4, 1), isLeapMonth: true })).toThrow(/không có tháng 4 nhuận/);
    expect(() => lunarToSolar({ ...d(2024, 1, 30), isLeapMonth: false })).toThrow(/29 ngày/);
    expect(solarToLunar(d(2024, 2, 29))).toMatchObject({ month: 1, day: 20 });
  });
});

describe("can chi", () => {
  it("năm", () => expect(nameOf(yearStemBranch(2024))).toBe("Giáp Thìn"));
  it("mốc ngày: 01/01/2000 là Mậu Ngọ", () => expect(nameOf(dayStemBranch(d(2000, 1, 1)))).toBe("Mậu Ngọ"));
  it("khớp can chi ngày, giờ, nạp âm của lunar-typescript", () => {
    const G = "甲乙丙丁戊己庚辛壬癸", Z = "子丑寅卯辰巳午未申酉戌亥";
    const vi = (s: string) => `${STEMS[G.indexOf(s[0])]} ${BRANCHES[Z.indexOf(s[1])]}`;
    const el: Record<string, string> = { 金: "kim", 木: "moc", 水: "thuy", 火: "hoa", 土: "tho" };
    for (let y = 1930; y < 2030; y++) {
      const L = Lunar.fromYmdHms(y, 3, 12, 9, 30, 0);
      const day = dayStemBranch({ year: L.getSolar().getYear(), month: L.getSolar().getMonth(), day: L.getSolar().getDay() });
      expect(nameOf(day)).toBe(vi(L.getDayInGanZhi()));
      expect(nameOf(hourStemBranch(day.stem, hourToBranch(9)))).toBe(vi(L.getTimeInGanZhi()));
      expect(nameOf(yearStemBranch(y))).toBe(vi(L.getYearInGanZhi()));
      expect(napAmOf(yearStemBranch(y)).element).toBe(el[L.getYearNaYin()[2]]);
    }
  });
  it("tháng Giêng năm Giáp là Bính Dần", () => expect(nameOf(monthStemBranch(0, 1))).toBe("Bính Dần"));
  it("đủ 30 nạp âm, mỗi hành 6", () => {
    expect(NAP_AM).toHaveLength(30);
    for (const e of ["kim", "moc", "thuy", "hoa", "tho"]) expect(NAP_AM.filter((n) => n.element === e)).toHaveLength(6);
  });
  it.each([[1990, "Lộ Bàng Thổ"], [1984, "Hải Trung Kim"], [2000, "Bạch Lạp Kim"], [1963, "Kim Bạch Kim"], [1983, "Đại Hải Thủy"]])("nạp âm %i", (y, n) => expect(napAmOf(yearStemBranch(y as number)).name).toBe(n));
  it("can chi khác âm dương bị từ chối", () => expect(() => sexagenaryIndex({ stem: 0, branch: 1 })).toThrow());
  it.each([[23, 0], [0, 0], [1, 1], [2, 1], [3, 2], [11, 6], [12, 6], [13, 7], [22, 11]])("%i giờ → chi %i", (h, b) => expect(hourToBranch(h)).toBe(b));
  it("sinh khắc", () => {
    expect(relate("moc", "hoa")).toBe("generates");
    expect(relate("hoa", "moc")).toBe("generated-by");
    expect(relate("kim", "moc")).toBe("controls");
    expect(relate("thuy", "tho")).toBe("controlled-by");
  });
  it("quan hệ địa chi", () => {
    expect(tamHop(0)).toEqual([4, 8]);
    expect(xungChieu(0)).toBe(6);
    expect([0, 2, 3, 4, 5, 6].map(nhiHop)).toEqual([1, 11, 10, 9, 8, 7]);
  });
});

describe("múi giờ", () => {
  it("Tokyo 00:30 đổi về 22:30 hôm trước giờ Việt Nam", () =>
    expect(toUtc7({ ...d(2000, 1, 1), hour: 0, minute: 30 }, "Asia/Tokyo")).toEqual({ ...d(1999, 12, 31), hour: 22, minute: 30 }));
  it("Sài Gòn 1965 dùng UTC+8", () => expect(localOffsetMinutes({ ...d(1965, 6, 1), hour: 12, minute: 0 }, "Asia/Ho_Chi_Minh")).toBe(480));
});
