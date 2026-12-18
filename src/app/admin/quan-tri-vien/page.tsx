import Link from "next/link";
import { NotConfigured } from "@/components/shared/not-configured";
import { pageMeta } from "@/config/site";
import { GrantAdminForm, RevokeAdminButton } from "@/modules/admin/components/forms";
import { TableWrap } from "@/modules/admin/components/parts";
import { fmtDateTime } from "@/modules/admin/format";
import { requireAdmin } from "@/modules/admin/server/guard";
import { listAdmins } from "@/modules/admin/server/queries";

export const metadata = pageMeta("Quản trị viên", "Quản lý quản trị viên.", "/admin/quan-tri-vien", false);

export default async function AdminAdmins() {
  const admin = await requireAdmin("/admin/quan-tri-vien");
  if (!admin) return <NotConfigured />;
  const admins = await listAdmins(admin.db);
  return (
    <div className="space-y-12">
      <section aria-labelledby="ds-qtv">
        <h2 id="ds-qtv" className="mb-2 text-2xl">Danh sách quản trị viên</h2>
        <p className="mb-4 max-w-prose text-sm text-soft">Quản trị viên xem được email, số lượt, gói tháng và lịch sử thanh toán của mọi người dùng, và chỉnh được lượt. Không ai tự gỡ quyền của chính mình được, nên luôn còn ít nhất một quản trị viên.</p>
        <TableWrap label="Danh sách quản trị viên">
          <thead>
            <tr><th scope="col">Email</th><th scope="col">Thêm lúc</th><th scope="col">Người thêm</th><th scope="col"><span className="sr-only">Thao tác</span></th></tr>
          </thead>
          <tbody>
            {admins.map((a) => (
              <tr key={a.user_id}>
                <td><Link href={`/admin/nguoi-dung/${a.user_id}`} className="text-ink underline-offset-4 hover:underline">{a.email}</Link>{a.user_id === admin.user.id && <span className="ml-2 text-xs text-muted">(bạn)</span>}</td>
                <td className="whitespace-nowrap text-soft">{fmtDateTime(a.created_at)}</td>
                <td className="text-soft">{a.created_by_email ?? "Mặc định"}</td>
                <td>{a.user_id !== admin.user.id && <RevokeAdminButton userId={a.user_id} email={a.email} />}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </section>
      <section aria-labelledby="them-qtv" className="max-w-xl rounded-sm border border-line/70 p-6">
        <h2 id="them-qtv" className="mb-5 text-2xl">Thêm quản trị viên</h2>
        <GrantAdminForm />
      </section>
    </div>
  );
}
