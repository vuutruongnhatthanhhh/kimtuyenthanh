import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { CardFace } from "@/modules/tarot/components/card-face";
import { DECK } from "@/modules/tarot/data/deck";
import { SUITS } from "@/modules/tarot/data/minor";
import { SPREADS } from "@/modules/tarot/engine/draw";
import { TAROT_ARTICLES } from "@/modules/tarot/knowledge/articles-index";

export const metadata = pageMeta("Tarot", "Rút bài tarot trực tuyến với năm kiểu trải bài, ý nghĩa đầy đủ 78 lá xuôi và ngược. Bài xáo ngay trên máy bạn, câu hỏi không gửi đi.", "/tarot");

const FEATURED = ["ke-kho", "nu-tu-te", "ngoi-sao", "mat-troi", "at-coc"];
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Rút bài tarot", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/tarot` };

export default function TarotPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="max-w-3xl text-5xl sm:text-6xl">Tarot</h1>
          <p className="mt-5 max-w-prose text-lg text-soft">Bảy mươi tám lá bài để tự đối thoại. Mỗi lá là một hình ảnh gợi mở; khi đặt cạnh câu hỏi của bạn, chúng giúp bạn nhìn vấn đề từ một góc khác.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/tarot/rut-bai">Rút bài</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/tarot/bai">Ý nghĩa 78 lá</Link></Button>
          </div>
        </div>
        <div className="flex justify-center text-[0.65rem] sm:text-xs" aria-hidden="true">
          {FEATURED.map((s, i) => (
            <div key={s} className="-ml-8 w-24 first:ml-0 sm:w-28" style={{ transform: `rotate(${(i - 2) * 7}deg) translateY(${Math.abs(i - 2) * 8}px)` }}>
              <CardFace card={DECK.find((c) => c.slug === s)!} />
            </div>
          ))}
        </div>
      </div>

      <section className="mt-20">
        <h2 className="text-3xl">Năm kiểu trải bài</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {SPREADS.map((s) => (
            <li key={s.id} className="border-t border-gold/40 pt-4">
              <h3 className="text-2xl">{s.name}</h3>
              <p className="mt-1 text-soft">{s.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl">Bộ bài</h2>
        <p className="mt-2 max-w-prose text-soft">22 lá Ẩn chính cho những chủ đề lớn, 56 lá Ẩn phụ chia bốn bộ cho đời sống hằng ngày.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SUITS.map((s) => (
            <li key={s.id} className="rounded-sm border border-line/70 bg-umber/50 p-4">
              <span className="block font-display text-2xl text-gold-soft">{s.name}</span>
              <span className="block text-sm text-muted">{s.en}, nguyên tố {s.element}</span>
              <span className="mt-2 block text-sm text-soft">{s.domain}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Một tấm gương, không phải lời phán</h2>
        <p className="mt-4 max-w-prose">Lá bài được rút ngẫu nhiên. Giá trị của tarot nằm ở những câu hỏi nó gợi ra cho bạn, không phải ở việc đoán trước tương lai. Câu hỏi và kết quả chỉ nằm trên màn hình của bạn.</p>
      </section>

      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {TAROT_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/tarot/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
