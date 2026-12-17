import { Pencil } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { Button } from "@/components/ui/button";
import { ConfirmDelete } from "@/components/ui/confirm-delete";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import { summaryOf } from "@/modules/ho-so/domain/profile";
import { BirthLine, RelationTag, SummaryChips } from "@/modules/ho-so/components/profile-summary";
import { ProfileTools } from "@/modules/ho-so/components/profile-tools";
import { SavedChartList } from "@/modules/ho-so/components/saved-chart-list";
import { listChartsOf, listProfiles } from "@/modules/ho-so/repositories/profiles";
import { removeProfile } from "@/modules/ho-so/services/actions";

export const metadata = pageMeta("Hồ sơ", "Hồ sơ cá nhân.", "/ho-so-cua-toi", false);
export const dynamic = "force-dynamic";

export default async function ProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const session = await requireSession(`/ho-so-cua-toi/${id}`);
  if (!session) return <Page title="Hồ sơ"><NotConfigured /></Page>;
  const [profiles, charts] = await Promise.all([listProfiles(session.supabase), listChartsOf(session.supabase, id)]);
  const p = profiles.find((x) => x.id === id);
  if (!p) notFound();
  const others = profiles.filter((x) => x.id !== id);

  return (
    <Page title={p.name} lead={<BirthLine p={p} />}>
      <div className="-mt-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2"><RelationTag p={p} /><SummaryChips p={p} /></div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm"><Link href={`/ho-so-cua-toi/${p.id}/sua`}><Pencil className="size-4" aria-hidden="true" />Sửa</Link></Button>
          <ConfirmDelete id={p.id} label={`Xóa hồ sơ ${p.name}`} action={removeProfile} />
        </div>
      </div>

      <div className="mt-12"><ProfileTools profile={p} others={others} lunarYear={summaryOf(p).lunarYear} /></div>

      <section className="mt-14" aria-labelledby="la-so-da-luu">
        <h2 id="la-so-da-luu" className="text-2xl">Lá số đã lưu</h2>
        {charts.length === 0 ? (
          <p className="mt-3 max-w-prose text-soft">Chưa lưu lá số Tử Vi nào cho người này. Lập lá số ở trên rồi chọn Lưu lá số trong trang kết quả nếu muốn giữ bản cố định để đọc lại.</p>
        ) : (
          <div className="mt-4"><SavedChartList charts={charts} /></div>
        )}
      </section>
    </Page>
  );
}
