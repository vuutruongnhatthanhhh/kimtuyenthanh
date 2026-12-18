"use client";

import { useActionState, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { SegmentField, SelectField, TextField } from "@/components/ui/field";
import { FormMessage } from "@/modules/account/components/auth-form";
import { adjustCredits, grantAdmin, recheckOrder, revokeAdmin, setInternal, setOrderTest, setUnlimited } from "../actions";

export function AdjustCreditsForm({ userId }: { userId: string }) {
  const [state, action, pending] = useActionState(adjustCredits, {});
  const [mode, setMode] = useState("cong");
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="user" value={userId} />
      <SegmentField legend="Thao tác" name="mode" current={mode} onChange={(e) => setMode(e.target.value)} options={[{ value: "cong", label: "Cộng lượt" }, { value: "tru", label: "Trừ lượt" }]} />
      <TextField label="Số lượt" name="amount" type="number" inputMode="numeric" min={1} max={10000} step={1} required />
      <TextField label="Lý do" name="note" maxLength={300} placeholder="Vd: bù đơn KTT… bị lỗi" hint="Được ghi vào nhật ký quản trị." required />
      <FormMessage state={state} />
      <Button type="submit" variant={mode === "tru" ? "danger" : "gold"} disabled={pending}>{pending ? "Đang lưu…" : mode === "tru" ? "Trừ lượt" : "Cộng lượt"}</Button>
    </form>
  );
}

export function UnlimitedForm({ userId, active }: { userId: string; active: boolean }) {
  const [state, action, pending] = useActionState(setUnlimited, {});
  const [days, setDays] = useState("30");
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="user" value={userId} />
      <SelectField label="Thao tác" name="days" value={days} onChange={(e) => setDays(e.target.value)}>
        <option value="30">Gia hạn thêm 30 ngày</option>
        <option value="7">Gia hạn thêm 7 ngày</option>
        <option value="90">Gia hạn thêm 90 ngày</option>
        <option value="365">Gia hạn thêm 365 ngày</option>
        {active && <option value="0">Hủy gói tháng ngay</option>}
      </SelectField>
      <TextField label="Lý do" name="note" maxLength={300} hint={active ? "Gia hạn cộng nối tiếp vào hạn hiện tại." : "Tính từ bây giờ."} required />
      <FormMessage state={state} />
      <Button type="submit" variant={days === "0" ? "danger" : "gold"} disabled={pending}>{pending ? "Đang lưu…" : days === "0" ? "Hủy gói tháng" : "Gia hạn gói tháng"}</Button>
    </form>
  );
}

export function GrantAdminForm() {
  const [state, action, pending] = useActionState(grantAdmin, {});
  return (
    <form action={action} className="space-y-4">
      <TextField label="Email của tài khoản" name="email" type="email" autoComplete="off" hint="Người này phải đăng ký tài khoản trên website trước." required />
      <FormMessage state={state} />
      <Button type="submit" disabled={pending}>{pending ? "Đang thêm…" : "Thêm quản trị viên"}</Button>
    </form>
  );
}

/** Gỡ quyền hai bước để tránh bấm nhầm. */
export function RevokeAdminButton({ userId, email }: { userId: string; email: string }) {
  const [state, action, pending] = useActionState(revokeAdmin, {});
  const [asking, setAsking] = useState(false);
  return (
    <div className="space-y-2">
      {asking ? (
        <form action={action} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="user" value={userId} />
          <Button variant="danger" size="sm" disabled={pending}>{pending ? "Đang gỡ…" : "Gỡ quyền"}</Button>
          <Button variant="ghost" size="sm" type="button" onClick={() => setAsking(false)}>Giữ lại</Button>
        </form>
      ) : (
        <Button variant="ghost" size="sm" onClick={() => setAsking(true)} aria-label={`Gỡ quyền quản trị của ${email}`}>Gỡ quyền</Button>
      )}
      <FormMessage state={state} />
    </div>
  );
}

export function RecheckOrderButton({ orderCode }: { orderCode: number }) {
  const [state, action, pending] = useActionState(recheckOrder, {});
  return (
    <form action={action} className="space-y-2">
      <input type="hidden" name="order" value={orderCode} />
      <Button variant="outline" size="sm" disabled={pending}>{pending ? "Đang kiểm tra…" : "Kiểm tra lại"}</Button>
      <FormMessage state={state} />
    </form>
  );
}

/** Ô tích lưu ngay khi bấm. Lỗi thì trả ô về trạng thái cũ và hiện thông báo. */
function FlagCheckbox({ action, name, value, checked, label, srLabel }: { action: typeof setInternal; name: string; value: string; checked: boolean; label: string; srLabel: string }) {
  const [state, run, pending] = useActionState(action, {});
  const [, startTransition] = useTransition();
  const [on, setOn] = useState(checked);
  const shown = state.error ? checked : on;
  return (
    <div>
      <label className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap text-sm text-soft">
        <input
          type="checkbox"
          checked={shown}
          disabled={pending}
          onChange={(e) => {
            const fd = new FormData();
            fd.set(name, value);
            fd.set("on", e.target.checked ? "1" : "0");
            setOn(e.target.checked);
            startTransition(() => run(fd));
          }}
          className="size-4 accent-gold"
          aria-label={srLabel}
        />
        <span aria-hidden="true">{label}</span>
      </label>
      {state.error && <p role="alert" className="mt-1 text-xs text-danger">{state.error}</p>}
    </div>
  );
}

export function InternalToggle({ userId, email, internal }: { userId: string; email: string; internal: boolean }) {
  return <FlagCheckbox action={setInternal} name="user" value={userId} checked={internal} label="Nội bộ" srLabel={`Tài khoản nội bộ: ${email}`} />;
}

export function TestOrderToggle({ orderCode, test }: { orderCode: number; test: boolean }) {
  return <FlagCheckbox action={setOrderTest} name="order" value={String(orderCode)} checked={test} label="Đơn test" srLabel={`Đơn test KTT${orderCode}`} />;
}
