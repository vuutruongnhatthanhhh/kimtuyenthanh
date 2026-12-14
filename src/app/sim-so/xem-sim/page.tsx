import { pageMeta } from "@/config/site";
import { SimBoard } from "@/modules/sim-so/components/sim-board";

export const metadata = pageMeta("Xem ý nghĩa sim số điện thoại", "Nhập số điện thoại để xem ý nghĩa từng con số, dạng đuôi, quẻ Kinh Dịch, âm dương, số nút, ngũ hành và độ hợp với mệnh theo năm sinh. So sánh tối đa ba số.", "/sim-so/xem-sim");

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Xem ý nghĩa sim</h1>
      <p className="mt-4 mb-10 max-w-2xl text-lg text-soft">Nhập một số điện thoại, hoặc tới ba số nếu bạn đang phân vân chọn sim. Thêm ngày sinh để so dãy số với mệnh.</p>
      <SimBoard />
    </div>
  );
}
