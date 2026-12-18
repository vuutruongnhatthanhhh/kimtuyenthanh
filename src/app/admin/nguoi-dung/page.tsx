import Link from "next/link";
import { NotConfigured } from "@/components/shared/not-configured";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { InternalToggle } from "@/modules/admin/components/forms";
import { Empty, Pagination, TableWrap } from "@/modules/admin/components/parts";
import { fmtDateTime, fmtMoney, isUnlimitedActive } from "@/modules/admin/format";
import { requireAdmin } from "@/modules/admin/server/guard";
import { listUsers, PAGE_SIZE, pageFrom, textFrom } from "@/modules/admin/server/queries";

export const metadata = pageMeta("Người dùng", "Quản lý người dùng.", "/admin/nguoi-dung", false);

export default async function AdminUsers({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const admin = await requireAdmin("/admin/nguoi-dung");
  if (!admin) return <NotConfigured />;
  const sp = await searchParams;
  const q = textFrom(sp.q);
  const page = pageFrom(sp.trang);
  const result = await listUsers(admin.db, q, page);
  return (
    <div>
      <form role="search" className="mb-6 flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-1">
          <label htmlFor="tim-email" className="mb-1.5 block text-sm font-medium text-soft">Tìm theo email</label>
          <input id="tim-email" name="q" defaultValue={q} placeholder="Một phần email" className="h-12 w-full rounded-sm border border-line bg-deep/50 px-3.5 text-ink placeholder:text-muted hover:border-gold/50 focus:border-gold" />
        </div>
        <Button type="submit">Tìm</Button>
        {q && <Button asChild variant="ghost"><Link href="/admin/nguoi-dung">Bỏ lọc</Link></Button>}
      </form>
      {!result ? <Empty>Chưa đọc được danh sách. Hãy kiểm tra migration quản trị đã chạy chưa.</Empty>
        : !result.rows.length ? <Empty>{q ? "Không có email nào khớp." : "Chưa có người dùng."}</Empty>
        : (
          <>
            <p className="mb-3 text-sm text-muted">{result.total} người dùng{q && ` khớp “${q}”`}. Tích “Nội bộ” cho tài khoản của mình hoặc tài khoản test: không tính vào Tổng quan.</p>
            <TableWrap label="Danh sách người dùng">
              <thead>
                <tr>
                  <th scope="col">Email</th>
                  <th scope="col">Lượt</th>
                  <th scope="col">Gói tháng</th>
                  <th scope="col">Đã trả</th>
                  <th scope="col">Đã mở</th>
                  <th scope="col">Đăng ký</th>
                  <th scope="col">Đăng nhập gần nhất</th>
                  <th scope="col">Không tính</th>
                </tr>
              </thead>
              <tbody>
                {result.rows.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <Link href={`/admin/nguoi-dung/${u.id}`} className="text-ink underline-offset-4 hover:underline">{u.email ?? "(không có email)"}</Link>
                      <div className="mt-1 flex flex-wrap gap-1.5 text-xs">
                        {u.is_admin && <span className="rounded-sm bg-gold/15 px-1.5 py-0.5 text-gold-soft">Quản trị</span>}
                        {!u.email_confirmed_at && <span className="rounded-sm bg-line/40 px-1.5 py-0.5 text-soft">Chưa xác minh</span>}
                      </div>
                    </td>
                    <td>{u.balance}</td>
                    <td className="whitespace-nowrap">{isUnlimitedActive(u.unlimited_until) ? <span className="text-moc">đến {fmtDateTime(u.unlimited_until)}</span> : <span className="text-muted">—</span>}</td>
                    <td className="whitespace-nowrap">{u.paid_count ? `${fmtMoney(Number(u.paid_total))} (${u.paid_count} đơn)` : <span className="text-muted">—</span>}</td>
                    <td>{u.unlock_count}</td>
                    <td className="whitespace-nowrap text-soft">{fmtDateTime(u.created_at)}</td>
                    <td className="whitespace-nowrap text-soft">{fmtDateTime(u.last_sign_in_at)}</td>
                    <td><InternalToggle key={String(u.is_internal)} userId={u.id} email={u.email ?? u.id} internal={!!u.is_internal} /></td>
                  </tr>
                ))}
              </tbody>
            </TableWrap>
            <Pagination path="/admin/nguoi-dung" page={page} total={result.total} pageSize={PAGE_SIZE} params={{ q }} />
          </>
        )}
    </div>
  );
}
