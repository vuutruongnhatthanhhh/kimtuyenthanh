"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { TOO_MANY, rateLimit } from "@/lib/security/rate-limit";
import { getSession } from "@/lib/supabase/server";
import type { Profile } from "../domain/profile";
import { deleteProfile, getProfile, insertProfile, updateProfile } from "../repositories/profiles";
import { profileInputSchema } from "../schemas/profile";

export type ProfileResult = { ok: true; id: string } | { ok: false; error: string; field?: string; needLogin?: boolean };

const uuid = z.uuid();

/** Tạo (không có id) hoặc sửa hồ sơ. Không ghi log dữ liệu ngày sinh. */
export async function saveProfile(raw: unknown, id: string | null, consent: boolean): Promise<ProfileResult> {
  if (!(await rateLimit("profile", 20, 60_000))) return { ok: false, error: TOO_MANY };
  if (id !== null && !uuid.safeParse(id).success) return { ok: false, error: "Hồ sơ không hợp lệ." };
  if (id === null && !consent) return { ok: false, error: "Bạn cần đồng ý trước khi lưu thông tin ngày sinh.", field: "consent" };
  const parsed = profileInputSchema.safeParse(raw);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { ok: false, error: issue.message, field: issue.path.join(".") || undefined };
  }
  const { supabase, user } = await getSession();
  if (!supabase) return { ok: false, error: "Chức năng lưu trữ chưa được cấu hình trên website này." };
  if (!user) return { ok: false, error: "Bạn cần đăng nhập để lưu hồ sơ.", needLogin: true };

  if (id === null) {
    const created = await insertProfile(supabase, user.id, parsed.data);
    if (!created) return { ok: false, error: "Chưa lưu được hồ sơ. Vui lòng thử lại." };
    revalidatePath("/ho-so-cua-toi");
    return { ok: true, id: created };
  }
  if (!(await updateProfile(supabase, id, parsed.data))) return { ok: false, error: "Chưa lưu được thay đổi. Vui lòng thử lại." };
  revalidatePath("/ho-so-cua-toi");
  revalidatePath(`/ho-so-cua-toi/${id}`);
  return { ok: true, id };
}

/** Xóa hồ sơ. */
export async function removeProfile(form: FormData) {
  const id = uuid.safeParse(form.get("id"));
  const { supabase } = await getSession();
  if (!id.success || !supabase) return;
  await deleteProfile(supabase, id.data);
  revalidatePath("/ho-so-cua-toi");
  redirect("/ho-so-cua-toi");
}

/** Đọc một hồ sơ của chính mình (RLS) để lập lại kết quả khi mở trang kết quả từ Hồ sơ. */
export async function profileForTools(id: string): Promise<Profile | null> {
  if (!uuid.safeParse(id).success) return null;
  const { supabase, user } = await getSession();
  if (!supabase || !user) return null;
  return getProfile(supabase, id);
}
