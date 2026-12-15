import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { DayLookup } from "@/modules/lich-van-nien/components/day-lookup";

export const metadata = pageMeta("Xem ngày", "Xem chi tiết một ngày bất kỳ theo âm lịch hoặc dương lịch: can chi, tiết khí, hoàng đạo, trực, nhị thập bát tú, giờ hoàng đạo, hướng xuất hành.", "/lich-van-nien/xem-ngay");

export default function ViewDayPage() {
  return (
    <Page title="Xem ngày" lead="Nhập một ngày dương lịch hoặc âm lịch để xem đầy đủ thông tin theo lịch vạn sự.">
      <DayLookup />
    </Page>
  );
}
