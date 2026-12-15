import Link from "next/link";
import { Table } from "@/components/shared/article-parts";
import { Page } from "@/components/shared/page";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { PLANTS } from "@/modules/phong-thuy-van-phong/data/plants";
import { plantFit } from "@/modules/phong-thuy-van-phong/engine/desk";
import { CONTROLLED_BY, GENERATED_BY } from "@/modules/phong-thuy/engine/bat-trach";

export const metadata = pageMeta("Cây phong thủy văn phòng hợp mệnh", "Mười sáu loại cây văn phòng phổ biến: hành theo phong thủy, cây hợp từng mệnh Kim, Mộc, Thủy, Hỏa, Thổ, nhu cầu ánh sáng, cách tưới và lưu ý an toàn.", "/phong-thuy-van-phong/cay-hop-menh");

const ELEMENTS: Element[] = ["kim", "moc", "thuy", "hoa", "tho"];
const TONE: Record<Element, string> = { kim: "text-kim", moc: "text-moc", thuy: "text-thuy", hoa: "text-hoa", tho: "text-tho" };

export default function PlantsPage() {
  return (
    <Page title="Cây hợp mệnh" lead="Phong thủy gán hành cho cây theo màu lá, màu hoa và cách trồng. Chọn cây theo mệnh, nhưng đặt đúng chỗ đủ sáng để cây sống khỏe.">
      <nav aria-label="Chọn mệnh" className="mb-10">
        <ul className="flex flex-wrap gap-2">
          {ELEMENTS.map((e) => <li key={e}><a href={`#menh-${e}`} className="inline-block rounded-sm border border-line/70 px-3 py-1.5 text-soft hover:border-gold/60 hover:text-gold-soft">Mệnh {ELEMENT_NAMES[e]}</a></li>)}
          <li><a href="#tat-ca" className="inline-block rounded-sm border border-line/70 px-3 py-1.5 text-soft hover:border-gold/60 hover:text-gold-soft">Tất cả cây</a></li>
        </ul>
      </nav>

      <div className="space-y-12">
        {ELEMENTS.map((e) => {
          const fit = PLANTS.filter((p) => plantFit(e, p) === "hop");
          const careful = PLANTS.filter((p) => plantFit(e, p) === "can-nhac");
          return (
            <section key={e} id={`menh-${e}`} aria-labelledby={`menh-${e}-h`} className="scroll-mt-24 border-t border-line/70 pt-6">
              <h2 id={`menh-${e}-h`} className={`text-3xl ${TONE[e]}`}>Mệnh {ELEMENT_NAMES[e]}</h2>
              <p className="mt-2 max-w-[68ch] text-soft">Hợp cây mang hành {ELEMENT_NAMES[e]} (cùng mệnh) hoặc hành {ELEMENT_NAMES[GENERATED_BY[e]]} (sinh ra {ELEMENT_NAMES[e]}). Cây chỉ mang hành {ELEMENT_NAMES[CONTROLLED_BY[e]]} được xem là khắc mệnh.</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {fit.map((p) => (
                  <li key={p.id} className="rounded-sm border border-line/70 bg-umber/50 p-4">
                    <span className="block font-display text-xl text-ink">{p.name}</span>
                    <span className="block text-sm text-muted italic">{p.latin}</span>
                    <span className="mt-2 block text-sm text-soft">{p.why}. {p.light}.</span>
                  </li>
                ))}
              </ul>
              {careful.length > 0 && <p className="mt-3 text-sm text-muted">Theo quan niệm nên cân nhắc: {careful.map((p) => p.name).join(", ")}. Nếu bạn thích, vẫn có thể đặt kèm cây hợp mệnh.</p>}
            </section>
          );
        })}
      </div>

      <section id="tat-ca" aria-labelledby="tat-ca-h" className="mt-16 scroll-mt-24">
        <h2 id="tat-ca-h" className="text-3xl">Tất cả cây</h2>
        <p className="mt-2 max-w-[68ch] text-soft">Hành gán theo màu chủ đạo, theo cách các danh sách phổ biến thường làm. Cách tưới chỉ là gợi ý cho phòng máy lạnh; hãy xem độ ẩm đất trước khi tưới.</p>
        <Table head={["Cây", "Hành", "Ánh sáng", "Tưới", "Quan niệm", "Lưu ý"]} rows={PLANTS.map((p) => [p.name, p.elements.map((x) => ELEMENT_NAMES[x]).join(", "), p.light, p.water, p.folk, p.caution ?? "Không có lưu ý đặc biệt"])} />
      </section>

      <section className="parchment old-frame mt-16 rounded-sm p-6 sm:p-8">
        <h2 className="text-2xl">Cây không thay được thông gió</h2>
        <p className="mt-3 max-w-prose">Vài chậu cây giúp không gian dễ chịu hơn, nhưng lượng chất ô nhiễm chúng hấp thụ trong một căn phòng thật rất nhỏ so với việc mở cửa hay bật quạt thông gió. Kim Tuyền Thanh không bán cây hay vật phẩm phong thủy.</p>
      </section>

      <div className="mt-12 flex flex-wrap items-center gap-4">
        <Button asChild><Link href="/phong-thuy-van-phong/ban-lam-viec">Xem mệnh và hướng ngồi của bạn</Link></Button>
        <Link href="/phong-thuy-van-phong/kien-thuc/cay-xanh-van-phong" className="text-soft underline-offset-4 hover:text-gold-soft hover:underline">Đọc thêm về cây xanh văn phòng</Link>
      </div>
    </Page>
  );
}
