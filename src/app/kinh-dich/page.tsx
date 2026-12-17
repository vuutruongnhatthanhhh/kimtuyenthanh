import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { LinesFigure } from "@/modules/kinh-dich/components/figure";
import { HEXAGRAMS } from "@/modules/kinh-dich/data/hexagrams";
import { TRIGRAMS } from "@/modules/kinh-dich/data/trigrams";
import { ICHING_ARTICLES } from "@/modules/kinh-dich/knowledge/articles-index";

export const metadata = pageMeta("Kinh Dịch", "Gieo quẻ Kinh Dịch trực tuyến bằng đồng xu hoặc theo Mai Hoa Dịch Số, đọc lời quẻ, lời hào của đủ 64 quẻ kèm diễn giải dễ hiểu.", "/kinh-dich");

const WAYS = [
  { name: "Gieo xu trực tuyến", text: "Ba đồng xu, sáu lần gieo, đúng xác suất như xu thật. Quẻ được gieo ngay trên máy bạn." },
  { name: "Tự gieo, nhập kết quả", text: "Bạn có đồng xu riêng và muốn tự tay gieo? Nhập tổng điểm sáu lần, Kim Tuyền Thanh lập quẻ và đọc giúp." },
  { name: "Theo thời gian", text: "Phép Mai Hoa Dịch Số: lập quẻ từ năm, tháng, ngày âm lịch và giờ, có ghi rõ từng bước tính." },
];
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Gieo quẻ Kinh Dịch", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/kinh-dich` };

export default function IchingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="max-w-3xl text-5xl sm:text-6xl">Kinh Dịch</h1>
          <p className="mt-5 max-w-prose text-lg text-soft">Sáu mươi tư quẻ và lời khuyên của người xưa. Mỗi quẻ là một tình thế; đọc nó để thấy mình đang đứng ở đâu và nên ứng xử thế nào cho hợp thời.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/kinh-dich/gieo-que">Gieo quẻ</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/kinh-dich/que">64 quẻ</Link></Button>
          </div>
        </div>
        <div className="flex items-end justify-center gap-6" aria-hidden="true">
          {[1, 2, 63, 64].map((n) => (
            <div key={n} className="text-center">
              <LinesFigure bits={HEXAGRAMS[n - 1].bits} className="w-14 sm:w-16" />
              <p className="mt-3 font-display text-lg text-gold-soft">{HEXAGRAMS[n - 1].han}</p>
            </div>
          ))}
        </div>
      </div>

      <section className="mt-20">
        <h2 className="text-3xl">Ba cách lập quẻ</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-3">
          {WAYS.map((w) => (
            <li key={w.name} className="border-t border-gold/40 pt-4">
              <h3 className="text-2xl">{w.name}</h3>
              <p className="mt-1 text-soft">{w.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl">Bát quái</h2>
        <p className="mt-2 max-w-prose text-soft">Tám quẻ đơn, mỗi quẻ ba hào, là nền của cả 64 quẻ.</p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {TRIGRAMS.map((t) => (
            <li key={t.id} className="flex items-center gap-4 rounded-sm border border-line/70 bg-umber/50 p-4">
              <LinesFigure bits={t.bits} count={3} className="w-10 shrink-0" />
              <div>
                <span className="block font-display text-2xl text-gold-soft">{t.name}</span>
                <span className="block text-sm text-soft">{t.image}, {t.element}</span>
                <span className="block text-xs text-muted">{t.quality}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Hỏi để hiểu, không để biết trước</h2>
        <p className="mt-4 max-w-prose">Người xưa dùng Kinh Dịch để xét thời thế và tự sửa mình. Kim Tuyền Thanh trình bày lời quẻ như một góc nhìn để suy ngẫm, không như lời phán định. Câu hỏi của bạn không được gửi đi; nó chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất.</p>
      </section>

      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {ICHING_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/kinh-dich/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
