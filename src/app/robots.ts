import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";

/** Trang cá nhân dùng thẻ noindex; không chặn ở đây để trình thu thập còn đọc được thẻ đó. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/auth/", "/api/"] }, host: SITE.url, sitemap: `${SITE.url}/sitemap.xml` };
}
