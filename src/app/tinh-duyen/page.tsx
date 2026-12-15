import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { COMPAT_ARTICLES } from "@/modules/tinh-duyen/knowledge/articles-index";

export const metadata = pageMeta("Tình duyên – Hôn nhân", "Xem tuổi vợ chồng, so mệnh nạp âm, cung phi, Bát Tự và Thần số học của hai người, kèm căn cứ từng nhận định. Không chấm điểm, không phán hợp hay không hợp.", "/tinh-duyen");

const VIEWS = [
  ["Xem tuổi", "Mệnh nạp âm sinh khắc, thiên can hợp xung, địa chi tam hợp, lục hợp, tứ hành xung."],
  ["Cung phi Bát trạch", "Quẻ mệnh của mỗi người và sao khi ghép đôi, nhóm Đông hay Tây tứ mệnh."],
  ["Bát Tự", "Nhật chủ, cung phối ngẫu và ngũ hành hai người bổ trợ cho nhau."],
  ["Thần số học", "Con số chủ đạo và năm cá nhân của hai người."],
  ["Năm cưới theo tục lệ", "Kim Lâu, Tam tai, năm xung tuổi trong sáu năm tới."],
  ["Gợi ý trò chuyện", "Những câu hỏi nên cùng nhau trả lời, chọn theo điểm khác biệt."],
];
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Xem tình duyên hai người", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/tinh-duyen` };

export default function TinhDuyenPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="max-w-3xl text-5xl sm:text-6xl">Tình duyên – Hôn nhân</h1>
      <p className="mt-5 max-w-prose text-lg text-soft">Đặt hai ngày sinh cạnh nhau theo nhiều phép xem truyền thống. Không có điểm số, không có lời phán “hợp” hay “khắc”: chỉ có những điểm thuận, những điểm cần lưu ý và căn cứ của từng điều.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg"><Link href="/tinh-duyen/xem">Xem tình duyên</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/tinh-duyen/kien-thuc">Đọc kiến thức</Link></Button>
      </div>
      <ul className="mt-20 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:grid-cols-3">
        {VIEWS.map(([t, d]) => (
          <li key={t} className="border-t border-gold/40 pt-5">
            <h2 className="text-2xl">{t}</h2>
            <p className="mt-2 text-soft">{d}</p>
          </li>
        ))}
      </ul>
      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Một tấm gương, không phải bản án</h2>
        <p className="mt-4 max-w-prose">Các phép xem thường cho tín hiệu trái ngược nhau, vì chúng đến từ những truyền thống khác nhau. Hãy dùng kết quả như cái cớ để hai người hiểu nhau hơn. Kim Tuyền Thanh không lưu ngày sinh và không đưa vào đường dẫn.</p>
      </section>
      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {COMPAT_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/tinh-duyen/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
