import { Solar } from "lunar-typescript";
import { describe, expect, it } from "vitest";
import { fromJdn, toJdn } from "@/modules/lich/astronomy";
import { TERMS, THAN, TRUC, XIU, HY_THAN, TAI_THAN, TASKS } from "../data/tables";
import { dayInfo, findGoodDays, holidaysOfYear, monthGrid, solarMonthBranch, termsOfYear, thanIndex, trucIndex, xiuIndex } from "../engine/day";

const d = (year: number, month: number, day: number) => ({ year, month, day });
const XIU_HAN = "角亢氐房心尾箕斗牛女虚危室壁奎娄胃昴毕觜参井鬼柳星张翼轸";
const DIR: Record<string, string> = { 艮: "Đông Bắc", 乾: "Tây Bắc", 坤: "Tây Nam", 离: "Nam", 巽: "Đông Nam", 坎: "Bắc", 震: "Đông", 兑: "Tây" };

describe("đối chiếu với lunar-typescript", () => {
  it("nhị thập bát tú, cát hung của sao, hỷ thần, tài thần mọi ngày 1950–2050", () => {
    for (let j = toJdn(1950, 1, 1); j <= toJdn(2050, 12, 31); j++) {
      const s = fromJdn(j);
      const l = Solar.fromYmd(s.year, s.month, s.day).getLunar();
      const x = xiuIndex(j);
      expect(XIU_HAN[x]).toBe(l.getXiu());
      expect(XIU[x].good).toBe(l.getXiuLuck() === "吉");
      const stem = "甲乙丙丁戊己庚辛壬癸".indexOf(l.getDayGan());
      expect(HY_THAN[stem]).toBe(DIR[l.getDayPositionXi()]);
      expect(TAI_THAN[stem]).toBe(DIR[l.getDayPositionCai()]);
    }
  });

  it("công thức thần trực nhật khớp, khi dùng cùng chi tháng", () => {
    for (let j = toJdn(2020, 1, 1); j <= toJdn(2030, 12, 31); j += 1) {
      const s = fromJdn(j);
      const l = Solar.fromYmd(s.year, s.month, s.day).getLunar();
      expect(THAN[thanIndex(l.getMonthZhiIndex(), l.getDayZhiIndex())].han).toBe(l.getDayTianShen());
      for (const t of l.getTimes().slice(0, 12)) {
        expect(THAN[thanIndex(l.getDayZhiIndex(), t.getZhiIndex())].han).toBe(t.getTianShen());
      }
    }
  });

  it("12 trực theo tiết khí; chỉ lệch khi tiết bắt đầu từ 23 giờ (đã sang ngày mới ở UTC+8)", () => {
    for (let j = toJdn(1960, 1, 1); j <= toJdn(2060, 12, 31); j++) {
      const s = fromJdn(j);
      const info = dayInfo(s);
      const l = Solar.fromYmd(s.year, s.month, s.day).getLunar();
      if (TRUC[trucIndex(info.day.branch, solarMonthBranch(j))].han === l.getZhiXing()) continue;
      expect(info.term.startsToday?.hour).toBe(23);
    }
  });

  it("giờ của tiết khí lệch dưới 2 phút", () => {
    for (const year of [1975, 2000, 2026, 2050]) {
      const refs = Object.values(Solar.fromYmd(year, 6, 1).getLunar().getJieQiTable()).map((r) => toJdn(r.getYear(), r.getMonth(), r.getDay()) * 1440 + r.getHour() * 60 + r.getMinute() - 60);
      for (const t of termsOfYear(year)) {
        const mineMin = toJdn(t.date.year, t.date.month, t.date.day) * 1440 + t.hour * 60 + t.minute;
        expect(Math.min(...refs.map((r) => Math.abs(r - mineMin))), `${TERMS[t.index].name} ${year}`).toBeLessThanOrEqual(2);
      }
    }
  });
});

describe("thông tin ngày", () => {
  it("Tết Bính Ngọ 17/02/2026", () => {
    const info = dayInfo(d(2026, 2, 17));
    expect(info.lunar).toMatchObject({ day: 1, month: 1, isLeapMonth: false });
    expect(info.weekday).toBe(2);
    expect(info.holidays.map((h) => h.name)).toContain("Tết Nguyên Đán");
  });

  it("ngày hoàng đạo tháng Giêng là Tý, Sửu, Thìn, Tỵ, Mùi, Tuất", () => {
    const good = Array.from({ length: 12 }, (_, b) => b).filter((b) => THAN[thanIndex(2, b)].hoangDao);
    expect(good).toEqual([0, 1, 4, 5, 7, 10]);
  });

  it("giờ hoàng đạo ngày Tý: Tý, Sửu, Mão, Ngọ, Thân, Dậu", () => {
    const info = dayInfo(d(2000, 1, 1)); // ngày Mậu Ngọ: cùng nhóm Tý Ngọ
    expect(info.hours.filter((h) => h.hoangDao).map((h) => h.branch)).toEqual([0, 1, 3, 6, 8, 9]);
  });

  it("ngày kiêng dân gian và giao thừa", () => {
    expect(dayInfo(d(2026, 2, 19)).taboos).toContain("tam-nuong"); // mồng 3 Tết
    const eve = dayInfo(d(2026, 2, 16));
    expect(eve.holidays.map((h) => h.name)).toContain("Tất niên, đêm Giao thừa");
  });

  it("lưới tháng bắt đầu từ thứ Hai", () => {
    expect(monthGrid(2026, 12).lead).toBe(1); // 01/12/2026 là thứ Ba
    expect(monthGrid(2026, 2).days).toHaveLength(28);
  });

  it("tiết khí: Đông chí 2026 vào 22/12, Lập xuân 2026 vào 04/02", () => {
    const t = termsOfYear(2026);
    expect(t[23].date).toEqual(d(2026, 12, 22));
    expect(t[2].date).toEqual(d(2026, 2, 4));
    expect(dayInfo(d(2026, 2, 4)).term.startsToday?.index).toBe(2);
  });

  it("ngày tốt: đều hoàng đạo, trực hợp, không phạm ngày kiêng và không xung tuổi", () => {
    const task = TASKS[0];
    const list = findGoodDays(task, d(2027, 1, 1), 90, 6);
    expect(list.length).toBeGreaterThan(3);
    for (const { info } of list) {
      expect(info.hoangDao).toBe(true);
      expect(task.truc).toContain(info.truc);
      expect(info.taboos).toEqual([]);
      expect(info.xung).not.toBe(6);
    }
  });

  it("ngày lễ trong năm có đủ âm và dương lịch", () => {
    const all = holidaysOfYear(2026);
    expect(all.find((x) => x.holiday.name === "Tết Trung thu")?.solar).toEqual(d(2026, 9, 25));
    expect(all.find((x) => x.holiday.name === "Quốc khánh")?.solar).toEqual(d(2026, 9, 2));
  });
});
