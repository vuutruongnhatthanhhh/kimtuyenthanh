import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { LookupTools } from "@/modules/lich/components/lookup-tools";

export const metadata = pageMeta("Tra cứu nhanh", "Đổi ngày âm dương theo lịch Việt Nam, tra can chi và ngũ hành nạp âm.", "/tra-cuu");
// Giá trị mặc định là ngày hôm nay nên trang được dựng theo từng yêu cầu.
export const dynamic = "force-dynamic";

export default function LookupPage() {
  return <Page title="Tra cứu nhanh"><LookupTools /></Page>;
}
