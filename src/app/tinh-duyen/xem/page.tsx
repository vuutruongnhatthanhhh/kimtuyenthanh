import { Astrolabe } from "@/components/decorative/astrolabe";
import { pageMeta } from "@/config/site";
import { CompatForm } from "@/modules/tinh-duyen/components/compat-form";

export const metadata = pageMeta("Xem tình duyên hai người", "Nhập ngày sinh hai người để so tuổi, mệnh nạp âm, cung phi, Bát Tự và Thần số học. Miễn phí, không cần đăng nhập.", "/tinh-duyen/xem");

export default function Page() {
  return (
    <div className="candle relative isolate overflow-hidden">
      <Astrolabe className="absolute -top-20 -right-72 -z-10 hidden size-160 opacity-25 lg:block" />
      <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl">Xem tình duyên hai người</h1>
          <p className="mt-4 mb-10 text-lg text-soft">Đặt hai ngày sinh cạnh nhau để thấy những điểm thuận và những điểm nên cùng nhau lưu ý.</p>
          <CompatForm />
        </div>
      </div>
    </div>
  );
}
