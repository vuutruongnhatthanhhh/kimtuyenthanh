import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { PlateBadge } from "@/modules/bien-so-xe/components/plate-view";
import { PLATE_COLORS } from "@/modules/bien-so-xe/data/plates";
import { PLATE_ARTICLES } from "@/modules/bien-so-xe/knowledge/articles-index";

export const metadata = pageMeta("Biển số xe", "Xem ý nghĩa biển số xe ô tô, xe máy: dạng số đẹp, số nút, cặp số, quẻ Kinh Dịch, ngũ hành, hợp mệnh, màu xe hợp tuổi. Tra mã tỉnh và màu biển.", "/bien-so-xe");

const FEATURES = [
  { name: "Đọc biển số", text: "Tách mã tỉnh, sê-ri, số thứ tự; nhận ra ngũ quý, tứ quý, tam hoa, sảnh tiến, lặp, kép, gánh." },
  { name: "Nút, cặp số, âm dương", text: "Tính nút theo cách dân gian, tìm các cặp lộc phát, thần tài, ông địa và xem cân bằng âm dương." },
  { name: "Quẻ Kinh Dịch", text: "Lập quẻ từ các chữ số trên biển, ghi rõ từng bước, kèm quẻ biến và lời quẻ." },
  { name: "Hợp mệnh và màu xe", text: "Thêm ngày sinh chủ xe để so với mệnh nạp âm và xem màu xe hợp tuổi. So sánh tới ba biển." },
];
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Xem ý nghĩa biển số xe", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/bien-so-xe` };

export default function PlatePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="max-w-3xl text-5xl sm:text-6xl">Biển số xe</h1>
          <p className="mt-5 max-w-prose text-lg text-soft">Biển số không chỉ để đăng ký xe. Với nhiều người, đó còn là những con số mang ý nghĩa. Xem biển theo cách đọc dân gian, Kinh Dịch và ngũ hành, với từng bước tính rõ ràng.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/bien-so-xe/xem-bien">Xem ý nghĩa biển số</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/bien-so-xe/mau-xe">Màu xe hợp mệnh</Link></Button>
          </div>
        </div>
        <div aria-hidden="true" className="mx-auto flex flex-col items-center gap-4">
          <PlateBadge plate={{ kind: "o-to", code: "30", series: "A", number: "68686", province: null }} />
          <PlateBadge plate={{ kind: "xe-may", code: "59", series: "X1", number: "12345", province: null }} className="scale-90" />
        </div>
      </div>

      <section className="mt-20">
        <h2 className="text-3xl">Bạn nhận được gì</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <li key={f.name} className="border-t border-gold/40 pt-4">
              <h3 className="text-2xl">{f.name}</h3>
              <p className="mt-1 text-soft">{f.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl">Màu nền biển số</h2>
        <p className="mt-2 max-w-prose text-soft">Màu biển cho biết xe thuộc loại nào.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PLATE_COLORS.map((c) => (
            <li key={c.name} className="flex items-start gap-3 rounded-sm border border-line/70 bg-umber/50 p-4">
              <span aria-hidden="true" className="mt-0.5 grid h-7 w-12 shrink-0 place-items-center rounded-sm border-2 text-xs font-bold" style={{ background: c.bg, color: c.fg, borderColor: c.fg }}>29A</span>
              <span><span className="block text-ink">{c.name}</span><span className="block text-sm text-soft">{c.use}</span></span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm"><Link href="/bien-so-xe/ma-tinh" className="text-gold-soft underline-offset-4 hover:underline">Tra mã tỉnh trên biển số</Link></p>
      </section>

      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Biển đẹp, lái cẩn thận</h2>
        <p className="mt-4 max-w-prose">Ý nghĩa biển số là văn hóa dân gian, không có cơ sở khoa học. Kim Tuyền Thanh không chấm điểm, không bán biển hay dịch vụ “bấm biển”. Biển số và ngày sinh bạn nhập chỉ được tính trên máy bạn.</p>
      </section>

      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {PLATE_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/bien-so-xe/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
