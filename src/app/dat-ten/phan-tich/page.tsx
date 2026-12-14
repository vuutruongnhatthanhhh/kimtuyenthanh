import { pageMeta } from "@/config/site";
import { NameAnalyzer } from "@/modules/dat-ten/components/name-analyzer";

export const metadata = pageMeta("Phân tích họ tên", "Phân tích họ tên: nghĩa Hán Việt từng chữ, thanh điệu bằng trắc, ngũ hành so với mệnh và con số Thần số học của tên.", "/dat-ten/phan-tich");

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Phân tích họ tên</h1>
      <p className="mt-4 mb-10 max-w-2xl text-lg text-soft">Nhập họ tên của bạn, của con, hoặc một cái tên đang cân nhắc.</p>
      <NameAnalyzer />
    </div>
  );
}
