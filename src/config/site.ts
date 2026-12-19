import type { Metadata } from "next";

export const SITE = {
  name: "Kim Tuyền Thanh",
  slogan: "Thấu hiểu bản thân – Sống đời an nhiên.",
  description: "Lập lá số Tử Vi, Bát Tự, thần số học, bản đồ sao, rút bài tarot, gieo quẻ Kinh Dịch, xem phong thủy và lịch vạn niên. Luận giải có cơ sở rõ ràng, dùng miễn phí.",
  url: siteUrl(process.env.NEXT_PUBLIC_APP_URL),
};

/** Địa chỉ gốc của website. Tên miền thật luôn dùng https (lỡ khai báo http cũng tự sửa); chỉ máy cục bộ mới giữ http. */
export function siteUrl(raw: string | undefined) {
  const url = (raw?.trim() || "http://localhost:3000").replace(/\/+$/, "");
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(url) ? url : url.replace(/^http:\/\//, "https://");
}

const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "Kim Tuyền Thanh – Thấu hiểu bản thân, sống đời an nhiên" };

/** Metadata cho một trang: canonical, Open Graph và quy tắc index. */
export function pageMeta(title: string, description: string, path: string, index = true): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${SITE.name}`, description, url: path, siteName: SITE.name, locale: "vi_VN", type: "website", images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: `${title} | ${SITE.name}`, description, images: [OG_IMAGE.url] },
    ...(index ? {} : { robots: { index: false, follow: false } }),
  };
}
