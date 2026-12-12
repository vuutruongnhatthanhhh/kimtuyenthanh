import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { COMPAT_ARTICLES } from "@/modules/tinh-duyen/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Tình duyên", "Bài viết về xem tuổi vợ chồng: tam hợp, lục hợp, nạp âm, cung phi, so hợp Bát Tự, Kim Lâu và Tam tai.", "/tinh-duyen/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Tình duyên" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {COMPAT_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/tinh-duyen/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
