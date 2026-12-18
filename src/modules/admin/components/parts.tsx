import Link from "next/link";
import type { ReactNode } from "react";
import type { AdminOrderRow } from "@/types/database.types";
import { fmtDateTime, fmtMoney, ORDER_STATUS, packageName } from "../format";
import { RecheckOrderButton, TestOrderToggle } from "./forms";

export function StatCard({ label, value, note }: { label: string; value: ReactNode; note?: string }) {
  return (
    <div className="rounded-sm border border-line/70 bg-umber/50 p-5">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="mt-1 font-display text-3xl text-gold-soft">{value}</dd>
      {note && <dd className="mt-1 text-sm text-soft">{note}</dd>}
    </div>
  );
}

/** Bảng cuộn ngang được trên màn hình hẹp. */
export function TableWrap({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-sm border border-line/70" role="region" aria-label={label} tabIndex={0}>
      <table className="w-full min-w-[44rem] text-left text-sm [&_td]:px-4 [&_td]:py-3 [&_td]:align-top [&_th]:px-4 [&_th]:py-3 [&_th]:font-medium [&_th]:text-muted [&_tbody_tr]:border-t [&_tbody_tr]:border-line/50">
        {children}
      </table>
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-sm border border-line/70 bg-umber/50 p-5 text-soft">{children}</p>;
}

/** Phân trang qua tham số ?trang=, giữ nguyên các tham số lọc khác. */
export function Pagination({ path, page, total, pageSize, params }: { path: string; page: number; total: number; pageSize: number; params: Record<string, string> }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (pages <= 1) return null;
  const href = (p: number) => {
    const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v));
    if (p > 1) q.set("trang", String(p));
    const s = q.toString();
    return s ? `${path}?${s}` : path;
  };
  const link = "rounded-sm border border-line px-3.5 py-2 text-sm text-soft hover:border-gold hover:text-ink";
  return (
    <nav aria-label="Phân trang" className="mt-6 flex items-center justify-between gap-4">
      {page > 1 ? <Link href={href(page - 1)} className={link}>← Trang trước</Link> : <span />}
      <span className="text-sm text-muted">Trang {page}/{pages}</span>
      {page < pages ? <Link href={href(page + 1)} className={link}>Trang sau →</Link> : <span />}
    </nav>
  );
}

export function OrdersTable({ rows, showUser = true }: { rows: AdminOrderRow[]; showUser?: boolean }) {
  return (
    <TableWrap label="Đơn thanh toán">
      <thead>
        <tr>
          <th scope="col">Mã đơn</th>
          {showUser && <th scope="col">Người mua</th>}
          <th scope="col">Gói</th>
          <th scope="col">Số tiền</th>
          <th scope="col">Trạng thái</th>
          <th scope="col">Tạo lúc</th>
          <th scope="col">Thanh toán lúc</th>
          <th scope="col">Không tính</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((o) => {
          const st = ORDER_STATUS[o.status];
          return (
            <tr key={o.order_code}>
              <td className="font-mono text-xs text-soft">KTT{o.order_code}</td>
              {showUser && <td><Link href={`/admin/nguoi-dung/${o.user_id}`} className="text-ink underline-offset-4 hover:underline">{o.email ?? "(tài khoản đã xóa)"}</Link></td>}
              <td>{packageName(o.package)}</td>
              <td className="whitespace-nowrap">{fmtMoney(o.amount)}</td>
              <td>
                <span className={st?.className}>{st?.label ?? o.status}</span>
                {o.status === "pending" && <div className="mt-2"><RecheckOrderButton orderCode={o.order_code} /></div>}
              </td>
              <td className="whitespace-nowrap text-soft">{fmtDateTime(o.created_at)}</td>
              <td className="whitespace-nowrap text-soft">{fmtDateTime(o.paid_at)}</td>
              <td>
                <TestOrderToggle key={String(o.is_test)} orderCode={o.order_code} test={!!o.is_test} />
                {o.is_internal && <span className="mt-1.5 inline-block rounded-sm bg-line/40 px-1.5 py-0.5 text-xs text-soft">Tài khoản nội bộ</span>}
              </td>
            </tr>
          );
        })}
      </tbody>
    </TableWrap>
  );
}

const ACTION_LABEL: Record<string, string> = { credits: "Chỉnh lượt", unlimited: "Gói tháng", grant_admin: "Thêm quản trị viên", revoke_admin: "Gỡ quyền quản trị", internal: "Tài khoản nội bộ", test_order: "Đơn test" };

type AuditRow = { id: string; admin_email: string | null; target_user_id?: string | null; target_email?: string | null; action: string; detail: unknown; note: string | null; created_at: string };

function describe(action: string, detail: unknown) {
  const d = (detail ?? {}) as Record<string, unknown>;
  if (action === "credits") {
    const delta = Number(d.delta);
    return `${delta > 0 ? "+" : ""}${delta} lượt (còn ${d.balance})`;
  }
  if (action === "internal") return d.internal ? "Đánh dấu" : "Bỏ đánh dấu";
  if (action === "test_order") return `${d.test ? "Đánh dấu" : "Bỏ đánh dấu"} KTT${d.order_code}`;
  if (action === "unlimited") return Number(d.days) === 0 ? "Hủy gói tháng" : `+${d.days} ngày, hạn mới ${fmtDateTime(d.after as string | null)}`;
  return "";
}

export function AuditTable({ rows, showTarget = false }: { rows: AuditRow[]; showTarget?: boolean }) {
  return (
    <TableWrap label="Nhật ký quản trị">
      <thead>
        <tr>
          <th scope="col">Lúc</th>
          <th scope="col">Quản trị viên</th>
          {showTarget && <th scope="col">Người dùng</th>}
          <th scope="col">Thao tác</th>
          <th scope="col">Lý do</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            <td className="whitespace-nowrap text-soft">{fmtDateTime(r.created_at)}</td>
            <td>{r.admin_email ?? "—"}</td>
            {showTarget && <td>{r.target_user_id ? <Link href={`/admin/nguoi-dung/${r.target_user_id}`} className="underline-offset-4 hover:underline">{r.target_email}</Link> : (r.target_email ?? "—")}</td>}
            <td><span className="text-ink">{ACTION_LABEL[r.action] ?? r.action}</span> <span className="text-soft">{describe(r.action, r.detail)}</span></td>
            <td className="text-soft">{r.note ?? "—"}</td>
          </tr>
        ))}
      </tbody>
    </TableWrap>
  );
}
