import { pageMeta } from "@/config/site";
import { PlateBoard } from "@/modules/bien-so-xe/components/plate-board";

export const metadata = pageMeta("Xem ý nghĩa biển số xe", "Nhập biển số ô tô hoặc xe máy để xem mã tỉnh, dạng số đẹp, số nút, cặp số, quẻ Kinh Dịch, âm dương, ngũ hành, độ hợp mệnh và màu xe hợp tuổi. So sánh tối đa ba biển.", "/bien-so-xe/xem-bien");

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Xem ý nghĩa biển số</h1>
      <p className="mt-4 mb-10 max-w-2xl text-lg text-soft">Nhập biển số đang dùng hoặc những biển bạn đang cân nhắc. Thêm ngày sinh chủ xe để so với mệnh và xem màu xe hợp tuổi.</p>
      <PlateBoard />
    </div>
  );
}
