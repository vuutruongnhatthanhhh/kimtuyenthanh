import { BRANCHES, dayStemBranch, hourStemBranch, hourToBranch, monthStemBranch, napAmOf, polarityOf, yearStemBranch } from "@/modules/lich/can-chi";
import { addDays, lunarToSolar, solarToLunar } from "@/modules/lich/lunar";
import { localOffsetMinutes, toUtc7 } from "@/modules/lich/time-zone";
import type { BirthInput, DateInfo } from "../domain/chart";

/** Lịch pháp: phần tính được ngay cả khi chưa biết giờ sinh. */
export function computeDateInfo(input: BirthInput): DateInfo & { clock?: { hour: number; minute: number }; hourBranch?: number } {
  const warnings: string[] = [];
  const solar =
    input.calendar === "solar"
      ? { year: input.year, month: input.month, day: input.day }
      : lunarToSolar({ year: input.year, month: input.month, day: input.day, isLeapMonth: input.isLeapMonth });

  let effectiveSolar = solar;
  let clock: { hour: number; minute: number } | undefined;
  let hourBranch: number | undefined;

  if (input.hourMode !== "unknown" && input.hour !== undefined) {
    clock = { hour: input.hour, minute: input.minute ?? 0 };
    const wall = { ...solar, ...clock };
    if (input.timeReference === "utc7") {
      const c = toUtc7(wall, input.timezone);
      effectiveSolar = { year: c.year, month: c.month, day: c.day };
      clock = { hour: c.hour, minute: c.minute };
    } else if (input.timezone === "Asia/Ho_Chi_Minh") {
      const offset = localOffsetMinutes(wall, input.timezone);
      const altBranch = hourToBranch(toUtc7(wall, input.timezone).hour);
      if (Math.abs(offset - 420) >= 30 && altBranch !== hourToBranch(clock.hour)) {
        warnings.push(
          `Theo dữ liệu múi giờ lịch sử, đồng hồ tại Sài Gòn khi đó dùng UTC+${offset / 60} thay vì UTC+7. Nếu quy về UTC+7 thì đây là giờ ${BRANCHES[altBranch]}. Miền Bắc và miền Nam từng dùng giờ khác nhau, hãy đối chiếu nơi sinh thực tế rồi chọn cách quy đổi phù hợp.`,
        );
      }
    }
    hourBranch = hourToBranch(clock.hour);
    if (clock.hour === 23) {
      if (input.ziRule === "next-day") effectiveSolar = addDays(effectiveSolar, 1);
      warnings.push(
        input.ziRule === "next-day"
          ? "Sinh từ 23:00 đến 23:59: lá số an theo ngày hôm sau, theo quy ước ngày mới bắt đầu từ giờ Tý. Có phái giữ ngày cũ; bạn có thể đổi quy ước trong form."
          : "Sinh từ 23:00 đến 23:59: lá số an theo ngày cũ, theo quy ước ngày mới bắt đầu từ 0 giờ. Có phái tính sang ngày hôm sau.",
      );
    }
    if (input.hourMode === "clock" && clock.hour % 2 === 1 && clock.minute < 15) {
      warnings.push("Giờ sinh sát ranh giới hai giờ địa chi. Nếu thời điểm ghi nhận chưa thật chính xác, hãy lập thêm lá số của giờ liền trước để so sánh.");
    }
  } else {
    warnings.push("Chưa có giờ sinh nên không thể an cung Mệnh, cung Thân, Cục và các sao. Hệ thống không tự đoán giờ sinh.");
  }

  const lunar = solarToLunar(effectiveSolar);
  const year = yearStemBranch(lunar.year);
  const day = dayStemBranch(effectiveSolar);
  if (effectiveSolar.year < 1968) {
    warnings.push("Trước năm 1968, lịch âm lưu hành ở Việt Nam có thời kỳ tính theo múi giờ khác. Hệ thống thống nhất dùng UTC+7, nên một số ngày có thể lệch với lịch in thời đó.");
  }
  return {
    solar,
    lunar,
    effectiveSolar,
    clock,
    hourBranch,
    warnings,
    pillars: {
      year,
      month: monthStemBranch(year.stem, lunar.month),
      day,
      hour: hourBranch === undefined ? undefined : hourStemBranch(day.stem, hourBranch),
    },
    napAm: napAmOf(year),
    polarity: polarityOf(year.stem),
  };
}
