import type { Metadata } from "next";

export const SITE = {
  name: "Kim Tuyền Thanh",
  slogan: "Thấu hiểu bản thân – Sống đời an nhiên.",
  description: "Nền tảng tra cứu và lập lá số Tử Vi Đẩu Số trực tuyến, có cơ sở luận giải minh bạch.",
  url: (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/, ""),
};

/** Metadata cho một trang: canonical, Open Graph và quy tắc index. */
export function pageMeta(title: string, description: string, path: string, index = true): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${SITE.name}`, description, url: path, siteName: SITE.name, locale: "vi_VN", type: "website" },
    ...(index ? {} : { robots: { index: false, follow: false } }),
  };
}
