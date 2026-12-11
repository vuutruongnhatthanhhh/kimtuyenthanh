"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { requestAccountDeletion, signOut, updateDisplayName } from "../actions";
import { FormMessage } from "./auth-form";

export function AccountSettings({ email, displayName }: { email: string; displayName: string }) {
  const [nameState, saveName, savingName] = useActionState(updateDisplayName, {});
  const [deleteState, requestDelete, deleting] = useActionState(requestAccountDeletion, {});
  return (
    <div className="max-w-xl space-y-14">
      <form action={saveName} className="space-y-4">
        <p className="text-soft">Đăng nhập bằng <span className="text-ink">{email}</span></p>
        <TextField label="Tên hiển thị" name="display_name" defaultValue={displayName} maxLength={60} />
        <FormMessage state={nameState} />
        <Button type="submit" disabled={savingName}>Lưu tên</Button>
      </form>
      <form action={signOut}><Button variant="outline">Đăng xuất</Button></form>
      <form action={requestDelete} className="space-y-4 border-t border-danger/40 pt-8">
        <h2 className="text-2xl">Xóa dữ liệu và tài khoản</h2>
        <p className="text-soft">Mọi hồ sơ ngày sinh, lá số và báo cáo bị xóa ngay và không khôi phục được. Tài khoản đăng nhập được xóa sau khi chúng tôi xử lý yêu cầu.</p>
        <TextField label="Nhập chữ XÓA để xác nhận" name="confirm" autoComplete="off" />
        <FormMessage state={deleteState} />
        <Button variant="danger" type="submit" disabled={deleting}>Xóa dữ liệu và yêu cầu xóa tài khoản</Button>
      </form>
    </div>
  );
}
