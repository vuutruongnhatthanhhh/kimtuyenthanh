import { pageMeta } from "@/config/site";
import { NameSuggester } from "@/modules/dat-ten/components/name-suggester";

export const metadata = pageMeta("Gợi ý tên cho bé", "Gợi ý tên cho bé theo ý nghĩa, ngũ hành hợp mệnh và âm điệu.", "/dat-ten/goi-y");

export default function Page() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Gợi ý tên cho bé</h1>
      <p className="mt-4 mb-10 max-w-2xl text-lg text-soft">Chọn những điều gia đình mong cho con. Thêm ngày sinh dự kiến để ưu tiên chữ hợp mệnh.</p>
      <NameSuggester />
    </div>
  );
}
