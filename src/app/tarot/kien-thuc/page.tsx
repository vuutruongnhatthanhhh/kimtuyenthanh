import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { TAROT_ARTICLES } from "@/modules/tarot/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Tarot", "Bài viết nền tảng về tarot: cấu trúc bộ bài, bốn bộ Ẩn phụ, cách đặt câu hỏi, lá ngược và các kiểu trải bài.", "/tarot/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Tarot" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {TAROT_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/tarot/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
