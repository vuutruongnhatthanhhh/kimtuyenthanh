import { z } from "zod";
import { isValidSolar } from "@/modules/lich/lunar";
import { PLACES } from "../engine/places";

const PLACE_IDS = new Set(PLACES.map((p) => p.id));

export const astroInputSchema = z
  .object({
    name: z.string().trim().max(60, "Tên tối đa 60 ký tự.").optional(),
    day: z.number("Nhập ngày sinh.").int().min(1, "Ngày từ 1 đến 31.").max(31, "Ngày từ 1 đến 31."),
    month: z.number("Nhập tháng sinh.").int().min(1, "Tháng từ 1 đến 12.").max(12, "Tháng từ 1 đến 12."),
    year: z.number("Nhập năm sinh.").int().min(1900, "Năm từ 1900 trở đi.").max(2100, "Năm không quá 2100."),
    hour: z.number().int().min(0, "Giờ từ 0 đến 23.").max(23, "Giờ từ 0 đến 23.").optional(),
    minute: z.number().int().min(0, "Phút từ 0 đến 59.").max(59, "Phút từ 0 đến 59.").optional(),
    placeId: z.string().refine((v) => PLACE_IDS.has(v), "Nơi sinh không hợp lệ.").optional(),
  })
  .superRefine((v, ctx) => {
    if (!isValidSolar(v)) ctx.addIssue({ code: "custom", path: ["day"], message: "Ngày dương lịch này không tồn tại." });
    if (v.minute !== undefined && v.hour === undefined) ctx.addIssue({ code: "custom", path: ["hour"], message: "Nhập giờ trước khi nhập phút." });
  });

export type AstroForm = z.infer<typeof astroInputSchema>;
