"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { SITE } from "@/config/site";
import { sendConfirmEmail, sendPasswordResetEmail } from "@/lib/mail/templates";
import { isMailConfigured } from "@/lib/mail/mailer";
import { TOO_MANY, rateLimit } from "@/lib/security/rate-limit";
import { getAdminAuth } from "@/lib/supabase/admin";
import { getServerClient, getSession } from "@/lib/supabase/server";
import { safePath } from "./safe-path";

export interface FormState { error?: string; success?: string }

const NOT_CONFIGURED = "Chức năng tài khoản chưa được cấu hình trên website này.";
const email = z.email("Email chưa đúng định dạng.").max(254);
const password = z.string().min(8, "Mật khẩu cần ít nhất 8 ký tự.").max(72, "Mật khẩu tối đa 72 ký tự.");
const firstError = (e: z.ZodError): FormState => ({ error: e.issues[0].message });
const MAIL_NOT_CONFIGURED = "Chức năng gửi email chưa được cấu hình trên website này.";
/** Liên kết trong email: /auth/confirm kiểm tra token_hash rồi chuyển tới trang `next`. */
const confirmLink = (tokenHash: string, type: "signup" | "recovery", next: string) =>
  `${SITE.url}/auth/confirm?${new URLSearchParams({ token_hash: tokenHash, type, tiep: next })}`;
/** Ghi lỗi gửi mail mà không lộ cấu hình hay mật khẩu SMTP. */
const logMailError = (what: string, e: unknown) => console.error(`Không gửi được email ${what}:`, (e as { code?: string })?.code ?? "unknown");

/** Client đặc quyền chỉ để tạo liên kết; email do Kim Tuyền Thanh tự gửi qua SMTP. */
async function mailAuth() {
  if (!(await rateLimit("auth", 10, 60_000))) return { error: TOO_MANY } as const;
  const admin = getAdminAuth();
  if (!admin) return { error: NOT_CONFIGURED } as const;
  if (!isMailConfigured()) return { error: MAIL_NOT_CONFIGURED } as const;
  return { admin } as const;
}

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

const SIGNED_UP = "Hãy mở email để xác minh tài khoản. Nếu email này đã đăng ký trước đó, bạn có thể đăng nhập ngay.";

export async function signUp(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = z.object({ email, password }).safeParse(Object.fromEntries(form));
  if (!parsed.success) return firstError(parsed.error);
  if (form.get("password_confirm") !== parsed.data.password) return { error: "Hai lần nhập mật khẩu chưa khớp." };
  if (form.get("consent") !== "on") return { error: "Bạn cần đồng ý với điều khoản và chính sách bảo mật để tạo tài khoản." };
  const c = await mailAuth();
  if ("error" in c) return { error: c.error };
  const { data, error } = await c.admin.generateLink({ type: "signup", email: parsed.data.email, password: parsed.data.password });
  if (error) {
    if (error.code === "weak_password") return { error: "Mật khẩu này dễ đoán, hãy chọn mật khẩu mạnh hơn." };
    // Email đã có tài khoản: trả cùng thông báo để không tiết lộ email nào đã đăng ký.
    if (error.code === "email_exists" || error.code === "user_already_exists" || /already/i.test(error.message)) return { success: SIGNED_UP };
    return { error: "Chưa tạo được tài khoản. Vui lòng thử lại sau." };
  }
  try {
    await sendConfirmEmail(parsed.data.email, confirmLink(data.properties.hashed_token, "signup", safePath(form.get("tiep"))));
  } catch (e) {
    logMailError("xác nhận", e);
    return { error: "Chưa gửi được email xác nhận. Vui lòng thử lại sau ít phút." };
  }
  return { success: SIGNED_UP };
}

export async function requestPasswordReset(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = email.safeParse(form.get("email"));
  if (!parsed.success) return firstError(parsed.error);
  const c = await mailAuth();
  if ("error" in c) return { error: c.error };
  // Email không tồn tại thì generateLink báo lỗi; vẫn trả cùng thông báo để không lộ tài khoản.
  const { data, error } = await c.admin.generateLink({ type: "recovery", email: parsed.data });
  if (!error) {
    try {
      await sendPasswordResetEmail(parsed.data, confirmLink(data.properties.hashed_token, "recovery", "/dat-lai-mat-khau"));
    } catch (e) {
      logMailError("đặt lại mật khẩu", e);
      return { error: "Chưa gửi được email. Vui lòng thử lại sau ít phút." };
    }
  }
  return { success: "Nếu email này có tài khoản, bạn sẽ nhận được liên kết đặt lại mật khẩu." };
}

export async function updatePassword(_prev: FormState, form: FormData): Promise<FormState> {
  const parsed = password.safeParse(form.get("password"));
  if (!parsed.success) return firstError(parsed.error);
  if (form.get("password_confirm") !== parsed.data) return { error: "Hai lần nhập mật khẩu chưa khớp." };
  const { supabase, user } = await getSession();
  if (!supabase) return { error: NOT_CONFIGURED };
  if (!user) return { error: "Liên kết đã hết hạn. Hãy yêu cầu đặt lại mật khẩu lần nữa." };
  const { error } = await supabase.auth.updateUser({ password: parsed.data });
  if (error) return { error: "Chưa đổi được mật khẩu. Hãy chọn mật khẩu khác với mật khẩu cũ." };
  redirect("/tai-khoan");
}

/** Đổi mật khẩu khi đang đăng nhập: kiểm tra mật khẩu hiện tại trước khi đặt mật khẩu mới. */
export async function changePassword(_prev: FormState, form: FormData): Promise<FormState> {
  if (!(await rateLimit("change-password", 5, 60_000))) return { error: TOO_MANY };
  const current = z.string().min(1, "Nhập mật khẩu hiện tại.").safeParse(form.get("current_password"));
  if (!current.success) return firstError(current.error);
  const next = password.safeParse(form.get("password"));
  if (!next.success) return firstError(next.error);
  if (form.get("password_confirm") !== next.data) return { error: "Hai lần nhập mật khẩu mới chưa khớp." };
  if (next.data === current.data) return { error: "Mật khẩu mới cần khác mật khẩu hiện tại." };
  const { supabase, user } = await getSession();
  if (!supabase) return { error: NOT_CONFIGURED };
  if (!user?.email) return { error: "Bạn cần đăng nhập." };
  const check = await supabase.auth.signInWithPassword({ email: user.email, password: current.data });
  if (check.error) return { error: "Mật khẩu hiện tại chưa đúng." };
  const { error } = await supabase.auth.updateUser({ password: next.data });
  if (error) return { error: error.code === "same_password" ? "Mật khẩu mới cần khác mật khẩu hiện tại." : "Chưa đổi được mật khẩu. Vui lòng thử lại." };
  return { success: "Đã đổi mật khẩu. Lần đăng nhập sau hãy dùng mật khẩu mới." };
}

/** Thu hồi phiên và xóa cookie. Trình duyệt tự chuyển trang (useSignOut) để header cập nhật ngay. */
export async function signOut() {
  const supabase = await getServerClient();
  await supabase?.auth.signOut();
  revalidatePath("/", "layout");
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
