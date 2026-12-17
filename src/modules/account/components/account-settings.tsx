"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { clearSessionResults } from "@/lib/session-result";
import { TextField } from "@/components/ui/field";
import { PasswordField } from "@/components/ui/password-field";
import { changePassword, requestAccountDeletion, signOut, updateDisplayName } from "../actions";
import { FormMessage } from "./auth-form";

export function AccountSettings({ email, displayName }: { email: string; displayName: string }) {
  const [nameState, saveName, savingName] = useActionState(updateDisplayName, {});
  const [passwordState, savePassword, savingPassword] = useActionState(changePassword, {});
  const [deleteState, requestDelete, deleting] = useActionState(requestAccountDeletion, {});
  return (
    <div className="max-w-xl space-y-14">
      <form action={saveName} className="space-y-4">
        <p className="text-soft">Đăng nhập bằng <span className="text-ink">{email}</span></p>
        <TextField label="Tên hiển thị" name="display_name" defaultValue={displayName} maxLength={60} />
        <FormMessage state={nameState} />
        <Button type="submit" disabled={savingName}>Lưu tên</Button>
      </form>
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
      <form action={signOut} onSubmit={clearSessionResults}><Button variant="outline">Đăng xuất</Button></form>
      <form action={requestDelete} className="space-y-4 border-t border-danger/40 pt-8">
        <h2 className="text-2xl">Xóa dữ liệu và tài khoản</h2>
        <p className="text-soft">Mọi hồ sơ và dữ liệu đã lưu bị xóa ngay và không khôi phục được. Tài khoản đăng nhập được xóa sau khi chúng tôi xử lý yêu cầu.</p>
        <TextField label="Nhập chữ XÓA để xác nhận" name="confirm" autoComplete="off" />
        <FormMessage state={deleteState} />
        <Button variant="danger" type="submit" disabled={deleting}>Xóa dữ liệu và yêu cầu xóa tài khoản</Button>
      </form>
    </div>
  );
}
