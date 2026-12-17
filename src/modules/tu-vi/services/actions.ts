"use server";

import { z } from "zod";
import { TOO_MANY, rateLimit } from "@/lib/security/rate-limit";
import { getSession } from "@/lib/supabase/server";
import { getBirthProfileInput } from "../repositories/charts";
import { birthInputSchema } from "../schemas/birth-input";
import { buildReading, knowledgePolicy, type DateOnlyReading, type Reading } from "./reading";

export type ReadingResult = { ok: true; reading: Reading | DateOnlyReading } | { ok: false; error: string; field?: string };

/** Lập lá số. Không ghi log, không lưu dữ liệu ngày sinh. */
export async function createReading(raw: unknown): Promise<ReadingResult> {
  if (!(await rateLimit("reading", 30, 60_000))) return { ok: false, error: TOO_MANY };
  const parsed = birthInputSchema.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { ok: false, error: issue.message, field: issue.path.join(".") || undefined };
  }
  try {
    return { ok: true, reading: buildReading(parsed.data, knowledgePolicy()) };
  } catch {
    return { ok: false, error: "Chưa lập được lá số từ dữ liệu này. Hãy kiểm tra lại ngày sinh." };
  }
}

const uuid = z.uuid();

/** Lập lại lá số từ hồ sơ đã lưu (RLS bảo đảm chỉ đọc được hồ sơ của mình). */
export async function readingFromProfile(id: string): Promise<ReadingResult> {
  if (!uuid.safeParse(id).success) return { ok: false, error: "Hồ sơ không hợp lệ." };
  const { supabase, user } = await getSession();
  if (!supabase || !user) return { ok: false, error: "Bạn cần đăng nhập." };
  const input = await getBirthProfileInput(supabase, id);
  return input ? createReading(input) : { ok: false, error: "Không tìm thấy hồ sơ." };
}
