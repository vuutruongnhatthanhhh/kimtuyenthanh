import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { NUMEROLOGY_ARTICLES } from "@/modules/than-so-hoc/knowledge/articles-index";
import { LIFE_PATH } from "@/modules/than-so-hoc/knowledge/life-path";

export const metadata = pageMeta("Thần số học", "Tính thần số học Pythagoras từ họ tên và ngày sinh: con số chủ đạo, sứ mệnh, linh hồn, biểu đồ ngày sinh, đỉnh cao và năm cá nhân. Miễn phí, không cần đăng nhập.", "/than-so-hoc");

const STEPS = [
  ["Con số chủ đạo", "Rút gọn ngày, tháng, năm sinh thành một con số từ 1 đến 9, hoặc số Master 11, 22, 33."],
  ["Các con số từ tên", "Quy đổi từng chữ cái trong họ tên khai sinh để có Sứ mệnh, Linh hồn và Nhân cách."],
  ["Chu kỳ đời người", "Bốn đỉnh cao, bốn thử thách và năm cá nhân trong chu kỳ chín năm."],
];
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Tính thần số học", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/than-so-hoc` };

export default function ThanSoHocPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="max-w-3xl text-5xl sm:text-6xl">Thần số học</h1>
      <p className="mt-5 max-w-prose text-lg text-soft">Ngày sinh và họ tên, quy về những con số từ 1 đến 9 theo hệ Pythagoras. Mỗi con số là một gợi ý về cách bạn suy nghĩ, cảm nhận và hành động.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg"><Link href="/than-so-hoc/tinh">Tính thần số học</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/than-so-hoc/kien-thuc">Đọc kiến thức</Link></Button>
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
        <h2 className="text-3xl">Mười hai con số chủ đạo</h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33].map((n) => (
            <li key={n} className="rounded-sm border border-line/70 bg-umber/50 p-4">
              <span className="font-display text-4xl text-gold-soft">{n}</span>
              <span className="mt-1 block text-ink">{LIFE_PATH[n].title.replace(/ \(số chủ đạo \d+\)/, "")}</span>
              <span className="block text-sm text-soft">{LIFE_PATH[n].keywords}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Riêng tư ngay trên máy bạn</h2>
        <p className="mt-4 max-w-prose">Phép tính chạy trên trình duyệt. Họ tên và ngày sinh không gửi lên máy chủ và không đưa vào đường dẫn. Kết quả chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất.</p>
      </section>
      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {NUMEROLOGY_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/than-so-hoc/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
