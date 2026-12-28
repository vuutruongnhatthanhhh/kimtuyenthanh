import Link from "next/link";
import { NotConfigured } from "@/components/shared/not-configured";
import { pageMeta } from "@/config/site";
import { Empty, StatCard, TableWrap } from "@/modules/admin/components/parts";
import { moduleName } from "@/modules/admin/format";
import { requireAdmin } from "@/modules/admin/server/guard";
import { textFrom, unlockStatsByModule } from "@/modules/admin/server/queries";
import { UNLOCK_MODULES } from "@/modules/billing/plans";
import { cn } from "@/lib/utils";

export const metadata = pageMeta("Thống kê lượt mở", "Lượt mở kết quả theo từng module.", "/admin/thong-ke", false);

const PERIODS = [
  { value: "", days: null, label: "Tất cả" },
  { value: "1", days: 1, label: "Hôm nay" },
  { value: "7", days: 7, label: "7 ngày" },
  { value: "30", days: 30, label: "30 ngày" },
  { value: "90", days: 90, label: "90 ngày" },
] as const;

const fmt = (n: number) => n.toLocaleString("vi-VN");

export default async function AdminUnlockStats({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const admin = await requireAdmin("/admin/thong-ke");
  if (!admin) return <NotConfigured />;
  const raw = textFrom((await searchParams).ky);
  const period = PERIODS.find((p) => p.value === raw) ?? PERIODS[0];
  const stats = await unlockStatsByModule(admin.db, period.days);

  // Gộp với danh sách module để module chưa ai mở vẫn hiện (số 0). Nhiều lượt mở nhất xếp trước.
  const rows = stats && [
    ...stats,
    ...UNLOCK_MODULES.filter((m) => !stats.some((s) => s.module === m)).map((m) => ({ module: m, unlocks: 0, users: 0 })),
  ].sort((a, b) => b.unlocks - a.unlocks || b.users - a.users || moduleName(a.module).localeCompare(moduleName(b.module), "vi"));
  const total = rows?.reduce((s, r) => s + r.unlocks, 0) ?? 0;
  const max = rows?.[0]?.unlocks || 1;

  return (
    <div className="space-y-8">
      <nav aria-label="Khoảng thời gian" className="flex flex-wrap gap-2">
        {PERIODS.map((p) => (
          <Link key={p.value} href={p.value ? `/admin/thong-ke?ky=${p.value}` : "/admin/thong-ke"} aria-current={p === period ? "page" : undefined} className={cn("rounded-sm border px-3 py-1.5 text-sm", p === period ? "border-gold text-gold-soft" : "border-line text-soft hover:border-gold/60 hover:text-ink")}>{p.label}</Link>
        ))}
      </nav>

      {!rows ? (
        <Empty>Chưa đọc được số liệu. Hãy kiểm tra đã chạy migration 20261228000000_admin_unlock_stats.sql trên Supabase chưa.</Empty>
      ) : (
        <>
          <dl className="grid gap-4 sm:grid-cols-2">
            <StatCard label={`Tổng lượt mở kết quả (${period.label.toLowerCase()})`} value={fmt(total)} />
            <StatCard label="Module được mở nhiều nhất" value={rows[0].unlocks ? moduleName(rows[0].module) : "Chưa có"} note={rows[0].unlocks ? `${fmt(rows[0].unlocks)} lượt, ${fmt(rows[0].users)} người` : undefined} />
          </dl>
          <TableWrap label="Lượt mở theo module">
            <thead>
              <tr><th className="w-14">#</th><th>Module</th><th className="text-right">Lượt mở</th><th className="text-right">Số người mở</th><th className="w-[36%]">Tỉ lệ lượt mở</th></tr>
            </thead>
            <tbody>
              {rows.map((r, k) => (
                <tr key={r.module}>
                  <td className="text-muted">{k + 1}</td>
                  <td className="text-ink">{moduleName(r.module)}</td>
                  <td className="text-right font-medium tabular-nums text-gold-soft">{fmt(r.unlocks)}</td>
                  <td className="text-right tabular-nums text-soft">{fmt(r.users)}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-raised" aria-hidden="true">
                        <div className="h-full rounded-full bg-gold" style={{ width: `${(r.unlocks / max) * 100}%` }} />
                      </div>
                      <span className="w-12 text-right text-xs tabular-nums text-muted">{total ? `${Math.round((r.unlocks / total) * 100)}%` : "0%"}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
          <p className="text-sm text-muted">
            Lượt mở là số lần người dùng dùng lượt (hoặc gói tháng) để mở xem đầy đủ một kết quả; mở lại kết quả đã mở thì không tính thêm.
            Số người mở là số tài khoản khác nhau đã mở module đó. Không tính tài khoản nội bộ. Trang này chỉ hiện con số tổng, không hiện ai đã mở module nào.
          </p>
        </>
      )}
    </div>
  );
}
