"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { requestPasswordReset, signIn, signUp, updatePassword, type FormState } from "../actions";

type Mode = "sign-in" | "sign-up" | "forgot" | "reset";
const ACTIONS: Record<Mode, (p: FormState, f: FormData) => Promise<FormState>> = { "sign-in": signIn, "sign-up": signUp, forgot: requestPasswordReset, reset: updatePassword };
const SUBMIT: Record<Mode, string> = { "sign-in": "Đăng nhập", "sign-up": "Tạo tài khoản", forgot: "Gửi liên kết đặt lại", reset: "Đổi mật khẩu" };

export const MAIL_HINT = "Không thấy thư? Hãy xem cả mục Quảng cáo (Promotions) và Thư rác (Spam) trong hộp thư.";

export function FormMessage({ state, mailHint = false }: { state: FormState; mailHint?: boolean }) {
  if (state.error) return <p role="alert" className="text-danger">{state.error}</p>;
  if (state.success) return (
    <div role="status" className="space-y-2 border-l-2 border-gold pl-4">
      <p className="text-ink">{state.success}</p>
      {mailHint && <p className="text-sm text-soft">{MAIL_HINT}</p>}
    </div>
  );
  return null;
}

export function AuthForm({ mode, next }: { mode: Mode; next?: string }) {
  const [state, action, pending] = useActionState(ACTIONS[mode], {});
  return (
    <form action={action} className="space-y-5">
      {next && <input type="hidden" name="tiep" value={next} />}
      {mode !== "reset" && <TextField label="Email" name="email" type="email" autoComplete="email" required />}
      {mode !== "forgot" && (
        <PasswordField label={mode === "reset" ? "Mật khẩu mới" : "Mật khẩu"} name="password" required minLength={mode === "sign-in" ? 1 : 8} maxLength={72} autoComplete={mode === "sign-in" ? "current-password" : "new-password"} hint={mode === "sign-in" ? undefined : "Ít nhất 8 ký tự."} />
      )}
      {(mode === "sign-up" || mode === "reset") && (
        <PasswordField label={mode === "reset" ? "Nhập lại mật khẩu mới" : "Nhập lại mật khẩu"} name="password_confirm" required minLength={8} maxLength={72} autoComplete="new-password" />
      )}
      {mode === "sign-up" && (
        <label className="flex gap-3 text-sm text-soft">
          <input type="checkbox" name="consent" required className="mt-0.5 size-5 shrink-0 accent-gold" />
          <span>Tôi đồng ý với <Link href="/dieu-khoan" className="underline underline-offset-2">Điều khoản sử dụng</Link> và <Link href="/chinh-sach-bao-mat" className="underline underline-offset-2">Chính sách bảo mật</Link>.</span>
        </label>
      )}
      <FormMessage state={state} mailHint={mode === "sign-up" || mode === "forgot"} />
      <Button type="submit" className="w-full" disabled={pending}>{pending ? "Đang xử lý…" : SUBMIT[mode]}</Button>
      <div className="flex flex-wrap justify-between gap-2 text-sm text-soft">
        {mode === "sign-in" && <><Link href="/dang-ky" className="underline underline-offset-4">Tạo tài khoản</Link><Link href="/quen-mat-khau" className="underline underline-offset-4">Quên mật khẩu</Link></>}
        {(mode === "sign-up" || mode === "forgot") && <Link href="/dang-nhap" className="underline underline-offset-4">Đã có tài khoản, đăng nhập</Link>}
      </div>
    </form>
  );
}
