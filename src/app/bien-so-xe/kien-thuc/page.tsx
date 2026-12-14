import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { PLATE_ARTICLES } from "@/modules/bien-so-xe/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Biển số xe", "Bài viết về cấu tạo biển số, cách xem biển theo dân gian, các dạng biển đẹp, quẻ Kinh Dịch, màu xe hợp mệnh, biển định danh và đấu giá.", "/bien-so-xe/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Biển số xe" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {PLATE_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/bien-so-xe/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
