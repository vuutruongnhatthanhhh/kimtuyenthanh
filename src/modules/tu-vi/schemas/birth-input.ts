import { z } from "zod";
import { MAX_YEAR, MIN_YEAR, isValidSolar, lunarToSolar } from "@/modules/lich/lunar";
import { isValidTimeZone } from "@/modules/lich/time-zone";

/** Dùng chung cho form ở client và server action. */
export const birthInputSchema = z
  .object({
    name: z.string().trim().max(60, "Tên tối đa 60 ký tự.").optional(),
    calendar: z.enum(["solar", "lunar"]),
    year: z.number("Nhập năm sinh.").int("Năm phải là số nguyên.").min(MIN_YEAR, `Năm từ ${MIN_YEAR} trở đi.`).max(MAX_YEAR, `Năm không quá ${MAX_YEAR}.`),
    month: z.number("Nhập tháng sinh.").int("Tháng phải là số nguyên.").min(1, "Tháng từ 1 đến 12.").max(12, "Tháng từ 1 đến 12."),
    day: z.number("Nhập ngày sinh.").int("Ngày phải là số nguyên.").min(1, "Ngày từ 1 đến 31.").max(31, "Ngày từ 1 đến 31."),
    isLeapMonth: z.boolean(),
    hourMode: z.enum(["clock", "branch", "unknown"]),
    hour: z.number().int().min(0, "Giờ từ 0 đến 23.").max(23, "Giờ từ 0 đến 23.").optional(),
    minute: z.number().int().min(0, "Phút từ 0 đến 59.").max(59, "Phút từ 0 đến 59.").optional(),
    gender: z.enum(["nam", "nu"], "Chọn giới tính theo quy tắc lập lá số."),
    birthPlace: z.string().trim().max(120, "Nơi sinh tối đa 120 ký tự.").optional(),
    timezone: z.string().max(60).refine(isValidTimeZone, "Múi giờ không hợp lệ."),
    timeReference: z.enum(["local", "utc7"]),
    ziRule: z.enum(["next-day", "same-day"]),
    leapRule: z.enum(["same-month", "split-15"]),
  })
  .superRefine((v, ctx) => {
    if (v.hourMode !== "unknown" && v.hour === undefined) {
      ctx.addIssue({ code: "custom", path: ["hour"], message: "Nhập giờ sinh, hoặc chọn “Không biết giờ”." });
    }
    if (v.calendar === "solar") {
      if (!isValidSolar(v)) ctx.addIssue({ code: "custom", path: ["day"], message: "Ngày dương lịch này không tồn tại." });
      return;
    }
    try {
      lunarToSolar(v);
    } catch (e) {
      ctx.addIssue({ code: "custom", path: ["day"], message: e instanceof RangeError ? e.message : "Ngày âm lịch không hợp lệ." });
    }
  });

export type BirthInputForm = z.infer<typeof birthInputSchema>;
