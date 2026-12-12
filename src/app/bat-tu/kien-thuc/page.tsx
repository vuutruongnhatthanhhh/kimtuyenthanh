import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { BAZI_ARTICLES } from "@/modules/bat-tu/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Bát Tự", "Bài viết nền tảng về Bát Tự – Tứ Trụ: tiết khí, Nhật chủ, thập thần, tàng can, hợp xung, đại vận.", "/bat-tu/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Bát Tự" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {BAZI_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/bat-tu/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
