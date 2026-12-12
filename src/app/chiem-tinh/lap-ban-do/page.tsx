import { Astrolabe } from "@/components/decorative/astrolabe";
import { pageMeta } from "@/config/site";
import { AstroForm } from "@/modules/chiem-tinh/components/astro-form";

export const metadata = pageMeta("Lập bản đồ sao", "Nhập ngày giờ và nơi sinh để xem cung Mặt Trời, Mặt Trăng, cung mọc, các hành tinh, mười hai nhà và góc chiếu. Miễn phí, không cần đăng nhập.", "/chiem-tinh/lap-ban-do");

export default function Page() {
  return (
    <div className="candle relative isolate overflow-hidden">
      <Astrolabe className="absolute -top-20 -right-72 -z-10 hidden size-160 opacity-25 lg:block" />
      <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl">Lập bản đồ sao</h1>
          <p className="mt-4 mb-10 text-lg text-soft">Bản đồ sao là bầu trời nhìn từ nơi bạn sinh, vào đúng phút bạn chào đời. Giờ và nơi sinh càng chính xác, cung mọc và các nhà càng đúng.</p>
          <AstroForm />
        </div>
      </div>
    </div>
  );
}
