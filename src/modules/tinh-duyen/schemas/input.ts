import { z } from "zod";
import { MAX_YEAR, MIN_YEAR, isValidSolar } from "@/modules/lich/lunar";

const person = z
  .object({
    name: z.string().trim().max(40, "Tên tối đa 40 ký tự.").optional(),
    gender: z.enum(["nam", "nu"], "Chọn giới tính."),
    day: z.number("Nhập ngày sinh.").int().min(1, "Ngày từ 1 đến 31.").max(31, "Ngày từ 1 đến 31."),
    month: z.number("Nhập tháng sinh.").int().min(1, "Tháng từ 1 đến 12.").max(12, "Tháng từ 1 đến 12."),
    year: z.number("Nhập năm sinh.").int().min(MIN_YEAR, `Năm từ ${MIN_YEAR} trở đi.`).max(MAX_YEAR, `Năm không quá ${MAX_YEAR}.`),
    hour: z.number().int().min(0).max(23).optional(),
  })
  .superRefine((v, ctx) => {
    if (!isValidSolar(v)) ctx.addIssue({ code: "custom", path: ["day"], message: "Ngày dương lịch này không tồn tại." });
  });

/** Dùng chung cho form và server action. */
export const pairInputSchema = z.object({ a: person, b: person });
export type PairInput = z.infer<typeof pairInputSchema>;
