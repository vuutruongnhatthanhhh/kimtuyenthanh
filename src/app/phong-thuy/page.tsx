import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { Compass } from "@/modules/phong-thuy/components/compass";
import { ROOMS } from "@/modules/phong-thuy/data/principles";
import { STARS, starsFor } from "@/modules/phong-thuy/engine/bat-trach";
import { FENGSHUI_ARTICLES } from "@/modules/phong-thuy/knowledge/articles-index";

export const metadata = pageMeta("Phong thủy nhà cửa", "Xem hướng nhà hợp tuổi theo Bát Trạch, tra cung mệnh, gợi ý bố trí cửa, phòng ngủ, bếp, bàn thờ và xem năm làm nhà theo tục lệ Kim Lâu, Hoang Ốc, Tam Tai.", "/phong-thuy");

const FEATURES = [
  { name: "Hướng hợp tuổi", text: "Cung phi, Đông hay Tây tứ mệnh, bốn hướng tốt và bốn hướng kém trên vòng la bàn." },
  { name: "Đánh giá hướng nhà", text: "Chọn hướng hoặc nhập số độ la bàn: biết hướng nhà gặp sao nào, thuộc sơn nào, có hợp người không." },
  { name: "Bố trí từng phòng", text: "Gợi ý hướng cửa, đầu giường, bàn làm việc, bàn thờ, vị trí bếp và nhà vệ sinh theo tuổi." },
  { name: "Năm làm nhà", text: "Mười năm tới xét Kim Lâu, Hoang Ốc, Tam Tai theo tục lệ, kèm cách hiểu cho đúng mực." },
];
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Xem phong thủy nhà cửa", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/phong-thuy` };

export default function FengShuiPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="max-w-3xl text-5xl sm:text-6xl">Phong thủy nhà cửa</h1>
          <p className="mt-5 max-w-prose text-lg text-soft">Gió, nước và cách người xưa chọn chỗ ở. Xem hướng nhà hợp tuổi theo Bát Trạch, cách bố trí từng phòng, và những nguyên tắc giúp ngôi nhà sáng, thoáng, dễ sống.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/phong-thuy/xem-huong">Xem hướng hợp tuổi</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/phong-thuy/cung-menh">Tra cung mệnh</Link></Button>
          </div>
        </div>
        <Compass stars={starsFor(1)} center="Khảm" label="Ví dụ la bàn Bát Trạch cho cung Khảm" className="mx-auto w-64 sm:w-72" />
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
        <h2 className="text-3xl">Tám sao Bát Trạch</h2>
        <p className="mt-2 max-w-prose text-soft">Với mỗi người, tám hướng nhận tám sao: bốn sao tốt, bốn sao kém.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STARS.map((s) => (
            <li key={s.id} className="rounded-sm border border-line/70 bg-umber/50 p-4">
              <span className={s.good ? "block font-display text-2xl text-gold-soft" : "block font-display text-2xl text-soft"}>{s.name}</span>
              <span className={s.good ? "block text-sm text-moc" : "block text-sm text-hoa"}>{s.good ? "Hướng tốt" : "Hướng kém"}</span>
              <span className="mt-2 block text-sm text-soft">{s.suits}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl">Bố trí theo từng không gian</h2>
        <p className="mt-2 max-w-prose text-soft">Mỗi nguyên tắc đi kèm lý do thực tế, để bạn tự cân nhắc.</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {ROOMS.map((r) => <li key={r.id}><Link href={`/phong-thuy/nguyen-tac#${r.id}`} className="inline-block rounded-sm border border-line/70 px-3 py-1.5 text-soft hover:border-gold/60 hover:text-gold-soft">{r.name}</Link></li>)}
        </ul>
      </section>

      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Nhà sáng, thoáng, an toàn trước đã</h2>
        <p className="mt-4 max-w-prose">Phong thủy là quan niệm truyền thống. Kim Tuyền Thanh trình bày để bạn tham khảo, không khuyên đập phá sửa chữa tốn kém, và không bán vật phẩm “hóa giải”. Ngày sinh bạn nhập chỉ được tính trên máy bạn.</p>
      </section>

      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {FENGSHUI_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/phong-thuy/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
