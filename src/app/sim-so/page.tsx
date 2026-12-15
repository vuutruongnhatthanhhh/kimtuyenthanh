import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { COMBOS, DIGITS, PATTERN_INFO } from "@/modules/sim-so/data/numbers";
import { SIM_ARTICLES } from "@/modules/sim-so/knowledge/articles-index";

export const metadata = pageMeta("Sim số", "Xem ý nghĩa sim số điện thoại: ý nghĩa từng con số, dạng đuôi đẹp, quẻ Kinh Dịch, âm dương, số nút, ngũ hành và độ hợp mệnh. So sánh nhiều số, tra đầu số nhà mạng.", "/sim-so");

const TONE: Record<Element, string> = { kim: "text-kim", moc: "text-moc", thuy: "text-thuy", hoa: "text-hoa", tho: "text-tho" };
const FEATURES = [
  { name: "Ý nghĩa từng con số", text: "Mười chữ số được đọc theo âm Hán Việt, dân gian và hành theo Hà Đồ." },
  { name: "Dạng đuôi và cặp số", text: `Nhận ra ${PATTERN_INFO.length} dạng đuôi (tứ quý, tam hoa, số tiến, taxi…) và ${COMBOS.length} cặp, cụm số quen thuộc.` },
  { name: "Quẻ Kinh Dịch", text: "Lập quẻ theo Mai Hoa từ mười chữ số, ghi rõ từng bước, kèm quẻ biến và liên kết tới lời quẻ." },
  { name: "Hợp mệnh và so sánh", text: "Thêm ngày sinh để so dãy số với mệnh nạp âm. Nhập tới ba số để đặt cạnh nhau." },
];
const jsonLd = { "@context": "https://schema.org", "@type": "Service", name: "Xem ý nghĩa sim số", provider: { "@type": "Organization", name: SITE.name }, areaServed: "VN", url: `${SITE.url}/sim-so` };

export default function SimPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="max-w-3xl text-5xl sm:text-6xl">Sim số</h1>
          <p className="mt-5 max-w-prose text-lg text-soft">Vì sao 68 là lộc phát, 79 là thần tài? Xem ý nghĩa dãy số điện thoại theo cách đọc dân gian, Kinh Dịch và ngũ hành, với từng bước tính rõ ràng.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/sim-so/xem-sim">Xem ý nghĩa sim</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/sim-so/y-nghia">Ý nghĩa con số</Link></Button>
          </div>
        </div>
        <div aria-hidden="true" className="mx-auto grid w-64 grid-cols-5 gap-2 rounded-sm border border-gold/40 bg-umber/50 p-4 sm:w-72">
          {DIGITS.map((d) => (
            <span key={d.d} className="text-center">
              <span className={cn("block font-display text-4xl", TONE[d.element])}>{d.d}</span>
              <span className="block text-[0.65rem] text-muted">{d.word.split(",")[0]}</span>
            </span>
          ))}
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
        <h2 className="text-3xl">Những cặp số quen thuộc</h2>
        <p className="mt-2 max-w-prose text-soft">Tên gọi lưu truyền trong dân gian và giới buôn bán.</p>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {COMBOS.filter((c) => c.code.length === 2).slice(0, 8).map((c) => (
            <li key={c.code} className="rounded-sm border border-line/70 bg-umber/50 p-4">
              <span className="block font-display text-3xl text-gold-soft">{c.code}</span>
              <span className="block text-sm text-soft">{c.name}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm"><Link href="/sim-so/y-nghia#cap-so" className="text-gold-soft underline-offset-4 hover:underline">Xem đủ {COMBOS.length} cặp và cụm số</Link> · <Link href="/sim-so/dau-so" className="text-gold-soft underline-offset-4 hover:underline">Đầu số nhà mạng</Link></p>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl">Hành của các con số</h2>
        <p className="mt-2 max-w-prose text-soft">Theo Hà Đồ, mười con số chia về năm hành.</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {(["thuy", "hoa", "moc", "kim", "tho"] as Element[]).map((e) => <li key={e} className="rounded-sm border border-line/70 px-3 py-1.5"><span className={TONE[e]}>{ELEMENT_NAMES[e]}</span> <span className="text-soft">{DIGITS.filter((d) => d.element === e).map((d) => d.d).join(", ")}</span></li>)}
        </ul>
      </section>

      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Một con số không đổi được vận</h2>
        <p className="mt-4 max-w-prose">Ý nghĩa con số là văn hóa dân gian, thú vị để tìm hiểu nhưng không có cơ sở khoa học. Kim Tuyền Thanh không chấm điểm, không bán sim, không khuyên đổi số. Số điện thoại và ngày sinh bạn nhập chỉ được tính trên máy bạn.</p>
      </section>

      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {SIM_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/sim-so/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
