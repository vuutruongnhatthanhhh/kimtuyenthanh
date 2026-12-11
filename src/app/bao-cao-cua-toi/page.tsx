import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import { SavedCharts } from "@/modules/tu-vi/components/saved-charts";

export const metadata = pageMeta("Báo cáo của tôi", "Các lá số và luận giải bạn đã lưu.", "/bao-cao-cua-toi", false);
export const dynamic = "force-dynamic";

export default async function SavedPage() {
  const session = await requireSession("/bao-cao-cua-toi");
  return <Page title="Báo cáo của tôi" lead="Các lá số và luận giải bạn đã lưu.">{session ? <SavedCharts db={session.supabase} /> : <NotConfigured />}</Page>;
}
