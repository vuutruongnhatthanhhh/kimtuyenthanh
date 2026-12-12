"use server";

import { TOO_MANY, rateLimit } from "@/lib/security/rate-limit";
import { birthInputSchema } from "@/modules/tu-vi/schemas/birth-input";
import type { BaziChart } from "../domain/types";
import { computeBazi } from "../engine/compute";

export type BaziResult = { ok: true; chart: BaziChart } | { ok: false; error: string; field?: string };

/** Lập lá số Bát Tự. Không ghi log, không lưu dữ liệu ngày sinh. */
export async function createBazi(raw: unknown): Promise<BaziResult> {
  if (!(await rateLimit("bazi", 30, 60_000))) return { ok: false, error: TOO_MANY };
  const parsed = birthInputSchema.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { ok: false, error: issue.message, field: issue.path.join(".") || undefined };
  }
  try {
    return { ok: true, chart: computeBazi(parsed.data) };
  } catch {
    return { ok: false, error: "Chưa lập được lá số từ dữ liệu này. Hãy kiểm tra lại ngày sinh." };
  }
}
