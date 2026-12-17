import { z } from "zod";
import { PLACES } from "@/modules/chiem-tinh/engine/places";
import { MAX_YEAR, MIN_YEAR, isValidSolar, leapMonthOf, lunarToSolar } from "@/modules/lich/lunar";
import { RELATIONSHIPS, type Relationship } from "../domain/profile";

const PLACE_IDS = new Set(PLACES.map((p) => p.id));
const REL_IDS = RELATIONSHIPS.map((r) => r.id) as [Relationship, ...Relationship[]];

/** Đọc chuỗi dd/mm/yyyy thành ngày, tháng, năm (chưa kiểm tra lịch). */
export function splitDmy(v: string) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v.trim());
  return m ? { day: Number(m[1]), month: Number(m[2]), year: Number(m[3]) } : null;
}
export function splitTime(v: string | undefined) {
  const m = v ? /^([01]\d|2[0-3]):([0-5]\d)$/.exec(v.trim()) : null;
  return m ? { hour: Number(m[1]), minute: Number(m[2]) } : null;
}

/** Dùng chung cho form hồ sơ ở trình duyệt và server action. */
export const profileInputSchema = z
  .object({
    name: z.string().trim().min(1, "Nhập họ tên.").max(60, "Họ tên tối đa 60 ký tự."),
    relationship: z.enum(REL_IDS, "Chọn quan hệ."),
    gender: z.enum(["nam", "nu"], "Chọn giới tính."),
    calendar: z.enum(["solar", "lunar"]),
    date: z.string().trim().regex(/^\d{2}\/\d{2}\/\d{4}$/, "Nhập ngày sinh theo dạng dd/mm/yyyy."),
    isLeapMonth: z.boolean(),
    time: z.string().trim().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Giờ sinh theo dạng hh:mm, ví dụ 09:30.").optional(),
    placeId: z.string().refine((v) => PLACE_IDS.has(v), "Nơi sinh không hợp lệ.").optional(),
  })
  .superRefine((v, ctx) => {
    const d = splitDmy(v.date);
    if (!d) return;
    if (d.year < MIN_YEAR || d.year > MAX_YEAR) {
      ctx.addIssue({ code: "custom", path: ["date"], message: `Năm sinh từ ${MIN_YEAR} đến ${MAX_YEAR}.` });
      return;
    }
    if (v.calendar === "solar") {
      if (!isValidSolar(d)) ctx.addIssue({ code: "custom", path: ["date"], message: "Ngày dương lịch này không tồn tại." });
      return;
    }
    if (v.isLeapMonth && leapMonthOf(d.year) !== d.month) {
      ctx.addIssue({ code: "custom", path: ["isLeapMonth"], message: `Năm âm lịch ${d.year} không có tháng ${d.month} nhuận.` });
      return;
    }
    try {
      lunarToSolar({ ...d, isLeapMonth: v.isLeapMonth });
    } catch (e) {
      ctx.addIssue({ code: "custom", path: ["date"], message: e instanceof RangeError ? e.message : "Ngày âm lịch không hợp lệ." });
    }
  });

export type ProfileInput = z.infer<typeof profileInputSchema>;
