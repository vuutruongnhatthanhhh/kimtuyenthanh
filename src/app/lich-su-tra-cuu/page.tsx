import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import { SavedCharts } from "@/modules/tu-vi/components/saved-charts";

export const metadata = pageMeta("Lịch sử tra cứu", "Chỉ gồm những lá số bạn chủ động lưu, mới nhất ở trên. Kim Tuyền Thanh không âm thầm ghi lại các lần tra cứu khác.", "/lich-su-tra-cuu", false);
export const dynamic = "force-dynamic";

export default async function SavedPage() {
  const session = await requireSession("/lich-su-tra-cuu");
  return <Page title="Lịch sử tra cứu" lead="Chỉ gồm những lá số bạn chủ động lưu, mới nhất ở trên. Kim Tuyền Thanh không âm thầm ghi lại các lần tra cứu khác.">{session ? <SavedCharts db={session.supabase} /> : <NotConfigured />}</Page>;
}
