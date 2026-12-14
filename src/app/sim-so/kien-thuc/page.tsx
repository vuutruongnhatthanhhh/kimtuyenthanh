import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { SIM_ARTICLES } from "@/modules/sim-so/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức Sim số", "Bài viết về ý nghĩa con số, cách lập quẻ Kinh Dịch từ số điện thoại, ngũ hành, âm dương, số nút, các dạng sim đẹp và đầu số nhà mạng.", "/sim-so/kien-thuc");

export default function KnowledgePage() {
  return (
    <Page title="Kiến thức Sim số" lead="Đọc theo thứ tự này nếu bạn mới bắt đầu.">
      <ol>
        {SIM_ARTICLES.map((a) => (
          <li key={a.slug} className="border-t border-line/70">
            <Link href={`/sim-so/kien-thuc/${a.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[20rem_1fr] sm:items-baseline">
              <h2 className="text-2xl group-hover:text-gold-soft">{a.title}</h2>
              <p className="text-soft">{a.summary}</p>
            </Link>
          </li>
        ))}
      </ol>
    </Page>
  );
}
