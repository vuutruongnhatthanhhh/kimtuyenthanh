import type { Metadata } from "next";
import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { LinesFigure } from "@/modules/kinh-dich/components/figure";
import { HEXAGRAMS, complementBits, hexagramByBits, hexagramBySlug, inverseBits, isYang, lineName, nuclearBits } from "@/modules/kinh-dich/data/hexagrams";
import { trigramById } from "@/modules/kinh-dich/data/trigrams";

export const dynamicParams = false;
export const generateStaticParams = () => HEXAGRAMS.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const h = hexagramBySlug(slug)!;
  return pageMeta(`Quẻ ${h.n} ${h.fullName}`, `Quẻ ${h.fullName} (${h.han}) trong Kinh Dịch: ${h.key.toLowerCase()}. Lời quẻ, lời tượng, sáu lời hào và diễn giải.`, `/kinh-dich/que/${slug}`);
}

export default async function HexagramPage({ params }: Props) {
  const { slug } = await params;
  const h = hexagramBySlug(slug)!;
  const up = trigramById(h.upper), lo = trigramById(h.lower);
  const prev = HEXAGRAMS[(h.n + 62) % 64], next = HEXAGRAMS[h.n % 64];
  const related = [
    { role: "Hỗ quẻ", about: "diễn biến bên trong", hex: hexagramByBits(nuclearBits(h.bits)) },
    { role: "Thác quẻ", about: "đảo âm dương", hex: hexagramByBits(complementBits(h.bits)) },
    { role: "Tổng quẻ", about: "lật ngược quẻ", hex: hexagramByBits(inverseBits(h.bits)) },
  ];
  const jsonLd = { "@context": "https://schema.org", "@type": "Article", headline: `Quẻ ${h.n} ${h.fullName}`, inLanguage: "vi", publisher: { "@type": "Organization", name: SITE.name }, mainEntityOfPage: `${SITE.url}/kinh-dich/que/${slug}` };
  return (
    <article className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid items-center gap-10 sm:grid-cols-[10rem_1fr]">
        <div className="text-center">
          <LinesFigure bits={h.bits} label={`Hình quẻ ${h.fullName}`} className="mx-auto w-28 sm:w-36" />
          <p className="mt-4 font-display text-3xl text-gold-soft">{h.han}</p>
        </div>
        <div>
          <p className="text-sm text-muted">Quẻ số {h.n}</p>
          <h1 className="mt-1 text-4xl sm:text-5xl">{h.fullName}</h1>
          <p className="mt-2 font-display text-xl text-gold-soft italic">{h.key}</p>
          <p className="mt-4 text-soft">Thượng quái {up.name} ({up.image}), hạ quái {lo.name} ({lo.image}).</p>
        </div>
      </div>

      <h2 className="mt-12 text-3xl">Lời quẻ</h2>
      <p className="mt-3 max-w-[68ch] font-display text-xl leading-relaxed text-ink">{h.judgment}</p>
      <h2 className="mt-10 text-3xl">Lời tượng</h2>
      <p className="mt-3 max-w-[68ch] text-lg leading-relaxed text-soft">{h.image}</p>
      <h2 className="mt-10 text-3xl">Ý nghĩa</h2>
      <p className="mt-3 max-w-[68ch] text-lg leading-relaxed text-soft">{h.reading}</p>

      <h2 className="mt-10 text-3xl">Sáu hào</h2>
      <p className="mt-2 text-sm text-muted">Đọc từ dưới lên. Lời hào được đọc khi hào đó động.</p>
      <ol className="mt-4 max-w-[68ch] space-y-5">
        {h.lines.map(([text, gloss], pos) => (
          <li key={pos} className="grid grid-cols-[3rem_1fr] gap-4">
            <LinesFigure bits={h.bits} moving={[pos]} faded={[0, 1, 2, 3, 4, 5].filter((i) => i !== pos)} className="mt-1 w-10" />
            <div>
              <p className="text-sm text-gold-soft">Hào {pos + 1}: {lineName(pos, isYang(h.bits, pos))}</p>
              <p className="text-ink">{text}</p>
              <p className="text-soft">{gloss}</p>
            </div>
          </li>
        ))}
        {h.all && (
          <li className="grid grid-cols-[3rem_1fr] gap-4">
            <span />
            <div>
              <p className="text-sm text-gold-soft">{h.n === 1 ? "Dụng Cửu" : "Dụng Lục"} (khi cả sáu hào cùng động)</p>
              <p className="text-ink">{h.all[0]}</p>
              <p className="text-soft">{h.all[1]}</p>
            </div>
          </li>
        )}
      </ol>

      <h2 className="mt-12 text-3xl">Quẻ liên quan</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {related.map((r) => (
          <li key={r.role}>
            <Link href={`/kinh-dich/que/${r.hex.slug}`} className="group flex h-full items-center gap-4 rounded-sm border border-line/70 bg-umber/50 p-4 hover:border-gold/60">
              <LinesFigure bits={r.hex.bits} className="w-9 shrink-0" />
              <span>
                <span className="block text-sm text-muted">{r.role}, {r.about}</span>
                <span className="block font-display text-lg text-ink group-hover:text-gold-soft">{r.hex.n}. {r.hex.fullName}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-sm text-muted">Lời quẻ, lời tượng và lời hào do Kim Tuyền Thanh diễn ý sang tiếng Việt hiện đại và rút gọn; phần gợi ý là cách hiểu để tham khảo.</p>
      <CloudDivider className="mt-10" />
      <nav aria-label="Quẻ trước và quẻ sau" className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <Link href={`/kinh-dich/que/${prev.slug}`} className="hover:text-gold-soft"><span className="block text-sm text-muted">Quẻ trước</span>{prev.n}. {prev.name}</Link>
        <Button asChild><Link href="/kinh-dich/gieo-que">Gieo quẻ</Link></Button>
        <Link href={`/kinh-dich/que/${next.slug}`} className="text-right hover:text-gold-soft"><span className="block text-sm text-muted">Quẻ sau</span>{next.n}. {next.name}</Link>
      </nav>
    </article>
  );
}
