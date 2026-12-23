import { CONTACT } from "@/config/contact";
import { SEGMENT_LABELS } from "@/config/navigation";
import { serviceBySlug } from "@/config/services";
import { SITE } from "@/config/site";

/** Dữ liệu có cấu trúc (schema.org) dùng chung. Chỉ chứa thông tin công khai của website, không có dữ liệu người dùng. */

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;
const abs = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;

/** Tổ chức và website: khai báo một lần ở layout gốc, các trang khác tham chiếu qua @id. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.name,
      url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/apple-icon.png`, width: 180, height: 180 },
      email: CONTACT.email,
      sameAs: [CONTACT.facebook, CONTACT.tiktok],
      contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: CONTACT.email, telephone: `+84${CONTACT.zaloPhone.replace(/^0/, "")}`, availableLanguage: "vi" },
    },
    { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE.name, alternateName: "Kim Tuyen Thanh", url: SITE.url, inLanguage: "vi", description: SITE.description, publisher: { "@id": ORG_ID } },
  ],
};

/** Đường dẫn breadcrumb theo các đoạn của URL; đoạn cuối dùng tiêu đề trang. */
export function breadcrumbLd(path: string, title: string) {
  const segs = path.split("/").filter(Boolean);
  const items = [{ name: "Trang chủ", path: "/" }, ...segs.map((s, i) => ({ name: i === segs.length - 1 ? title : (SEGMENT_LABELS[s] ?? serviceBySlug(s)?.name ?? s), path: `/${segs.slice(0, i + 1).join("/")}` }))];
  return { "@type": "BreadcrumbList", itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })) };
}

/** Bài viết kiến thức: Article + BreadcrumbList. */
export function articleLd({ path, title, description }: { path: string; title: string; description?: string }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title.slice(0, 110),
        ...(description ? { description } : {}),
        inLanguage: "vi",
        url: abs(path),
        mainEntityOfPage: abs(path),
        image: `${SITE.url}/og-image.png`,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      breadcrumbLd(path, title),
    ],
  };
}

/** Trang dịch vụ (công cụ): Service + BreadcrumbList. */
export function serviceLd({ path, name, description }: { path: string; name: string; description?: string }) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name, ...(description ? { description } : {}), url: abs(path), provider: { "@id": ORG_ID }, areaServed: { "@type": "Country", name: "Việt Nam" }, inLanguage: "vi" },
      breadcrumbLd(path, serviceBySlug(path.slice(1))?.name ?? name),
    ],
  };
}

/** Chuỗi JSON an toàn để đặt trong thẻ script (không để lọt "</script>"). */
export const jsonLdHtml = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
