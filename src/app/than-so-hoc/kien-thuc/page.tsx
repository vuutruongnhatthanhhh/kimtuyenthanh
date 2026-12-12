import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { NUMEROLOGY_ARTICLES } from "@/modules/than-so-hoc/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Thần số học", "Bài viết nền tảng về Thần số học Pythagoras: con số chủ đạo, số Master, các con số từ tên, biểu đồ ngày sinh, đỉnh cao và năm cá nhân.", "/than-so-hoc/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Thần số học" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {NUMEROLOGY_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/than-so-hoc/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
