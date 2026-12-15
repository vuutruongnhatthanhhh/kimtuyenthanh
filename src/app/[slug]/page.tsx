import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ServiceGlyph } from "@/components/decorative/ornaments";
import { LegalArticle } from "@/components/shared/legal-article";
import { Button } from "@/components/ui/button";
import { LEGAL_PAGES } from "@/config/legal";
import { comingSoonServices, serviceBySlug } from "@/config/services";
import { pageMeta } from "@/config/site";

export const dynamicParams = false;
export const generateStaticParams = () => [...comingSoonServices.map((s) => s.slug), ...Object.keys(LEGAL_PAGES)].map((slug) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const legal = LEGAL_PAGES[slug];
  if (legal) return pageMeta(legal.title, legal.lead, `/${slug}`);
  const s = serviceBySlug(slug);
  // Dịch vụ chưa mở không được lập chỉ mục như dịch vụ đang hoạt động.
  return s ? pageMeta(`${s.name} (sắp ra mắt)`, s.about, `/${slug}`, false) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const legal = LEGAL_PAGES[slug];
  if (legal) return <LegalArticle page={legal} />;
  const service = serviceBySlug(slug);
  if (!service) notFound();
  return (
    <div className="candle mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 pt-12 text-center [--candle-x:50%]">
      <ServiceGlyph slug={service.onDashboard ? slug : service.category === "cua-hang" ? "cua-hang" : service.category === "phong-thuy" ? "phong-thuy" : "tro-ly-ai"} className="size-28 text-gold" />
      <h1 className="mt-8 text-4xl sm:text-5xl">{service.name}</h1>
      <p className="mt-2 text-gold-soft">Sắp ra mắt</p>
      <p className="mt-6 text-lg text-soft">{service.about}</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Button asChild><Link href="/tu-vi/lap-la-so">Lập lá số tử vi</Link></Button>
        <Button asChild variant="outline"><Link href="/">Về Trang chủ</Link></Button>
      </div>
    </div>
  );
}
