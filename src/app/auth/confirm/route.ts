import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { SITE } from "@/config/site";
import { getServerClient } from "@/lib/supabase/server";
import { safePath } from "@/modules/account/safe-path";

/** Nhận liên kết xác minh email và đặt lại mật khẩu (cả hai kiểu code và token_hash). */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const supabase = await getServerClient();
  const code = q.get("code");
  const tokenHash = q.get("token_hash");
  const type = q.get("type") as EmailOtpType | null;
  let ok = false;
  if (supabase && code) ok = !(await supabase.auth.exchangeCodeForSession(code)).error;
  else if (supabase && tokenHash && type) ok = !(await supabase.auth.verifyOtp({ type, token_hash: tokenHash })).error;
  const res = NextResponse.redirect(new URL(ok ? safePath(q.get("tiep")) : "/dang-nhap?loi=lien-ket", SITE.url));
  // Tài khoản mới vừa xác minh email xong: đánh dấu để Meta Pixel (nếu người dùng đã đồng ý) ghi CompleteRegistration
  // một lần. Cookie chỉ chứa số 1, không có email hay mã tài khoản; tự hết hạn sau một ngày.
  if (ok && type === "signup") {
    res.cookies.set("ktt_reg", "1", { maxAge: 86_400, path: "/", sameSite: "lax", secure: SITE.url.startsWith("https://"), httpOnly: false });
  }
  return res;
}
