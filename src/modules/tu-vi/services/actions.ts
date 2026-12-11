"use server";

import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { TOO_MANY, rateLimit } from "@/lib/security/rate-limit";
import { getSession } from "@/lib/supabase/server";
import { deleteBirthProfile, deleteChart, getBirthProfileInput, saveChart } from "../repositories/charts";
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

export type SaveResult = { ok: true; chartId: string } | { ok: false; error: string; needLogin?: boolean };

/** Lưu lá số: máy chủ tự tính lại từ dữ liệu đầu vào, không tin kết quả do trình duyệt gửi. */
export async function saveReading(raw: unknown, label: string, consent: boolean): Promise<SaveResult> {
  if (!(await rateLimit("save", 10, 60_000))) return { ok: false, error: TOO_MANY };
  if (!consent) return { ok: false, error: "Bạn cần đồng ý trước khi lưu thông tin ngày sinh." };
  const parsed = birthInputSchema.safeParse(raw);
  const name = z.string().trim().min(1, "Đặt tên cho hồ sơ.").max(60, "Tên hồ sơ tối đa 60 ký tự.").safeParse(label);
  if (!parsed.success) return { ok: false, error: "Dữ liệu ngày sinh không hợp lệ." };
  if (!name.success) return { ok: false, error: name.error.issues[0].message };

  const { supabase, user } = await getSession();
  if (!supabase) return { ok: false, error: "Chức năng lưu trữ chưa được cấu hình trên website này." };
  if (!user) return { ok: false, error: "Bạn cần đăng nhập để lưu lá số.", needLogin: true };

  const reading = buildReading(parsed.data, knowledgePolicy());
  if (reading.kind !== "chart") return { ok: false, error: "Cần giờ sinh để lưu lá số." };
  const { chart, report } = reading;
  const inputHash = createHash("sha256").update(JSON.stringify([parsed.data, chart.engineVersion, report.knowledgeVersion, report.policy])).digest("hex");
  const chartId = await saveChart(supabase, user.id, name.data, reading, inputHash);
  if (!chartId) return { ok: false, error: "Chưa lưu được lá số. Vui lòng thử lại." };
  revalidatePath("/bao-cao-cua-toi");
  revalidatePath("/ho-so-cua-toi");
  return { ok: true, chartId };
}

async function remove(form: FormData, fn: typeof deleteChart) {
  const id = uuid.safeParse(form.get("id"));
  const { supabase } = await getSession();
  if (!id.success || !supabase) return;
  await fn(supabase, id.data);
  for (const p of ["/bao-cao-cua-toi", "/ho-so-cua-toi", "/lich-su-tra-cuu"]) revalidatePath(p);
}
export async function removeChart(form: FormData) { await remove(form, deleteChart); }
export async function removeBirthProfile(form: FormData) { await remove(form, deleteBirthProfile); }
