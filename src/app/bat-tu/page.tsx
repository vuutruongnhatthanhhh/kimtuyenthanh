import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { BAZI_ARTICLES } from "@/modules/bat-tu/knowledge/articles-index";

export const metadata = pageMeta("Bát Tự – Tứ Trụ", "Lập lá số Bát Tự theo tiết khí: Nhật chủ, ngũ hành, thập thần, hợp xung, thần sát, đại vận và lưu niên. Miễn phí, không cần đăng nhập.", "/bat-tu");

const STEPS = [
  ["Tính tứ trụ", "Năm đổi tại Lập Xuân, tháng đổi theo mười hai tiết khí, tính theo thời điểm thiên văn chính xác đến phút."],
  ["Đọc Nhật chủ", "Can ngày là bạn. Mùa sinh và các chữ còn lại cho biết Nhật chủ mạnh hay yếu, cần nâng đỡ hay cần nơi tỏa sức."],
  ["Xem các chặng đời", "Đại vận mười năm và lưu niên từng năm gợi ý chủ đề của mỗi giai đoạn."],
];
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Lập lá số Bát Tự", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/bat-tu` };

export default function BatTuPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="max-w-3xl text-5xl sm:text-6xl">Bát Tự – Tứ Trụ</h1>
      <p className="mt-5 max-w-prose text-lg text-soft">Tám chữ can chi của năm, tháng, ngày, giờ sinh. Ít chữ hơn Tử Vi, nhưng mỗi chữ đều có vai trò rõ ràng trong quan hệ ngũ hành với chính bạn.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg"><Link href="/bat-tu/lap-la-so">Lập Bát Tự</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/bat-tu/kien-thuc">Đọc kiến thức</Link></Button>
      </div>
      <ol className="mt-20 grid gap-10 md:grid-cols-3">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="border-t border-gold/40 pt-5">
            <h2 className="text-2xl"><span className="mr-2 text-gold-soft">{i + 1}.</span>{t}</h2>
            <p className="mt-2 text-soft">{d}</p>
          </li>
        ))}
      </ol>
      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Bát Tự khác Tử Vi ở đâu?</h2>
        <p className="mt-4 max-w-prose">Tử Vi dùng lịch âm và hơn trăm sao biểu tượng xếp trên mười hai cung. Bát Tự dùng lịch tiết khí và chỉ tám chữ, đọc qua sinh khắc ngũ hành. Hai hệ thống bổ sung cho nhau; cùng một người có thể có năm Tử Vi và năm Bát Tự khác nhau nếu sinh quanh Tết.</p>
      </section>
      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {BAZI_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/bat-tu/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
