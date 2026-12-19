import type { EmailOtpType, User } from "@supabase/supabase-js";
import { after, NextResponse, type NextRequest } from "next/server";
import { SITE } from "@/config/site";
import { notifyAdmin, vnTime } from "@/lib/notify/telegram";
import { getServerClient } from "@/lib/supabase/server";
import { safePath } from "@/modules/account/safe-path";

/** Tài khoản vừa được tạo trong 2 phút qua (đăng nhập Google lần đầu). Tài khoản cũ liên kết thêm Google thì không tính. */
const justCreated = (user: User | null | undefined) => !!user && Date.now() - Date.parse(user.created_at) < 2 * 60_000;

/**
 * Nhận liên kết xác minh email, đặt lại mật khẩu (token_hash) và kết quả đăng nhập Google (code).
 * Google báo lỗi hoặc người dùng bấm hủy thì quay về trang đăng nhập kèm thông báo.
 */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const supabase = await getServerClient();
  const code = q.get("code");
  const tokenHash = q.get("token_hash");
  const type = q.get("type") as EmailOtpType | null;
  let ok = false;
  let newGoogleUser: User | null = null;
  let confirmedEmailUser: User | null = null;
  if (supabase && code) {
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    ok = !error;
    if (ok && data.user?.app_metadata?.provider === "google" && justCreated(data.user)) newGoogleUser = data.user;
  } else if (supabase && tokenHash && type) {
    const { data, error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    ok = !error;
    // Liên kết xác minh chỉ dùng được một lần, nên mỗi tài khoản chỉ báo một lần.
    if (ok && type === "signup") confirmedEmailUser = data.user;
  }
  const failed = q.get("error") || code ? "/dang-nhap?loi=google" : "/dang-nhap?loi=lien-ket";
  const res = NextResponse.redirect(new URL(ok ? safePath(q.get("tiep")) : failed, SITE.url));

  // Báo Telegram chỉ khi đăng ký đã hoàn tất: xác minh email xong, hoặc đăng nhập Google lần đầu.
  const registered = newGoogleUser ?? confirmedEmailUser;
  if (registered) {
    const email = registered.email ?? registered.id;
    const via = newGoogleUser ? " (Google)" : "";
    after(() => notifyAdmin([`🆕 ${SITE.name}: người dùng mới đăng ký${via}`, `Email: ${email}`, `Lúc: ${vnTime()}`]));
  }
  // Tài khoản mới (xác minh email xong, hoặc đăng nhập Google lần đầu): đánh dấu để Meta Pixel (nếu người dùng đã đồng ý)
  // ghi CompleteRegistration một lần. Cookie chỉ chứa số 1, không có email hay mã tài khoản; tự hết hạn sau một ngày.
  if (ok && (type === "signup" || newGoogleUser)) {
    res.cookies.set("ktt_reg", "1", { maxAge: 86_400, path: "/", sameSite: "lax", secure: SITE.url.startsWith("https://"), httpOnly: false });
  }
  return res;
}
