import { pageMeta } from "@/config/site";
import { FengShuiBoard } from "@/modules/phong-thuy/components/fengshui-board";

export const metadata = pageMeta("Xem hướng nhà hợp tuổi", "Nhập ngày sinh và giới tính để biết cung phi, bốn hướng tốt, đánh giá hướng nhà theo Bát Trạch, gợi ý bố trí từng phòng và năm làm nhà theo tục lệ.", "/phong-thuy/xem-huong");

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Xem hướng nhà hợp tuổi</h1>
      <p className="mt-4 mb-10 max-w-2xl text-lg text-soft">Nhập thông tin của người đứng tên làm nhà (gia chủ). Nếu đã có nhà, thêm hướng nhà để xem có hợp không.</p>
      <FengShuiBoard />
    </div>
  );
}
