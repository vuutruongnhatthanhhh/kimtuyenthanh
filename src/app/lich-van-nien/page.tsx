import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { SITE, pageMeta } from "@/config/site";
import { formatDate } from "@/lib/utils";
import { BRANCHES, nameOf } from "@/modules/lich/can-chi";
import { MonthCalendar } from "@/modules/lich-van-nien/components/month-calendar";
import { TERMS } from "@/modules/lich-van-nien/data/tables";
import { WEEKDAYS, dayInfo } from "@/modules/lich-van-nien/engine/day";
import { CALENDAR_ARTICLES } from "@/modules/lich-van-nien/knowledge/articles-index";
import { todayVn } from "@/modules/lich-van-nien/today";
import { jsonLdHtml, ORG_ID } from "@/lib/seo";

export const metadata = pageMeta("Lịch vạn niên", "Lịch âm dương Việt Nam 1900–2100: ngày âm lịch, can chi, tiết khí, ngày giờ hoàng đạo, trực, nhị thập bát tú, ngày lễ tết; chọn ngày tốt theo việc.", "/lich-van-nien");
// Lịch mở sẵn ở ngày hôm nay (giờ Việt Nam) nên trang dựng theo từng yêu cầu.
export const dynamic = "force-dynamic";

const TOOLS = [
  { href: "/lich-van-nien/xem-ngay", name: "Xem ngày", text: "Nhập một ngày âm hoặc dương lịch, xem đầy đủ can chi, trực, sao, giờ hoàng đạo." },
  { href: "/lich-van-nien/ngay-tot", name: "Chọn ngày tốt", text: "Ngày hoàng đạo hợp việc cưới hỏi, khai trương, động thổ, về nhà mới, xuất hành." },
  { href: "/lich-van-nien/tiet-khi", name: "24 tiết khí", text: "Ngày giờ giao tiết theo giờ Việt Nam cho từng năm, kèm ý nghĩa mùa vụ." },
  { href: "/lich-van-nien/ngay-le", name: "Ngày lễ trong năm", text: "Lễ tết âm lịch đổi sẵn sang dương lịch, ngày nghỉ lễ chính thức." },
];

export default function CalendarPage() {
  const today = todayVn();
  const info = dayInfo(today);
  const good = info.hours.filter((h) => h.hoangDao).map((h) => BRANCHES[h.branch]).join(", ");
  const jsonLd = { "@context": "https://schema.org", "@type": "WebApplication", name: "Lịch vạn niên", applicationCategory: "LifestyleApplication", inLanguage: "vi", provider: { "@id": ORG_ID }, url: `${SITE.url}/lich-van-nien`, offers: { "@type": "Offer", price: "0", priceCurrency: "VND" } };
  return (
    <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <div className="grid items-end gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="text-5xl sm:text-6xl">Lịch vạn niên</h1>
          <p className="mt-5 max-w-prose text-lg text-soft">Âm lịch Việt Nam tính theo giờ UTC+7, từ năm 1900 đến 2100. Mỗi ngày có can chi, tiết khí, ngày giờ hoàng đạo, trực, sao và các ngày lễ tết.</p>
        </div>
        <p className="border-l-2 border-gold pl-5 text-sm text-soft" aria-label="Hôm nay">
          <span className="block font-display text-2xl text-ink">{WEEKDAYS[info.weekday]}, {formatDate(today)}</span>
          Âm lịch {info.lunar.day}/{info.lunar.month}{info.lunar.isLeapMonth ? " nhuận" : ""} năm {nameOf(info.year)} · ngày {nameOf(info.day)}
          <span className="block">Tiết {TERMS[info.term.index].name} · giờ hoàng đạo: {good}</span>
        </p>
      </div>

      <div className="mt-12">
        <MonthCalendar today={today} />
      </div>

      <section className="mt-20">
        <h2 className="text-3xl">Công cụ</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <li key={t.href} className="border-t border-gold/40 pt-4">
              <Link href={t.href} className="group block">
                <h3 className="text-2xl group-hover:text-gold-soft">{t.name}</h3>
                <p className="mt-1 text-soft">{t.text}</p>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg"><Link href="/lich-van-nien/ngay-tot">Chọn ngày tốt</Link></Button>
          <Button asChild size="lg" variant="outline"><Link href="/lich-van-nien/xem-ngay">Xem một ngày</Link></Button>
        </div>
      </section>

      <section className="parchment old-frame mt-20 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Lịch để hiểu, không để lo</h2>
        <p className="mt-4 max-w-prose">Hoàng đạo, trực, sao và các ngày kiêng là quy ước của lịch vạn sự xưa, được ghi lại để bạn hiểu phong tục và tham khảo khi gia đình muốn chọn ngày. Ngày nào cũng là ngày bình thường để học tập, làm việc và gặp gỡ. Kim Tuyền Thanh không bán dịch vụ “xem ngày cải vận”.</p>
      </section>

      <section className="mt-20">
        <CloudDivider />
        <h2 className="mt-4 text-3xl">Kiến thức nền</h2>
        <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-12">
          {CALENDAR_ARTICLES.map((a) => <li key={a.slug} className="border-t border-line/70"><Link href={`/lich-van-nien/kien-thuc/${a.slug}`} className="block py-4 text-lg hover:text-gold-soft">{a.title}</Link></li>)}
        </ul>
      </section>
    </div>
  );
}
