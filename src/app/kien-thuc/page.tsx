import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { BAZI_ARTICLES } from "@/modules/bat-tu/knowledge/articles-index";
import { NUMEROLOGY_ARTICLES } from "@/modules/than-so-hoc/knowledge/articles-index";
import { COMPAT_ARTICLES } from "@/modules/tinh-duyen/knowledge/articles-index";
import { ASTRO_ARTICLES } from "@/modules/chiem-tinh/knowledge/articles-index";
import { ICHING_ARTICLES } from "@/modules/kinh-dich/knowledge/articles-index";
import { FENGSHUI_ARTICLES } from "@/modules/phong-thuy/knowledge/articles-index";
import { OFFICE_ARTICLES } from "@/modules/phong-thuy-van-phong/knowledge/articles-index";
import { SIM_ARTICLES } from "@/modules/sim-so/knowledge/articles-index";
import { PLATE_ARTICLES } from "@/modules/bien-so-xe/knowledge/articles-index";
import { NAMING_ARTICLES } from "@/modules/dat-ten/knowledge/articles-index";
import { CALENDAR_ARTICLES } from "@/modules/lich-van-nien/knowledge/articles-index";
import { TAROT_ARTICLES } from "@/modules/tarot/knowledge/articles-index";
import { ARTICLES } from "@/modules/tu-vi/knowledge/articles-index";

export const metadata = pageMeta("Kiến thức huyền học", "Bài viết nền tảng về Tử Vi Đẩu Số, Bát Tự – Tứ Trụ, Thần số học, xem tuổi vợ chồng, chiêm tinh phương Tây, tarot, Kinh Dịch, phong thủy nhà cửa, văn phòng, ý nghĩa sim số, biển số xe, cách đặt tên và lịch vạn niên.", "/kien-thuc");

const TOPICS = [
  { title: "Tử Vi Đẩu Số", href: "/tu-vi/kien-thuc", base: "/tu-vi/kien-thuc", list: ARTICLES },
  { title: "Bát Tự – Tứ Trụ", href: "/bat-tu/kien-thuc", base: "/bat-tu/kien-thuc", list: BAZI_ARTICLES },
  { title: "Thần số học", href: "/than-so-hoc/kien-thuc", base: "/than-so-hoc/kien-thuc", list: NUMEROLOGY_ARTICLES },
  { title: "Tình duyên – Hôn nhân", href: "/tinh-duyen/kien-thuc", base: "/tinh-duyen/kien-thuc", list: COMPAT_ARTICLES },
  { title: "Chiêm tinh học", href: "/chiem-tinh/kien-thuc", base: "/chiem-tinh/kien-thuc", list: ASTRO_ARTICLES },
  { title: "Tarot", href: "/tarot/kien-thuc", base: "/tarot/kien-thuc", list: TAROT_ARTICLES },
  { title: "Kinh Dịch", href: "/kinh-dich/kien-thuc", base: "/kinh-dich/kien-thuc", list: ICHING_ARTICLES },
  { title: "Phong thủy nhà cửa", href: "/phong-thuy/kien-thuc", base: "/phong-thuy/kien-thuc", list: FENGSHUI_ARTICLES },
  { title: "Phong thủy văn phòng", href: "/phong-thuy-van-phong/kien-thuc", base: "/phong-thuy-van-phong/kien-thuc", list: OFFICE_ARTICLES },
  { title: "Sim số", href: "/sim-so/kien-thuc", base: "/sim-so/kien-thuc", list: SIM_ARTICLES },
  { title: "Biển số xe", href: "/bien-so-xe/kien-thuc", base: "/bien-so-xe/kien-thuc", list: PLATE_ARTICLES },
  { title: "Đặt tên", href: "/dat-ten/kien-thuc", base: "/dat-ten/kien-thuc", list: NAMING_ARTICLES },
  { title: "Lịch vạn niên", href: "/lich-van-nien/kien-thuc", base: "/lich-van-nien/kien-thuc", list: CALENDAR_ARTICLES },
];

export default function KnowledgeHub() {
  return (
    <Page title="Kiến thức huyền học" lead="Bài viết ngắn, viết cho người mới bắt đầu.">
      <div className="grid gap-14 lg:grid-cols-2">
        {TOPICS.map((t) => (
          <section key={t.href}>
            <h2 className="text-3xl"><Link href={t.href} className="hover:text-gold-soft">{t.title}</Link></h2>
            <ul className="mt-4">
              {t.list.map((a) => (
                <li key={a.slug} className="border-t border-line/70">
                  <Link href={`${t.base}/${a.slug}`} className="group block py-4">
                    <h3 className="text-xl group-hover:text-gold-soft">{a.title}</h3>
                    <p className="mt-1 text-sm text-muted">{a.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Page>
  );
}
