import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { ARTICLES } from "@/modules/tu-vi/knowledge/articles-index";

export const metadata = pageMeta("Tử Vi Đẩu Số", "Lập lá số Tử Vi Đẩu Số 12 cung và đọc luận giải có cơ sở. Miễn phí, không cần đăng nhập.", "/tu-vi");

const STEPS = [
  ["Đổi lịch", "Ngày sinh được đổi sang âm lịch Việt Nam, rồi ra can chi của năm, tháng, ngày, giờ."],
  ["An cung và sao", "Từ tháng và giờ sinh định cung Mệnh, từ Mệnh định Cục, từ Cục và ngày sinh an mười bốn chính tinh cùng các phụ tinh."],
  ["Luận giải", "Từng cung được đọc cùng tam phương tứ chính. Mỗi nhận định đều mở ra được để xem cơ sở."],
];
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Lập lá số Tử Vi Đẩu Số", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/tu-vi` };

export default function TuViPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="max-w-3xl text-5xl sm:text-6xl">Tử Vi Đẩu Số</h1>
      <p className="mt-5 max-w-prose text-lg text-soft">Một lá số là tấm bản đồ mười hai cung, vẽ từ giờ khắc bạn chào đời. Kim Tuyền Thanh tính lá số theo quy tắc truyền thống và giải thích từng bước.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg"><Link href="/tu-vi/lap-la-so">Khởi lập lá số</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/tu-vi/kien-thuc">Đọc kiến thức</Link></Button>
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
        <h2 className="text-3xl">Nên đọc lá số như thế nào?</h2>
        <p className="mt-4 max-w-prose">Như đọc một bài thơ viết về mình: chỗ nào đúng thì nghĩ thêm, chỗ nào không thì bỏ qua. Tử Vi là quan niệm truyền thống, chưa được khoa học chứng minh có khả năng dự đoán tương lai. Đừng dựa vào lá số để quyết định chuyện sức khỏe, pháp lý hay tiền bạc.</p>
      </section>
      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/tu-vi/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
