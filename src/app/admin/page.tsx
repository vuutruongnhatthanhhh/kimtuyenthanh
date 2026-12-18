import Link from "next/link";
import { NotConfigured } from "@/components/shared/not-configured";
import { pageMeta } from "@/config/site";
import { AuditTable, Empty, OrdersTable, StatCard } from "@/modules/admin/components/parts";
import { fmtMoney } from "@/modules/admin/format";
import { requireAdmin } from "@/modules/admin/server/guard";
import { getStats, listOrders, recentAudit } from "@/modules/admin/server/queries";

export const metadata = pageMeta("Quản trị", "Trang quản trị Kim Tuyền Thanh.", "/admin", false);

export default async function AdminHome() {
  const admin = await requireAdmin("/admin");
  if (!admin) return <NotConfigured />;
  const [stats, orders, audit] = await Promise.all([getStats(admin.db), listOrders(admin.db, { limit: 10 }), recentAudit(admin.db)]);
  return (
    <div className="space-y-12">
      {stats && (
        <>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Người dùng" value={stats.users} />
          <StatCard label="Doanh thu đã nhận" value={fmtMoney(stats.paidTotal)} note={`${stats.paidCount} đơn đã thanh toán`} />
          <StatCard label="Gói tháng đang dùng" value={stats.activeUnlimited} />
          <StatCard label="Đơn chờ thanh toán" value={stats.pending} />
        </dl>
        <p className="-mt-8 text-sm text-muted">Không tính tài khoản nội bộ, đơn của tài khoản nội bộ và đơn test.</p>
        </>
      )}
      <section aria-labelledby="don-moi">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="don-moi" className="text-2xl">Đơn mới nhất</h2>
          <Link href="/admin/don-hang" className="text-sm text-soft underline underline-offset-4 hover:text-ink">Xem tất cả</Link>
        </div>
        {orders?.rows.length ? <OrdersTable rows={orders.rows} /> : <Empty>Chưa có đơn nào.</Empty>}
      </section>
      <section aria-labelledby="nhat-ky">
        <h2 id="nhat-ky" className="mb-4 text-2xl">Nhật ký quản trị gần đây</h2>
        {audit.length ? <AuditTable rows={audit} showTarget /> : <Empty>Chưa có thao tác nào.</Empty>}
      </section>
    </div>
  );
}
