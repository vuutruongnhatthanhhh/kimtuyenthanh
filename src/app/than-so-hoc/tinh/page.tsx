import { Astrolabe } from "@/components/decorative/astrolabe";
import { pageMeta } from "@/config/site";
import { NumerologyForm } from "@/modules/than-so-hoc/components/numerology-form";

export const metadata = pageMeta("Tính thần số học", "Nhập họ tên và ngày sinh để xem con số chủ đạo, sứ mệnh, linh hồn, biểu đồ ngày sinh và năm cá nhân. Miễn phí, không cần đăng nhập.", "/than-so-hoc/tinh");

export default function Page() {
  return (
    <div className="candle relative isolate overflow-hidden">
      <Astrolabe className="absolute -top-20 -right-72 -z-10 hidden size-160 opacity-25 lg:block" />
      <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl">Tính thần số học</h1>
          <p className="mt-4 mb-10 text-lg text-soft">Chỉ cần ngày sinh dương lịch là có con số chủ đạo. Thêm họ tên đầy đủ để xem các con số từ tên.</p>
          <NumerologyForm />
        </div>
      </div>
    </div>
  );
}
