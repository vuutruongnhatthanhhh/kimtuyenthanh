import type { Metadata } from "next";
import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { CardFace } from "@/modules/tarot/components/card-face";
import { DECK, cardBySlug } from "@/modules/tarot/data/deck";
import { SUITS } from "@/modules/tarot/data/minor";

export const dynamicParams = false;
export const generateStaticParams = () => DECK.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = cardBySlug(slug)!;
  return pageMeta(`Lá ${c.name} (${c.en})`, `Ý nghĩa lá ${c.name} trong tarot: xuôi là ${c.up.toLowerCase()}; ngược là ${c.rev.toLowerCase()}.`, `/tarot/bai/${slug}`);
}

export default async function CardPage({ params }: Props) {
  const { slug } = await params;
  const c = cardBySlug(slug)!;
  const suit = c.suit ? SUITS.find((s) => s.id === c.suit)! : null;
  const prev = DECK[(c.id + 77) % 78], next = DECK[(c.id + 1) % 78];
  const jsonLd = { "@context": "https://schema.org", "@type": "Article", headline: `Lá ${c.name} (${c.en})`, inLanguage: "vi", publisher: { "@type": "Organization", name: SITE.name }, mainEntityOfPage: `${SITE.url}/tarot/bai/${slug}` };
  return (
    <article className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid gap-10 sm:grid-cols-[13rem_1fr]">
        <CardFace card={c} className="mx-auto w-48 text-base sm:w-full" />
        <div>
          <p className="text-sm text-muted">{c.arcana === "major" ? `Ẩn chính, lá số ${c.label}` : `Ẩn phụ, bộ ${suit!.name} (${suit!.element})`}</p>
          <h1 className="mt-1 text-4xl sm:text-5xl">{c.name}</h1>
          <p className="mt-1 font-display text-xl text-gold-soft italic">{c.en}</p>
          <dl className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-[6rem_1fr]">
            <dt className="text-muted">Xuôi</dt><dd className="text-soft">{c.up}</dd>
            <dt className="text-muted">Ngược</dt><dd className="text-soft">{c.rev}</dd>
          </dl>
        </div>
      </div>
      <h2 className="mt-12 text-3xl">Lá xuôi</h2>
      <p className="mt-3 max-w-[68ch] text-lg leading-relaxed text-soft">{c.upright}</p>
      <h2 className="mt-10 text-3xl">Lá ngược</h2>
      <p className="mt-3 max-w-[68ch] text-lg leading-relaxed text-soft">{c.reversed}</p>
      <h2 className="mt-10 text-3xl">Theo chủ đề</h2>
      <dl className="mt-3 grid max-w-[68ch] gap-x-6 gap-y-3 sm:grid-cols-[7rem_1fr]">
        <dt className="text-ink">Tình cảm</dt><dd className="text-soft">{c.love}</dd>
        <dt className="text-ink">Công việc</dt><dd className="text-soft">{c.work}</dd>
        {c.advice && <><dt className="text-ink">Lời khuyên</dt><dd className="text-soft">{c.advice}</dd></>}
      </dl>
      {suit && <p className="mt-6 max-w-[68ch] text-soft">{suit.about}</p>}
      <p className="mt-10 text-sm text-muted">Ý nghĩa do Kim Tuyền Thanh biên soạn theo cách hiểu phổ biến của tarot hiện đại. Hình lá bài do Kim Tuyền Thanh tự thiết kế.</p>
      <CloudDivider className="mt-10" />
      <nav aria-label="Lá trước và lá sau" className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <Link href={`/tarot/bai/${prev.slug}`} className="hover:text-gold-soft"><span className="block text-sm text-muted">Lá trước</span>{prev.name}</Link>
        <Button asChild><Link href="/tarot/rut-bai">Rút bài</Link></Button>
        <Link href={`/tarot/bai/${next.slug}`} className="text-right hover:text-gold-soft"><span className="block text-sm text-muted">Lá sau</span>{next.name}</Link>
      </nav>
    </article>
  );
}
