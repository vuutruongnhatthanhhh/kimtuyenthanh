import type { MetadataRoute } from "next";
import { LEGAL_PAGES } from "@/config/legal";
import { SITE } from "@/config/site";
import { BAZI_ARTICLES } from "@/modules/bat-tu/knowledge/articles-index";
import { NUMEROLOGY_ARTICLES } from "@/modules/than-so-hoc/knowledge/articles-index";
import { COMPAT_ARTICLES } from "@/modules/tinh-duyen/knowledge/articles-index";
import { ASTRO_ARTICLES } from "@/modules/chiem-tinh/knowledge/articles-index";
import { FENGSHUI_ARTICLES } from "@/modules/phong-thuy/knowledge/articles-index";
import { OFFICE_ARTICLES } from "@/modules/phong-thuy-van-phong/knowledge/articles-index";
import { SIM_ARTICLES } from "@/modules/sim-so/knowledge/articles-index";
import { PLATE_ARTICLES } from "@/modules/bien-so-xe/knowledge/articles-index";
import { NAMING_ARTICLES } from "@/modules/dat-ten/knowledge/articles-index";
import { CALENDAR_ARTICLES } from "@/modules/lich-van-nien/knowledge/articles-index";
import { HEXAGRAMS } from "@/modules/kinh-dich/data/hexagrams";
import { ICHING_ARTICLES } from "@/modules/kinh-dich/knowledge/articles-index";
import { DECK } from "@/modules/tarot/data/deck";
import { TAROT_ARTICLES } from "@/modules/tarot/knowledge/articles-index";
import { ARTICLES } from "@/modules/tu-vi/knowledge/articles-index";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/tu-vi", "/tu-vi/lap-la-so", "/tu-vi/kien-thuc", "/tra-cuu", "/kien-thuc", "/premium", "/van-han", "/van-han/xem-van-han", "/van-han/12-con-giap", "/bat-tu", "/bat-tu/lap-la-so", "/bat-tu/kien-thuc", "/than-so-hoc", "/than-so-hoc/tinh", "/than-so-hoc/kien-thuc", "/tinh-duyen", "/tinh-duyen/xem", "/tinh-duyen/kien-thuc", "/chiem-tinh", "/chiem-tinh/lap-ban-do", "/chiem-tinh/kien-thuc", "/tarot", "/tarot/rut-bai", "/tarot/bai", "/tarot/kien-thuc", "/kinh-dich", "/kinh-dich/gieo-que", "/kinh-dich/que", "/kinh-dich/kien-thuc", "/phong-thuy", "/phong-thuy/xem-huong", "/phong-thuy/nguyen-tac", "/phong-thuy/cung-menh", "/phong-thuy/kien-thuc", "/phong-thuy-van-phong", "/phong-thuy-van-phong/ban-lam-viec", "/phong-thuy-van-phong/bo-tri", "/phong-thuy-van-phong/cay-hop-menh", "/phong-thuy-van-phong/kien-thuc", "/sim-so", "/sim-so/xem-sim", "/sim-so/y-nghia", "/sim-so/dau-so", "/sim-so/kien-thuc", "/bien-so-xe", "/bien-so-xe/xem-bien", "/bien-so-xe/ma-tinh", "/bien-so-xe/mau-xe", "/bien-so-xe/kien-thuc", "/dat-ten", "/dat-ten/goi-y", "/dat-ten/phan-tich", "/dat-ten/tu-dien", "/dat-ten/kien-thuc", "/lich-van-nien", "/lich-van-nien/xem-ngay", "/lich-van-nien/ngay-tot", "/lich-van-nien/tiet-khi", "/lich-van-nien/ngay-le", "/lich-van-nien/kien-thuc", ...ARTICLES.map((a) => `/tu-vi/kien-thuc/${a.slug}`), ...BAZI_ARTICLES.map((a) => `/bat-tu/kien-thuc/${a.slug}`), ...NUMEROLOGY_ARTICLES.map((a) => `/than-so-hoc/kien-thuc/${a.slug}`), ...COMPAT_ARTICLES.map((a) => `/tinh-duyen/kien-thuc/${a.slug}`), ...ASTRO_ARTICLES.map((a) => `/chiem-tinh/kien-thuc/${a.slug}`), ...TAROT_ARTICLES.map((a) => `/tarot/kien-thuc/${a.slug}`), ...DECK.map((c) => `/tarot/bai/${c.slug}`), ...ICHING_ARTICLES.map((a) => `/kinh-dich/kien-thuc/${a.slug}`), ...HEXAGRAMS.map((h) => `/kinh-dich/que/${h.slug}`), ...FENGSHUI_ARTICLES.map((a) => `/phong-thuy/kien-thuc/${a.slug}`), ...OFFICE_ARTICLES.map((a) => `/phong-thuy-van-phong/kien-thuc/${a.slug}`), ...SIM_ARTICLES.map((a) => `/sim-so/kien-thuc/${a.slug}`), ...PLATE_ARTICLES.map((a) => `/bien-so-xe/kien-thuc/${a.slug}`), ...NAMING_ARTICLES.map((a) => `/dat-ten/kien-thuc/${a.slug}`), ...CALENDAR_ARTICLES.map((a) => `/lich-van-nien/kien-thuc/${a.slug}`), ...Object.keys(LEGAL_PAGES).map((s) => `/${s}`)].map((p) => ({ url: `${SITE.url}${p}` }));
}
