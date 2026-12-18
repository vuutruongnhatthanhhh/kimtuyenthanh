import { notFound } from "next/navigation";
import { NotConfigured } from "@/components/shared/not-configured";
import { pageMeta } from "@/config/site";
import { AdjustCreditsForm, InternalToggle, UnlimitedForm } from "@/modules/admin/components/forms";
import { AuditTable, Empty, OrdersTable, StatCard } from "@/modules/admin/components/parts";
import { fmtDateTime, fmtMoney, isUnlimitedActive } from "@/modules/admin/format";
import { requireAdmin } from "@/modules/admin/server/guard";
import { auditFor, getUser, listOrders, unlockStats } from "@/modules/admin/server/queries";
import { serviceBySlug } from "@/config/services";

export const metadata = pageMeta("Chi tiết người dùng", "Quản lý người dùng.", "/admin/nguoi-dung", false);

const MODULE_NAMES: Record<string, string> = { "van-phong": "Phong thủy văn phòng", "dat-ten-goi-y": "Gợi ý tên", "dat-ten-phan-tich": "Phân tích tên", "ngay-tot": "Chọn ngày tốt" };
const moduleName = (m: string) => MODULE_NAMES[m] ?? serviceBySlug(m)?.name ?? m;

export default async function AdminUser({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const admin = await requireAdmin(`/admin/nguoi-dung/${id}`);
  if (!admin) return <NotConfigured />;
  const user = await getUser(admin.db, id);
  if (!user) notFound();
  const [orders, unlocks, audit] = await Promise.all([listOrders(admin.db, { user: id, limit: 200 }), unlockStats(admin.db, id), auditFor(admin.db, id)]);
  const unlimited = isUnlimitedActive(user.unlimited_until);
  return (
    <div className="space-y-12">
      <header>
        <h2 className="break-all text-3xl">{user.email ?? "(không có email)"}</h2>
        <p className="mt-2 text-sm text-soft">
          Đăng ký {fmtDateTime(user.created_at)} · Đăng nhập gần nhất {fmtDateTime(user.last_sign_in_at)} · {user.email_confirmed_at ? "Đã xác minh email" : "Chưa xác minh email"}{user.is_admin && " · Quản trị viên"}
        </p>
        <div className="mt-3"><InternalToggle key={String(user.is_internal)} userId={user.id} email={user.email ?? user.id} internal={!!user.is_internal} /></div>
        <p className="mt-1 text-xs text-muted">Tài khoản nội bộ và mọi đơn của tài khoản đó không được tính vào Tổng quan.</p>
      </header>

      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Lượt còn lại" value={user.balance} />
        <StatCard label="Gói tháng" value={unlimited ? "Đang dùng" : "Không có"} note={unlimited ? `Đến ${fmtDateTime(user.unlimited_until)}` : user.unlimited_until ? `Đã hết hạn ${fmtDateTime(user.unlimited_until)}` : undefined} />
        <StatCard label="Đã thanh toán" value={fmtMoney(Number(user.paid_total))} note={`${user.paid_count} đơn`} />
        <StatCard label="Kết quả đã mở" value={user.unlock_count} />
      </dl>

      <div className="grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="chinh-luot" className="rounded-sm border border-line/70 p-6">
          <h3 id="chinh-luot" className="mb-5 text-2xl">Chỉnh lượt</h3>
          <AdjustCreditsForm userId={user.id} />
        </section>
        <section aria-labelledby="goi-thang" className="rounded-sm border border-line/70 p-6">
          <h3 id="goi-thang" className="mb-5 text-2xl">Gói tháng</h3>
          <UnlimitedForm userId={user.id} active={unlimited} />
        </section>
      </div>

      <section aria-labelledby="lich-su-don">
        <h3 id="lich-su-don" className="mb-4 text-2xl">Lịch sử thanh toán</h3>
        {orders?.rows.length ? <OrdersTable rows={orders.rows} showUser={false} /> : <Empty>Người này chưa có đơn nào.</Empty>}
      </section>

      <section aria-labelledby="da-mo">
        <h3 id="da-mo" className="mb-4 text-2xl">Kết quả đã mở theo công cụ</h3>
        {unlocks.length ? (
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {unlocks.map(([m, n]) => <li key={m} className="flex justify-between rounded-sm border border-line/70 px-4 py-2.5"><span>{moduleName(m)}</span><span className="text-gold-soft">{n}</span></li>)}
          </ul>
        ) : <Empty>Chưa mở kết quả nào.</Empty>}
      </section>

      <section aria-labelledby="nhat-ky-user">
        <h3 id="nhat-ky-user" className="mb-4 text-2xl">Nhật ký quản trị</h3>
        {audit.length ? <AuditTable rows={audit} /> : <Empty>Chưa có thao tác quản trị nào với người này.</Empty>}
      </section>
    </div>
  );
}
