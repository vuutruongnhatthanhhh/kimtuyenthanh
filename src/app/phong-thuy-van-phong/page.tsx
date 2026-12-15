import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { FourSymbols } from "@/modules/phong-thuy-van-phong/components/four-symbols";
import { CHECKS } from "@/modules/phong-thuy-van-phong/data/checks";
import { PLANTS } from "@/modules/phong-thuy-van-phong/data/plants";
import { OFFICE_SPACES } from "@/modules/phong-thuy-van-phong/data/spaces";
import { GOALS } from "@/modules/phong-thuy-van-phong/engine/desk";
import { OFFICE_ARTICLES } from "@/modules/phong-thuy-van-phong/knowledge/articles-index";
import { STARS } from "@/modules/phong-thuy/engine/bat-trach";

export const metadata = pageMeta("Phong thủy văn phòng", "Xem hướng bàn làm việc hợp tuổi theo mục tiêu công việc, tự kiểm tra chỗ ngồi theo Tứ tượng, bố trí văn phòng, phòng giám đốc và chọn cây xanh hợp mệnh.", "/phong-thuy-van-phong");

const FEATURES = [
  { name: "Hướng ngồi hợp tuổi", text: "Bốn hướng tốt theo cung phi, xếp thứ tự theo việc bạn cần nhất: phát triển, ổn định, giao tiếp hay tập trung." },
  { name: "Đánh giá chỗ đang ngồi", text: `Chọn hướng hoặc nhập số độ la bàn, trả lời ${CHECKS.length} câu hỏi về chỗ ngồi để biết điều gì nên giữ, điều gì nên chỉnh.` },
  { name: "Màu sắc và cây hợp mệnh", text: `Màu nên dùng theo ngũ hành và ${PLANTS.length} loại cây văn phòng kèm nhu cầu ánh sáng, cách tưới.` },
  { name: "Bố trí cả văn phòng", text: "Cửa và lễ tân, phòng giám đốc, khu làm việc chung, phòng họp, góc làm việc ở nhà." },
];
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Xem phong thủy văn phòng", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/phong-thuy-van-phong` };
const starName = (id: string) => STARS.find((s) => s.id === id)?.name ?? id;

export default function OfficePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="max-w-3xl text-5xl sm:text-6xl">Phong thủy văn phòng</h1>
          <p className="mt-5 max-w-prose text-lg text-soft">Một chỗ ngồi có điểm tựa phía sau, khoảng trống phía trước, đủ sáng và gọn gàng. Xem hướng bàn làm việc hợp tuổi, tự kiểm tra chỗ ngồi và chọn cây hợp mệnh.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/phong-thuy-van-phong/ban-lam-viec">Xem bàn làm việc hợp tuổi</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/phong-thuy-van-phong/cay-hop-menh">Cây hợp mệnh</Link></Button>
          </div>
        </div>
        <FourSymbols className="mx-auto w-64 sm:w-72" />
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
        <h2 className="text-3xl">Hướng ngồi theo mục tiêu</h2>
        <p className="mt-2 max-w-prose text-soft">Bốn hướng tốt của mỗi người mang bốn sắc thái. Chọn mục tiêu, Kim Tuyền Thanh xếp hướng phù hợp lên trước.</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {GOALS.map((g) => (
            <li key={g.id} className="rounded-sm border border-line/70 bg-umber/50 p-4">
              <span className="block font-display text-2xl text-gold-soft">{g.name}</span>
              <span className="mt-1 block text-sm text-soft">{g.about}</span>
              <span className="mt-3 block text-sm text-moc">Ưu tiên {starName(g.order[0])}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl">Bố trí theo từng khu vực</h2>
        <p className="mt-2 max-w-prose text-soft">Mỗi nguyên tắc đi kèm lý do thực tế, để bạn tự cân nhắc.</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {OFFICE_SPACES.map((r) => <li key={r.id}><Link href={`/phong-thuy-van-phong/bo-tri#${r.id}`} className="inline-block rounded-sm border border-line/70 px-3 py-1.5 text-soft hover:border-gold/60 hover:text-gold-soft">{r.name}</Link></li>)}
        </ul>
      </section>

      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Ngồi thoải mái trước, hướng sau</h2>
        <p className="mt-4 max-w-prose">Phong thủy là quan niệm truyền thống. Ánh sáng, tư thế ngồi và sự yên tĩnh ảnh hưởng đến công việc rõ hơn mọi phương hướng. Kim Tuyền Thanh không bán vật phẩm “hóa giải”, và ngày sinh bạn nhập chỉ được tính trên máy bạn.</p>
      </section>

      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {OFFICE_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/phong-thuy-van-phong/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
