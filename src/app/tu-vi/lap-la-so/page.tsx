import { Astrolabe } from "@/components/decorative/astrolabe";
import { pageMeta } from "@/config/site";
import { BirthForm } from "@/modules/tu-vi/components/birth-form";

export const metadata = pageMeta("Lập lá số tử vi", "Nhập ngày giờ sinh để lập lá số Tử Vi Đẩu Số 12 cung, xem lá số không cần đăng nhập.", "/tu-vi/lap-la-so");

export default function BirthFormPage() {
  return (
    <div className="candle relative isolate overflow-hidden">
      <Astrolabe className="absolute -top-20 -right-72 -z-10 hidden size-160 opacity-25 lg:block" />
      <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl">Lập lá số tử vi</h1>
          <p className="mt-4 mb-10 text-lg text-soft">Cần ngày sinh và giờ sinh càng đúng càng tốt. Cả lá số xoay quanh giờ sinh.</p>
          <BirthForm />
        </div>
      </div>
    </div>
  );
}
