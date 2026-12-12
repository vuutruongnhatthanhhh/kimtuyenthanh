import type { MetadataRoute } from "next";
import { LEGAL_PAGES } from "@/config/legal";
import { SITE } from "@/config/site";
import { BAZI_ARTICLES } from "@/modules/bat-tu/knowledge/articles-index";
import { NUMEROLOGY_ARTICLES } from "@/modules/than-so-hoc/knowledge/articles-index";
import { COMPAT_ARTICLES } from "@/modules/tinh-duyen/knowledge/articles-index";
import { ASTRO_ARTICLES } from "@/modules/chiem-tinh/knowledge/articles-index";
import { FENGSHUI_ARTICLES } from "@/modules/phong-thuy/knowledge/articles-index";
import { HEXAGRAMS } from "@/modules/kinh-dich/data/hexagrams";
import { ICHING_ARTICLES } from "@/modules/kinh-dich/knowledge/articles-index";
import { DECK } from "@/modules/tarot/data/deck";
import { TAROT_ARTICLES } from "@/modules/tarot/knowledge/articles-index";
import { ARTICLES } from "@/modules/tu-vi/knowledge/articles-index";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/tu-vi", "/tu-vi/lap-la-so", "/tu-vi/kien-thuc", "/tra-cuu", "/kien-thuc", "/bat-tu", "/bat-tu/lap-la-so", "/bat-tu/kien-thuc", "/than-so-hoc", "/than-so-hoc/tinh", "/than-so-hoc/kien-thuc", "/tinh-duyen", "/tinh-duyen/xem", "/tinh-duyen/kien-thuc", "/chiem-tinh", "/chiem-tinh/lap-ban-do", "/chiem-tinh/kien-thuc", "/tarot", "/tarot/rut-bai", "/tarot/bai", "/tarot/kien-thuc", "/kinh-dich", "/kinh-dich/gieo-que", "/kinh-dich/que", "/kinh-dich/kien-thuc", "/phong-thuy", "/phong-thuy/xem-huong", "/phong-thuy/nguyen-tac", "/phong-thuy/cung-menh", "/phong-thuy/kien-thuc", ...ARTICLES.map((a) => `/tu-vi/kien-thuc/${a.slug}`), ...BAZI_ARTICLES.map((a) => `/bat-tu/kien-thuc/${a.slug}`), ...NUMEROLOGY_ARTICLES.map((a) => `/than-so-hoc/kien-thuc/${a.slug}`), ...COMPAT_ARTICLES.map((a) => `/tinh-duyen/kien-thuc/${a.slug}`), ...ASTRO_ARTICLES.map((a) => `/chiem-tinh/kien-thuc/${a.slug}`), ...TAROT_ARTICLES.map((a) => `/tarot/kien-thuc/${a.slug}`), ...DECK.map((c) => `/tarot/bai/${c.slug}`), ...ICHING_ARTICLES.map((a) => `/kinh-dich/kien-thuc/${a.slug}`), ...HEXAGRAMS.map((h) => `/kinh-dich/que/${h.slug}`), ...FENGSHUI_ARTICLES.map((a) => `/phong-thuy/kien-thuc/${a.slug}`), ...Object.keys(LEGAL_PAGES).map((s) => `/${s}`)].map((p) => ({ url: `${SITE.url}${p}` }));
}
