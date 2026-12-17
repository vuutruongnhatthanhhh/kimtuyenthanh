import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { ASTRO_ARTICLES } from "@/modules/chiem-tinh/knowledge/articles-index";
import { SIGNS } from "@/modules/chiem-tinh/knowledge/signs";

export const metadata = pageMeta("Chiêm tinh học", "Lập bản đồ sao phương Tây: cung Mặt Trời, Mặt Trăng, cung mọc, mười hành tinh, mười hai nhà và góc chiếu, tính theo thiên văn. Miễn phí, không cần đăng nhập.", "/chiem-tinh");

const STEPS = [
  ["Tính bầu trời", "Vị trí Mặt Trời, Mặt Trăng và tám hành tinh theo thiên văn, đúng phút và đúng nơi bạn sinh."],
  ["Đọc bộ ba chính", "Mặt Trời là con người cốt lõi, Mặt Trăng là cảm xúc, cung mọc là phong thái bên ngoài."],
  ["Hiểu toàn cảnh", "Mười hai nhà, các góc chiếu và sự cân bằng bốn nguyên tố trong bản đồ của bạn."],
];
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Lập bản đồ sao", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/chiem-tinh` };

export default function ChiemTinhPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="max-w-3xl text-5xl sm:text-6xl">Chiêm tinh học</h1>
      <p className="mt-5 max-w-prose text-lg text-soft">Bầu trời lúc bạn chào đời, đọc theo truyền thống chiêm tinh phương Tây. Không chỉ cung hoàng đạo quen thuộc, mà cả Mặt Trăng, cung mọc và mười hành tinh.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg"><Link href="/chiem-tinh/lap-ban-do">Lập bản đồ sao</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/chiem-tinh/kien-thuc">Đọc kiến thức</Link></Button>
      </div>
      <ol className="mt-20 grid gap-10 md:grid-cols-3">
        {STEPS.map(([t, d], i) => (
          <li key={t} className="border-t border-gold/40 pt-5">
            <h2 className="text-2xl"><span className="mr-2 text-gold-soft">{i + 1}.</span>{t}</h2>
            <p className="mt-2 text-soft">{d}</p>
          </li>
        ))}
      </ol>
      <section className="mt-20">
        <h2 className="text-3xl">Mười hai cung hoàng đạo</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {SIGNS.map((s) => (
            <li key={s.latin} className="rounded-sm border border-line/70 bg-umber/50 p-4">
              <span aria-hidden="true" className="text-3xl text-gold-soft" style={{ fontFamily: '"Segoe UI Symbol", "Noto Sans Symbols 2", "Apple Symbols", sans-serif' }}>{s.glyph}</span>
              <span className="mt-1 block text-ink">{s.name}</span>
              <span className="block text-sm text-muted">{s.dates}</span>
              <span className="mt-1 block text-sm text-soft">{s.keywords}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Tính ngay trên máy bạn</h2>
        <p className="mt-4 max-w-prose">Vị trí hành tinh được tính bằng công thức thiên văn ngay trên trình duyệt. Ngày giờ và nơi sinh không gửi lên máy chủ, không đưa vào đường dẫn; kết quả chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất.</p>
      </section>
      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {ASTRO_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/chiem-tinh/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
