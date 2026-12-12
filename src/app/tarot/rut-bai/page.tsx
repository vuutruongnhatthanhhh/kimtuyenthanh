import { pageMeta } from "@/config/site";
import { ReadingBoard } from "@/modules/tarot/components/reading-board";

export const metadata = pageMeta("Rút bài Tarot", "Chọn kiểu trải bài, xáo và tự tay rút bài tarot trực tuyến, kèm ý nghĩa từng lá theo vị trí và chủ đề. Miễn phí, không cần đăng nhập.", "/tarot/rut-bai");

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Rút bài Tarot</h1>
      <p className="mt-4 mb-10 max-w-2xl text-lg text-soft">Nghĩ về điều bạn muốn soi rọi, chọn một kiểu trải bài, rồi tự tay rút. Bài được xáo ngay trên máy bạn.</p>
      <ReadingBoard />
    </div>
  );
}
