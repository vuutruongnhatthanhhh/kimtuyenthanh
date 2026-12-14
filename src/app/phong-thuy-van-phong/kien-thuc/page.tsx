import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { OFFICE_ARTICLES } from "@/modules/phong-thuy-van-phong/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Phong thủy văn phòng", "Bài viết về Tứ tượng, vị trí chủ động, hướng ngồi theo tuổi, phòng giám đốc, cây xanh văn phòng, làm việc tại nhà và điều khoa học nói về chỗ làm việc.", "/phong-thuy-van-phong/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Phong thủy văn phòng" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {OFFICE_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/phong-thuy-van-phong/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
