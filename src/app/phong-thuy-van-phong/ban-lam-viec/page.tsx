import { pageMeta } from "@/config/site";
import { DeskBoard } from "@/modules/phong-thuy-van-phong/components/desk-board";

export const metadata = pageMeta("Xem hướng bàn làm việc hợp tuổi", "Nhập ngày sinh, giới tính và mục tiêu công việc để biết hướng ngồi hợp tuổi theo Bát Trạch, tự kiểm tra chỗ ngồi theo Tứ tượng, màu sắc và cây xanh hợp mệnh.", "/phong-thuy-van-phong/ban-lam-viec");

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Bàn làm việc hợp tuổi</h1>
      <p className="mt-4 mb-10 max-w-2xl text-lg text-soft">Nhập thông tin của người ngồi bàn. Thêm hướng đang ngồi và trả lời vài câu hỏi về chỗ ngồi nếu muốn đánh giá chỗ hiện tại.</p>
      <DeskBoard />
    </div>
  );
}
