"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { changePassword, updateDisplayName } from "../actions";
import { FormMessage } from "./auth-form";

/** hasPassword: tài khoản tạo bằng email + mật khẩu. Tài khoản chỉ đăng nhập bằng Google thì không có mật khẩu hiện tại để đổi. */
export function AccountSettings({ email, displayName, hasPassword = true }: { email: string; displayName: string; hasPassword?: boolean }) {
  const [nameState, saveName, savingName] = useActionState(updateDisplayName, {});
  const [passwordState, savePassword, savingPassword] = useActionState(changePassword, {});
  return (
    <div className="max-w-xl space-y-14">
      <form action={saveName} className="space-y-4">
        <TextField label="Tên hiển thị" name="display_name" defaultValue={displayName} maxLength={60} />
        <FormMessage state={nameState} />
        <Button type="submit" disabled={savingName}>Lưu tên</Button>
      </form>
      {hasPassword ? (
        <form action={savePassword} className="space-y-4 border-t border-line/70 pt-8">
          <h2 className="text-2xl">Đổi mật khẩu</h2>
          <input type="email" name="email" value={email} autoComplete="username" readOnly hidden />
          <PasswordField label="Mật khẩu hiện tại" name="current_password" autoComplete="current-password" required />
          <PasswordField label="Mật khẩu mới" name="password" autoComplete="new-password" minLength={8} maxLength={72} hint="Ít nhất 8 ký tự." required />
          <PasswordField label="Nhập lại mật khẩu mới" name="password_confirm" autoComplete="new-password" minLength={8} maxLength={72} required />
          <FormMessage state={passwordState} />
          <Button type="submit" disabled={savingPassword}>{savingPassword ? "Đang đổi…" : "Đổi mật khẩu"}</Button>
          <p className="text-sm text-muted">Quên mật khẩu hiện tại? Dùng <Link href="/quen-mat-khau" className="underline underline-offset-2 hover:text-ink">Quên mật khẩu</Link> để nhận email đặt lại.</p>
        </form>
      ) : (
        <section className="space-y-3 border-t border-line/70 pt-8">
          <h2 className="text-2xl">Mật khẩu</h2>
          <p className="text-soft">Bạn đăng nhập bằng Google nên tài khoản chưa có mật khẩu riêng. Muốn đăng nhập bằng email và mật khẩu, hãy dùng <Link href="/quen-mat-khau" className="underline underline-offset-2 hover:text-ink">Quên mật khẩu</Link> để đặt mật khẩu qua email.</p>
        </section>
      )}
    </div>
  );
}
