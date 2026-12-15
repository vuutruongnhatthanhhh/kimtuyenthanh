import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { NAME_WORDS } from "@/modules/dat-ten/data/names";
import { NAMING_ARTICLES } from "@/modules/dat-ten/knowledge/articles-index";

export const metadata = pageMeta("Đặt tên", "Gợi ý tên cho bé theo ý nghĩa Hán Việt, ngũ hành hợp mệnh và âm điệu; phân tích họ tên từng chữ; từ điển tên; tục kiêng húy và quy định pháp luật về họ tên.", "/dat-ten");

const TEXT: Record<Element, string> = { kim: "text-kim", moc: "text-moc", thuy: "text-thuy", hoa: "text-hoa", tho: "text-tho" };
const FEATURES = [
  { name: "Gợi ý tên cho bé", text: "Chọn điều gia đình mong cho con, thêm ngày sinh dự kiến: Kim Tuyền Thanh ghép chữ đệm và tên, ưu tiên ý nghĩa, hành hợp mệnh và âm điệu." },
  { name: "Phân tích họ tên", text: "Nghĩa Hán Việt từng chữ, thanh bằng trắc, so hành với mệnh và các con số Thần số học của tên." },
  { name: "Từ điển tên", text: `${NAME_WORDS.length} chữ thường dùng, có chữ Hán, ý nghĩa, hành theo bộ thủ; lọc theo giới tính, hành, ý nghĩa.` },
  { name: "Phong tục và pháp luật", text: "Tục kiêng húy, tên ở nhà, quy định của Bộ luật Dân sự về họ tên." },
];
const SAMPLE = ["Minh", "An", "Hà", "Lâm", "Sơn", "Kim"].map((w) => NAME_WORDS.find((x) => x.word === w)!);
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Gợi ý và phân tích tên", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/dat-ten` };

export default function NamingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="max-w-3xl text-5xl sm:text-6xl">Đặt tên</h1>
          <p className="mt-5 max-w-prose text-lg text-soft">Cái tên là món quà đầu tiên cha mẹ dành cho con. Tìm chữ mang ý nghĩa gia đình mong muốn, đọc lên êm tai, và nếu muốn, hợp với mệnh của bé.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/dat-ten/goi-y">Gợi ý tên cho bé</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/dat-ten/phan-tich">Phân tích họ tên</Link></Button>
          </div>
        </div>
        <ul aria-label="Ví dụ chữ trong từ điển" className="mx-auto grid w-64 grid-cols-3 gap-2 sm:w-72">
          {SAMPLE.map((w) => (
            <li key={w.han} className="rounded-sm border border-line/70 bg-umber/50 p-2 text-center">
              <span className="block font-display text-3xl text-gold-soft" lang="zh-Hant">{w.han}</span>
              <span className="block text-sm text-ink">{w.word}</span>
              <span className={cn("block text-xs", w.element ? TEXT[w.element] : "text-muted")}>{w.element ? ELEMENT_NAMES[w.element] : "—"}</span>
            </li>
          ))}
        </ul>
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
        <h2 className="text-3xl">Bốn điều khi chọn tên</h2>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[["Ý nghĩa", "Chữ Hán Việt mang điều gia đình mong cho con."], ["Âm điệu", "Bằng trắc hài hòa, đọc to lên thấy dễ nghe."], ["Phong tục", "Không trùng tên ông bà, người lớn trong họ."], ["Thực tế", "Dễ viết, bỏ dấu vẫn đẹp, không quá dài."]].map(([t, d], i) => (
            <li key={t} className="rounded-sm border border-line/70 bg-umber/50 p-4">
              <span className="font-display text-3xl text-gold">{i + 1}</span>
              <span className="mt-1 block font-display text-xl text-ink">{t}</span>
              <span className="mt-1 block text-sm text-soft">{d}</span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm"><Link href="/dat-ten/tu-dien" className="text-gold-soft underline-offset-4 hover:underline">Mở từ điển tên</Link></p>
      </section>

      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Tên đẹp nhất là tên được gọi bằng yêu thương</h2>
        <p className="mt-4 max-w-prose">Ngũ hành và con số chỉ là quan niệm để tham khảo. Kim Tuyền Thanh không bán dịch vụ “đặt tên cải vận”, và không có cái tên nào “khắc” cha mẹ. Họ tên và ngày sinh bạn nhập chỉ được tính trên máy bạn.</p>
      </section>

      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {NAMING_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/dat-ten/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
