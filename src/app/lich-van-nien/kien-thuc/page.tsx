import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { CALENDAR_ARTICLES } from "@/modules/lich-van-nien/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Lịch vạn niên", "Bài viết về cách tính âm lịch Việt Nam, can chi, 24 tiết khí, ngày giờ hoàng đạo, mười hai trực, nhị thập bát tú, ngày kiêng dân gian và lễ tết cổ truyền.", "/lich-van-nien/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Lịch vạn niên" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {CALENDAR_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/lich-van-nien/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
