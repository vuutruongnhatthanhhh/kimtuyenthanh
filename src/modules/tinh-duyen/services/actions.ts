"use server";

import { TOO_MANY, rateLimit } from "@/lib/security/rate-limit";
import { computeCompatibility, type Compatibility } from "../engine/compute";
import { pairInputSchema } from "../schemas/input";

export type CompatResult = { ok: true; result: Compatibility } | { ok: false; error: string };

/** So hai người. Không ghi log, không lưu ngày sinh. */
export async function createCompatibility(raw: unknown): Promise<CompatResult> {
  if (!(await rateLimit("tinh-duyen", 30, 60_000))) return { ok: false, error: TOO_MANY };
  const parsed = pairInputSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0].message };
  try {
    return { ok: true, result: computeCompatibility(parsed.data.a, parsed.data.b, new Date().getFullYear()) };
  } catch {
    return { ok: false, error: "Chưa so được từ dữ liệu này. Hãy kiểm tra lại ngày sinh." };
  }
}
