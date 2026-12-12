import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { ICHING_ARTICLES } from "@/modules/kinh-dich/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Kinh Dịch", "Bài viết nền tảng về Kinh Dịch: âm dương, sáu hào, bát quái, cách gieo quẻ, hào động, Mai Hoa Dịch Số và bảng 64 quẻ.", "/kinh-dich/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Kinh Dịch" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {ICHING_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/kinh-dich/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
