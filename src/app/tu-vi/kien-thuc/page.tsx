import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { ARTICLES } from "@/modules/tu-vi/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Tử Vi", "Các bài viết nền tảng về Tử Vi Đẩu Số: 12 cung, 14 chính tinh, can chi, ngũ hành, âm dương.", "/tu-vi/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Tử Vi" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/tu-vi/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
