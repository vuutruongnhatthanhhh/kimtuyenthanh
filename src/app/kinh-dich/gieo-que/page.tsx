import { pageMeta } from "@/config/site";
import { CastBoard } from "@/modules/kinh-dich/components/cast-board";

export const metadata = pageMeta("Gieo quẻ Kinh Dịch", "Gieo quẻ Kinh Dịch bằng ba đồng xu, tự nhập kết quả hoặc lập quẻ theo thời gian Mai Hoa Dịch Số. Có bản quẻ, biến quẻ, hỗ quẻ và cách đọc hào động.", "/kinh-dich/gieo-que");

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Gieo quẻ Kinh Dịch</h1>
      <p className="mt-4 mb-10 max-w-2xl text-lg text-soft">Lắng lòng, nghĩ rõ điều bạn muốn hỏi, rồi chọn một cách lập quẻ. Hỏi một lần cho một việc.</p>
      <CastBoard />
    </div>
  );
}
