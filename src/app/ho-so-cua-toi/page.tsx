import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { ConfirmDelete } from "@/components/ui/confirm-delete";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import { OpenProfile } from "@/modules/tu-vi/components/open-profile";
import { EmptyState } from "@/modules/tu-vi/components/saved-charts";
import { listBirthProfiles } from "@/modules/tu-vi/repositories/charts";
import { removeBirthProfile } from "@/modules/tu-vi/services/actions";

export const metadata = pageMeta("Hồ sơ của tôi", "Ngày giờ sinh bạn đã lưu cho mình và người thân.", "/ho-so-cua-toi", false);
export const dynamic = "force-dynamic";

export default async function ProfilesPage() {
  const session = await requireSession("/ho-so-cua-toi");
  const profiles = session ? await listBirthProfiles(session.supabase) : [];
  return (
    <Page title="Hồ sơ của tôi" lead="Ngày giờ sinh bạn đã lưu cho mình và người thân.">
      {!session ? <NotConfigured /> : profiles.length === 0 ? <EmptyState text="Chưa có hồ sơ nào. Lập một lá số rồi chọn Lưu lá số, hồ sơ sẽ xuất hiện ở đây." /> : (
        <ul className="divide-y divide-line/70 border-y border-line/70">
          {profiles.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div>
                <p className="font-display text-xl">{p.display_name}</p>
                <p className="text-sm text-muted">{p.input_day}/{p.input_month}/{p.input_year} {p.calendar_type === "lunar" ? "âm lịch" : "dương lịch"}{p.is_leap_month && ", tháng nhuận"}{p.birth_time && `, ${p.birth_time.slice(0, 5)}`}{p.birth_place && `, ${p.birth_place}`}</p>
              </div>
              <div className="flex items-center gap-2"><OpenProfile id={p.id} /><ConfirmDelete id={p.id} label={`Xóa hồ sơ ${p.display_name}`} action={removeBirthProfile} /></div>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}
