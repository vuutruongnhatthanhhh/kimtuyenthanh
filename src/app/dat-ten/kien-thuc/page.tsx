import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { NAMING_ARTICLES } from "@/modules/dat-ten/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Đặt tên", "Bài viết về họ tên người Việt, chữ Hán Việt, ngũ hành, âm điệu, tục kiêng húy, pháp luật về họ tên và cách đặt tên thời nay.", "/dat-ten/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Đặt tên" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {NAMING_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/dat-ten/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
