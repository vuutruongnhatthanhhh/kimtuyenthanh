import Link from "next/link";
import { NotConfigured } from "@/components/shared/not-configured";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { Empty, OrdersTable, Pagination } from "@/modules/admin/components/parts";
import { ORDER_STATUS } from "@/modules/admin/format";
import { requireAdmin } from "@/modules/admin/server/guard";
import { listOrders, PAGE_SIZE, pageFrom, textFrom } from "@/modules/admin/server/queries";
import { cn } from "@/lib/utils";

export const metadata = pageMeta("Đơn thanh toán", "Lịch sử thanh toán.", "/admin/don-hang", false);

const FILTERS = [{ value: "", label: "Tất cả" }, ...Object.entries(ORDER_STATUS).map(([value, s]) => ({ value, label: s.label }))];

export default async function AdminOrders({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const admin = await requireAdmin("/admin/don-hang");
  if (!admin) return <NotConfigured />;
  const sp = await searchParams;
  const status = FILTERS.some((f) => f.value === textFrom(sp.tt)) ? textFrom(sp.tt) : "";
  const q = textFrom(sp.q).replace(/^KTT/i, "");
  const page = pageFrom(sp.trang);
  const result = await listOrders(admin.db, { status, search: q, page });
  const href = (tt: string) => { const p = new URLSearchParams(Object.entries({ tt, q }).filter(([, v]) => v)); const s = p.toString(); return s ? `/admin/don-hang?${s}` : "/admin/don-hang"; };
  return (
    <div>
      <nav aria-label="Lọc theo trạng thái" className="mb-4 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link key={f.value} href={href(f.value)} aria-current={f.value === status ? "page" : undefined} className={cn("rounded-sm border px-3 py-1.5 text-sm", f.value === status ? "border-gold text-gold-soft" : "border-line text-soft hover:border-gold/60 hover:text-ink")}>{f.label}</Link>
        ))}
      </nav>
      <form role="search" className="mb-6 flex flex-wrap items-end gap-3">
        {status && <input type="hidden" name="tt" value={status} />}
        <div className="min-w-0 flex-1">
          <label htmlFor="tim-don" className="mb-1.5 block text-sm font-medium text-soft">Tìm theo email hoặc mã đơn</label>
          <input id="tim-don" name="q" defaultValue={textFrom(sp.q)} placeholder="Vd: KTT1734… hoặc một phần email" className="h-12 w-full rounded-sm border border-line bg-deep/50 px-3.5 text-ink placeholder:text-muted hover:border-gold/50 focus:border-gold" />
        </div>
        <Button type="submit">Tìm</Button>
        {q && <Button asChild variant="ghost"><Link href={href(status).replace(/[?&]q=[^&]*/, "")}>Bỏ lọc</Link></Button>}
      </form>
      {!result ? <Empty>Chưa đọc được danh sách. Hãy kiểm tra migration quản trị đã chạy chưa.</Empty>
        : !result.rows.length ? <Empty>Không có đơn nào.</Empty>
        : (
          <>
            <p className="mb-3 text-sm text-muted">{result.total} đơn. Tích “Đơn test” cho đơn thử nghiệm: không tính vào Tổng quan, lượt đã cộng vẫn giữ nguyên.</p>
            <OrdersTable rows={result.rows} />
            <Pagination path="/admin/don-hang" page={page} total={result.total} pageSize={PAGE_SIZE} params={{ tt: status, q: textFrom(sp.q) }} />
          </>
        )}
    </div>
  );
}
