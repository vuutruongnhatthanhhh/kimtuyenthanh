import type { MetadataRoute } from "next";
import { LEGAL_PAGES } from "@/config/legal";
import { SITE } from "@/config/site";
import { ARTICLES } from "@/modules/tu-vi/knowledge/articles-index";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/tu-vi", "/tu-vi/lap-la-so", "/tu-vi/kien-thuc", "/tra-cuu", ...ARTICLES.map((a) => `/tu-vi/kien-thuc/${a.slug}`), ...Object.keys(LEGAL_PAGES).map((s) => `/${s}`)].map((p) => ({ url: `${SITE.url}${p}` }));
}
