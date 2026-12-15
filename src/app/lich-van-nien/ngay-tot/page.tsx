import { pageMeta } from "@/config/site";
import { GoodDayFinder } from "@/modules/lich-van-nien/components/good-day-finder";
import { todayVn } from "@/modules/lich-van-nien/today";

export const metadata = pageMeta("Chọn ngày tốt", "Tìm ngày hoàng đạo hợp việc cưới hỏi, khai trương, động thổ, về nhà mới, xuất hành, ký kết theo lịch vạn sự; bỏ ngày Tam nương, Nguyệt kỵ và ngày xung tuổi.", "/lich-van-nien/ngay-tot");
// Mặc định bắt đầu từ tháng hiện tại nên trang dựng theo từng yêu cầu.
export const dynamic = "force-dynamic";

export default function GoodDayPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Chọn ngày tốt</h1>
      <p className="mt-4 mb-10 max-w-2xl text-lg text-soft">Chọn việc và khoảng thời gian; thêm năm sinh nếu muốn bỏ những ngày xung tuổi. Năm sinh chỉ được tính trên máy bạn.</p>
      <GoodDayFinder today={todayVn()} />
    </div>
  );
}
