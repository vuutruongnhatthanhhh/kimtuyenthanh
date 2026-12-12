import { Astrolabe } from "@/components/decorative/astrolabe";
import { pageMeta } from "@/config/site";
import { BaziForm } from "@/modules/bat-tu/components/bazi-form";

export const metadata = pageMeta("Lập lá số Bát Tự", "Nhập ngày giờ sinh để lập tứ trụ, xem Nhật chủ, ngũ hành, thập thần và đại vận. Miễn phí, không cần đăng nhập.", "/bat-tu/lap-la-so");

export default function Page() {
  return (
    <div className="candle relative isolate overflow-hidden">
      <Astrolabe className="absolute -top-20 -right-72 -z-10 hidden size-160 opacity-25 lg:block" />
      <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl">Lập lá số Bát Tự</h1>
          <p className="mt-4 mb-10 text-lg text-soft">Bát Tự tính theo tiết khí nên giờ sinh càng chính xác càng tốt, nhất là khi sinh gần đầu tháng dương lịch.</p>
          <BaziForm />
        </div>
      </div>
    </div>
  );
}
