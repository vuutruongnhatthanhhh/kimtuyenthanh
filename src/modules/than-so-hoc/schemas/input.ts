import { z } from "zod";
import { isValidSolar } from "@/modules/lich/lunar";

export const numerologyInputSchema = z
  .object({
    fullName: z.string().trim().max(80, "Họ tên tối đa 80 ký tự.").optional(),
    day: z.number("Nhập ngày sinh.").int().min(1, "Ngày từ 1 đến 31.").max(31, "Ngày từ 1 đến 31."),
    month: z.number("Nhập tháng sinh.").int().min(1, "Tháng từ 1 đến 12.").max(12, "Tháng từ 1 đến 12."),
    year: z.number("Nhập năm sinh.").int().min(1900, "Năm từ 1900 trở đi.").max(2100, "Năm không quá 2100."),
  })
  .superRefine((v, ctx) => {
    if (!isValidSolar(v)) ctx.addIssue({ code: "custom", path: ["day"], message: "Ngày dương lịch này không tồn tại." });
    if (v.fullName && !/[\p{L}]/u.test(v.fullName)) ctx.addIssue({ code: "custom", path: ["fullName"], message: "Họ tên cần có chữ cái." });
  });

export type NumerologyForm = z.infer<typeof numerologyInputSchema>;
