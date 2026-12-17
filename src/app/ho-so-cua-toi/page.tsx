import { Plus } from "lucide-react";
import Link from "next/link";
import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import { BirthLine, RelationTag, SummaryChips } from "@/modules/ho-so/components/profile-summary";
import { SavedChartList } from "@/modules/ho-so/components/saved-chart-list";
import { listChartsOf, listProfiles } from "@/modules/ho-so/repositories/profiles";

export const metadata = pageMeta("Hồ sơ của tôi", "Hồ sơ của bạn và người thân, mở nhanh mọi công cụ.", "/ho-so-cua-toi", false);
export const dynamic = "force-dynamic";

export default async function ProfilesPage() {
  const session = await requireSession("/ho-so-cua-toi");
  if (!session) return <Page title="Hồ sơ của tôi"><NotConfigured /></Page>;
  const [profiles, orphans] = await Promise.all([listProfiles(session.supabase), listChartsOf(session.supabase, null)]);
  return (
    <Page title="Hồ sơ của tôi" lead="Lưu ngày giờ sinh của bạn và người thân một lần, rồi mở Tử Vi, Bát Tự, Thần số học, phong thủy… cho từng người mà không phải nhập lại.">
      <Button asChild><Link href="/ho-so-cua-toi/them"><Plus className="size-4" aria-hidden="true" />Thêm hồ sơ</Link></Button>

      {profiles.length === 0 ? (
        <p className="mt-8 max-w-prose text-soft">Chưa có hồ sơ nào. Thêm hồ sơ đầu tiên cho chính bạn, sau đó thêm vợ hoặc chồng, con, bố mẹ khi cần.</p>
      ) : (
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {profiles.map((p) => (
            <li key={p.id}>
              <Link href={`/ho-so-cua-toi/${p.id}`} className="group block h-full rounded-sm border border-line/70 bg-umber/40 p-5 transition-colors hover:border-gold/60">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-2xl group-hover:text-gold-soft">{p.name}</span>
                  <RelationTag p={p} />
                </div>
                <p className="mt-1 text-sm text-muted"><BirthLine p={p} /></p>
                <div className="mt-4"><SummaryChips p={p} /></div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {orphans.length > 0 && (
        <section className="mt-14" aria-labelledby="la-so-le">
          <h2 id="la-so-le" className="text-2xl">Lá số không còn hồ sơ</h2>
          <p className="mb-4 mt-2 text-sm text-muted">Các lá số Tử Vi đã lưu trước đây nhưng hồ sơ gốc đã bị xóa.</p>
          <SavedChartList charts={orphans} />
        </section>
      )}

      <p className="mt-14 max-w-prose text-sm text-muted">Hồ sơ được lưu riêng tư, chỉ tài khoản này đọc được. Kết quả xem từ hồ sơ được tính lại mỗi lần mở và không lưu thêm. Xóa hồ sơ sẽ xóa luôn các lá số đã lưu của người đó.</p>
    </Page>
  );
}
