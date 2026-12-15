import type { Metadata } from "next";
import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { OFFICE_ARTICLE_BODY } from "@/modules/phong-thuy-van-phong/knowledge/articles";
import { OFFICE_ARTICLES } from "@/modules/phong-thuy-van-phong/knowledge/articles-index";

export const dynamicParams = false;
export const generateStaticParams = () => OFFICE_ARTICLES.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = OFFICE_ARTICLES.find((x) => x.slug === slug)!;
  return pageMeta(a.title, a.summary, `/phong-thuy-van-phong/kien-thuc/${slug}`);
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const i = OFFICE_ARTICLES.findIndex((x) => x.slug === slug);
  const a = OFFICE_ARTICLES[i];
  const next = OFFICE_ARTICLES[(i + 1) % OFFICE_ARTICLES.length];
  const jsonLd = { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, inLanguage: "vi", publisher: { "@type": "Organization", name: SITE.name }, mainEntityOfPage: `${SITE.url}/phong-thuy-van-phong/kien-thuc/${slug}` };
  return (
    <article className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="text-4xl sm:text-5xl">{a.title}</h1>
      <p className="mt-3 font-display text-xl text-gold-soft italic">{a.summary}</p>
      {OFFICE_ARTICLE_BODY[a.slug]}
      <p className="mt-10 text-sm text-muted">Bài do Kim Tuyền Thanh biên soạn theo kiến thức phổ biến.</p>
      <CloudDivider className="mt-10" />
      <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <Link href={`/phong-thuy-van-phong/kien-thuc/${next.slug}`} className="text-lg hover:text-gold-soft"><span className="block text-sm text-muted">Bài tiếp theo</span>{next.title}</Link>
        <Button asChild><Link href="/phong-thuy-van-phong/ban-lam-viec">Xem bàn làm việc hợp tuổi</Link></Button>
      </div>
    </article>
  );
}
