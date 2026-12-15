import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { HolidaysList } from "@/modules/lich-van-nien/components/holidays-list";
import { todayVn } from "@/modules/lich-van-nien/today";

export const metadata = pageMeta("Ngày lễ trong năm", "Ngày lễ, tết âm lịch và dương lịch của Việt Nam trong từng năm: Tết Nguyên Đán, Giỗ Tổ, Vu Lan, Trung thu, ngày nghỉ lễ theo Bộ luật Lao động.", "/lich-van-nien/ngay-le");
export const dynamic = "force-dynamic";

export default function HolidaysPage() {
  return (
    <Page title="Ngày lễ trong năm" lead="Lễ tết theo âm lịch được đổi sẵn sang dương lịch cho năm bạn chọn.">
      <HolidaysList today={todayVn()} />
    </Page>
  );
}
