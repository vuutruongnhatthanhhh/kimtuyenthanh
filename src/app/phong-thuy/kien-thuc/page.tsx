import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { FENGSHUI_ARTICLES } from "@/modules/phong-thuy/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Phong thủy", "Bài viết nền tảng về phong thủy nhà cửa: Bát Trạch, cung phi, cách đo hướng nhà, tuổi làm nhà và màu sắc theo ngũ hành.", "/phong-thuy/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Phong thủy" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {FENGSHUI_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/phong-thuy/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
