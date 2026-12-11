"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { SITE } from "@/config/site";
import { TOO_MANY, rateLimit } from "@/lib/security/rate-limit";
import { getServerClient, getSession } from "@/lib/supabase/server";
import { safePath } from "./safe-path";

export interface FormState { error?: string; success?: string }

const NOT_CONFIGURED = "Chức năng tài khoản chưa được cấu hình trên website này.";
const email = z.email("Email chưa đúng định dạng.").max(254);
const password = z.string().min(8, "Mật khẩu cần ít nhất 8 ký tự.").max(72, "Mật khẩu tối đa 72 ký tự.");
const firstError = (e: z.ZodError): FormState => ({ error: e.issues[0].message });
const callback = (next: string) => `${SITE.url}/auth/confirm?tiep=${encodeURIComponent(next)}`;

async function authClient(): Promise<{ error: string } | { supabase: NonNullable<Awaited<ReturnType<typeof getServerClient>>> }> {
  if (!(await rateLimit("auth", 10, 60_000))) return { error: TOO_MANY };
  const supabase = await getServerClient();
  return supabase ? { supabase } : { error: NOT_CONFIGURED };
}

export async function signIn(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = z.object({ email, password: z.string().min(1, "Nhập mật khẩu.") }).safeParse(Object.fromEntries(form));
  if (!parsed.success) return firstError(parsed.error);
  const c = await authClient();
  if ("error" in c) return c;
  const { error } = await c.supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: error.code === "email_not_confirmed" ? "Email chưa được xác minh. Hãy mở thư xác minh đã gửi cho bạn." : "Email hoặc mật khẩu chưa đúng." };
  redirect(safePath(form.get("tiep")));
}

export async function signUp(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = z.object({ email, password }).safeParse(Object.fromEntries(form));
  if (!parsed.success) return firstError(parsed.error);
  if (form.get("consent") !== "on") return { error: "Bạn cần đồng ý với điều khoản và chính sách bảo mật để tạo tài khoản." };
  const c = await authClient();
  if ("error" in c) return c;
  const { error } = await c.supabase.auth.signUp({ ...parsed.data, options: { emailRedirectTo: callback("/ho-so-cua-toi") } });
  if (error) return { error: error.code === "weak_password" ? "Mật khẩu này dễ đoán, hãy chọn mật khẩu mạnh hơn." : "Chưa tạo được tài khoản. Vui lòng thử lại sau." };
  // Không tiết lộ email đã tồn tại hay chưa.
  return { success: "Hãy mở email để xác minh tài khoản. Nếu email này đã đăng ký trước đó, bạn có thể đăng nhập ngay." };
}

export async function requestPasswordReset(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = email.safeParse(form.get("email"));
  if (!parsed.success) return firstError(parsed.error);
  const c = await authClient();
  if ("error" in c) return c;
  await c.supabase.auth.resetPasswordForEmail(parsed.data, { redirectTo: callback("/dat-lai-mat-khau") });
  return { success: "Nếu email này có tài khoản, bạn sẽ nhận được liên kết đặt lại mật khẩu." };
}

export async function updatePassword(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = password.safeParse(form.get("password"));
  if (!parsed.success) return firstError(parsed.error);
  const { supabase, user } = await getSession();
  if (!supabase) return { error: NOT_CONFIGURED };
  if (!user) return { error: "Liên kết đã hết hạn. Hãy yêu cầu đặt lại mật khẩu lần nữa." };
  const { error } = await supabase.auth.updateUser({ password: parsed.data });
  if (error) return { error: "Chưa đổi được mật khẩu. Hãy chọn mật khẩu khác với mật khẩu cũ." };
  redirect("/tai-khoan");
}

export async function signOut() {
  const supabase = await getServerClient();
  await supabase?.auth.signOut();
  redirect("/");
}

export async function updateDisplayName(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = z.string().trim().max(60, "Tên tối đa 60 ký tự.").safeParse(form.get("display_name"));
  if (!parsed.success) return firstError(parsed.error);
  const { supabase, user } = await getSession();
  if (!supabase || !user) return { error: "Bạn cần đăng nhập." };
  const { error } = await supabase.from("profiles").upsert({ id: user.id, display_name: parsed.data || null });
  return error ? { error: "Chưa lưu được. Vui lòng thử lại." } : { success: "Đã lưu tên hiển thị." };
}

/** Xóa ngay toàn bộ dữ liệu đã lưu và ghi nhận yêu cầu xóa tài khoản. */
export async function requestAccountDeletion(_prev: FormState, form: FormData): Promise<FormState> {
  if (form.get("confirm") !== "XÓA") return { error: "Nhập đúng chữ XÓA để xác nhận." };
  const { supabase, user } = await getSession();
  if (!supabase || !user) return { error: "Bạn cần đăng nhập." };
  const request = await supabase.from("account_deletion_requests").upsert({ user_id: user.id }, { onConflict: "user_id", ignoreDuplicates: true });
  const charts = await supabase.from("astrology_charts").delete().eq("user_id", user.id);
  const profiles = await supabase.from("birth_profiles").delete().eq("user_id", user.id);
  if (request.error || charts.error || profiles.error) return { error: "Chưa hoàn tất được yêu cầu. Vui lòng thử lại." };
  revalidatePath("/", "layout");
  return { success: "Đã xóa mọi hồ sơ và báo cáo, và ghi nhận yêu cầu xóa tài khoản." };
}
