import { Astrolabe } from "@/components/decorative/astrolabe";
import { pageMeta } from "@/config/site";
import { FortuneForm } from "@/modules/van-han/components/fortune-form";

export const metadata = pageMeta("Xem vận hạn 2027", "Nhập ngày sinh để xem vận hạn năm Đinh Mùi 2027: sự nghiệp, tiền bạc, tình cảm, sức khỏe, Thái Tuế và mười hai tháng. Không cần đăng nhập để xem phần mở đầu.", "/van-han/xem-van-han");

export default function Page() {
  return (
    <div className="candle relative isolate overflow-hidden">
      <Astrolabe className="absolute -top-20 -right-72 -z-10 hidden size-160 opacity-25 lg:block" />
      <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-gold uppercase">Năm Đinh Mùi 2027</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">Xem vận hạn 2027</h1>
          <p className="mt-4 mb-10 text-lg text-soft">Chỉ cần ngày sinh là đủ. Có giờ sinh thì kết quả xét thêm trụ giờ, không có cũng không sao.</p>
          <FortuneForm />
        </div>
      </div>
    </div>
  );
}
