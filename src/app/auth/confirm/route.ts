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
  return NextResponse.redirect(new URL(ok ? safePath(q.get("tiep")) : "/dang-nhap?loi=lien-ket", SITE.url));
}
