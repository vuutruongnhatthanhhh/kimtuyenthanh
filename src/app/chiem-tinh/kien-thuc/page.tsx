import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { ASTRO_ARTICLES } from "@/modules/chiem-tinh/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Chiêm tinh", "Bài viết nền tảng về chiêm tinh phương Tây: 12 cung hoàng đạo, hành tinh, cung mọc, 12 nhà, góc chiếu.", "/chiem-tinh/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Chiêm tinh" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {ASTRO_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/chiem-tinh/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
