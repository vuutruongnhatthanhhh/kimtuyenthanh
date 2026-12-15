import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { TermsTable } from "@/modules/lich-van-nien/components/terms-table";
import { todayVn } from "@/modules/lich-van-nien/today";

export const metadata = pageMeta("24 tiết khí", "Ngày giờ bắt đầu 24 tiết khí theo giờ Việt Nam cho từng năm, kèm ngày âm lịch và ý nghĩa của mỗi tiết.", "/lich-van-nien/tiet-khi");
export const dynamic = "force-dynamic";

export default function TermsPage() {
  return (
    <Page title="24 tiết khí" lead="Mỗi tiết khí ứng với một vị trí của Mặt Trời, cách nhau 15°. Đây là lịch mùa vụ nằm ngay trong âm lịch.">
      <TermsTable today={todayVn()} />
    </Page>
  );
}
