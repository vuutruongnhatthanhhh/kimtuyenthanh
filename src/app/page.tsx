import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Astrolabe } from "@/components/decorative/astrolabe";
import { CloudDivider, GoldDust, ServiceGlyph } from "@/components/decorative/ornaments";
import { ProfileInvite } from "@/components/shared/profile-invite";
import { Button } from "@/components/ui/button";
import { SERVICES, type Service } from "@/config/services";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";
import { ARTICLES } from "@/modules/tu-vi/knowledge/articles-index";
import { jsonLdHtml, siteGraph } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/", siteName: SITE.name, locale: "vi_VN", type: "website", title: `${SITE.name} – ${SITE.slogan}`, description: SITE.description, images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE.name }] } };

const QUICK = [
  { label: "Lập lá số tử vi", note: "Từ ngày và giờ sinh", href: "/tu-vi/lap-la-so" },
  { label: "Lập Bát Tự", note: "Tứ trụ, ngũ hành, đại vận", href: "/bat-tu/lap-la-so" },
  { label: "Tính thần số học", note: "Con số chủ đạo, năm cá nhân", href: "/than-so-hoc/tinh" },
  { label: "Ngũ hành nạp âm", note: "Theo năm sinh âm lịch", href: "/tra-cuu#nap-am" },
  { label: "Đổi lịch âm dương", note: "Lịch Việt Nam, có tháng nhuận", href: "/tra-cuu#doi-lich" },
];

/** Vị trí từng dịch vụ trong lưới bento (desktop 6 cột). */
const SPAN: Record<string, string> = {
  "bat-tu": "lg:col-span-2", "than-so-hoc": "lg:col-span-1", "tinh-duyen": "lg:col-span-1",
  "phong-thuy": "lg:col-span-2", "lich-van-nien": "lg:col-span-1", "dat-ten": "lg:col-span-1",
  "chiem-tinh": "lg:col-span-1", "kinh-dich": "lg:col-span-1", tarot: "lg:col-span-1", "tro-ly-ai": "lg:col-span-2", "cua-hang": "lg:col-span-2",
};

function ServiceTile({ s }: { s: Service }) {
  const wide = SPAN[s.slug] === "lg:col-span-2";
  const active = s.status === "active";
  return (
    <li className={cn("reveal", SPAN[s.slug])}>
      <Link
        href={`/${s.slug}`}
        className={cn(
          "group flex h-full gap-4 overflow-hidden rounded-sm border p-5 transition-[border-color,box-shadow,background-color] duration-300 hover:border-gold/70 hover:bg-raised hover:shadow-[0_0_34px_-12px_#c6a15b]",
          active ? "border-gold/50 bg-raised" : "border-line/70 bg-umber",
          wide ? "items-center" : "flex-col",
        )}
      >
        <ServiceGlyph slug={s.slug} className={cn("shrink-0 text-gold/80 transition-colors group-hover:text-gold-soft", wide ? "size-20" : "size-11")} />
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="text-xl text-ink">{s.name}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-soft">{s.short}</p>
          <p className={cn("mt-auto pt-3 text-sm transition-colors group-hover:text-gold-soft", active ? "font-medium text-gold-soft" : "text-muted")}>{active ? "Đang mở" : "Sắp ra mắt"}</p>
        </div>
      </Link>
    </li>
  );
}

/** Minh họa lưới lá số 4×4 trên nền giấy cổ. */
function ChartSketch({ className }: { className?: string }) {
  const cells = Array.from({ length: 16 }, (_, i) => i).filter((i) => ![5, 6, 9, 10].includes(i));
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" fill="none" stroke="#6b4423">
      {cells.map((i) => <rect key={i} x={(i % 4) * 50 + 1} y={Math.floor(i / 4) * 50 + 1} width="48" height="48" strokeWidth="1" />)}
      {cells.map((i) => {
        const x = (i % 4) * 50, y = Math.floor(i / 4) * 50;
        return <path key={i} d={`M${x + 9} ${y + 14}h${18 + ((i * 7) % 14)}M${x + 9} ${y + 23}h${10 + ((i * 5) % 16)}M${x + 9} ${y + 31}h${14 + ((i * 3) % 12)}`} strokeWidth={i % 3 === 0 ? 2.2 : 1.2} opacity=".65" />;
      })}
      <circle cx="100" cy="100" r="40" strokeWidth="1.4" />
      <circle cx="100" cy="100" r="33" strokeWidth=".7" strokeDasharray="2 3" />
      <path d="M100 76a24 24 0 0 1 0 48 12 12 0 0 1 0-24 12 12 0 0 0 0-24z" fill="#6b4423" stroke="none" />
      <circle cx="100" cy="100" r="24" />
      <path d="M25 25 175 125M25 25l100 150M25 25l150 150" stroke="#a4572f" strokeWidth=".9" strokeDasharray="3 4" opacity=".7" />
    </svg>
  );
}

const jsonLd = siteGraph;

export default function DashboardPage() {
  const listed = SERVICES.filter((s) => s.onDashboard && s.slug !== "tu-vi");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />

      <section className="candle relative isolate overflow-hidden border-b border-line/60">
        <GoldDust />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-deep/80 to-transparent" aria-hidden="true" />
        <Astrolabe className="absolute -right-32 -bottom-44 -z-10 size-100 opacity-45 sm:-right-24 sm:-bottom-32 sm:size-120 md:top-1/2 md:bottom-auto md:size-150 md:-translate-y-1/2 md:opacity-100 xl:right-4" />
        <div className="mx-auto max-w-6xl px-4 pt-16 pb-28 sm:px-6 sm:pb-32 md:py-28 lg:px-8 xl:py-36">
          <div className="max-w-lg">
            <h1 className="text-[2.6rem] leading-[1.12] sm:text-5xl xl:text-[3.4rem]">
              Thấu hiểu bản thân <span className="block text-gold-soft italic">Khám phá tri thức phương Đông</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-soft">Khám phá hệ thống kiến thức tử vi, bát tự, thần số học và phong thủy truyền thống thông qua công nghệ hiện đại.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link href="/tu-vi/lap-la-so">Lập lá số tử vi</Link></Button>
              <Button asChild size="lg" variant="outline"><Link href="/bat-tu/lap-la-so">Lập Bát Tự</Link></Button>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Tra cứu nhanh" className="border-b border-line/60 bg-deep/50">
        <ul className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-5 lg:px-4">
          {QUICK.map((q) => (
            <li key={q.label} className="border-line/60 not-last:border-b sm:not-last:border-b-0 lg:not-last:border-r">
              <Link href={q.href} className="group flex items-center justify-between gap-3 px-5 py-5 hover:bg-umber">
                <span><span className="block font-medium text-ink">{q.label}</span><span className="text-sm text-muted">{q.note}</span></span>
                <ArrowRight className="size-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <section id="dich-vu" className="pt-16">
          <h2 className="text-3xl sm:text-4xl">Mười hai danh mục</h2>
          <p className="mt-2 max-w-prose text-soft">Tử Vi Đẩu Số, Bát Tự, Thần số học, Tình duyên, Chiêm tinh, Tarot, Kinh Dịch, Phong thủy nhà cửa, Phong thủy văn phòng, Sim số, Biển số xe, Đặt tên và Lịch vạn niên đã mở. Các danh mục khác đang được xây dựng lần lượt.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <li className="sm:col-span-2 lg:col-span-4 lg:row-span-2">
              <div className="parchment old-frame group relative flex h-full flex-col gap-6 overflow-hidden rounded-sm p-7 shadow-lift sm:flex-row sm:items-center sm:p-9">
                <div className="relative z-10 flex-1">
                  <p className="text-sm font-medium text-[#8a3f1d]">Đang mở</p>
                  <h3 className="mt-2 text-4xl sm:text-5xl">Tử Vi Đẩu Số</h3>
                  <p className="mt-4 max-w-sm text-[#553923]">Lá số mười hai cung được tính bằng bộ máy riêng. Mỗi nhận định đều chỉ rõ đến từ cung nào, sao nào, quy tắc nào.</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Button asChild variant="sepia"><Link href="/tu-vi/lap-la-so">Khởi lập lá số</Link></Button>
                    <Link href="/tu-vi" className="font-medium underline decoration-[#8a3f1d]/50 underline-offset-4 hover:decoration-[#8a3f1d]">Tìm hiểu trước</Link>
                  </div>
                </div>
                <ChartSketch className="w-44 shrink-0 self-center transition-transform duration-700 group-hover:rotate-1 group-hover:scale-[1.03] sm:w-52" />
              </div>
            </li>
            {listed.map((s) => <ServiceTile key={s.slug} s={s} />)}
          </ul>
        </section>

        <ProfileInvite />

        <section className="grid gap-x-14 gap-y-8 pt-20 lg:grid-cols-[17rem_1fr]">
          <div>
            <CloudDivider className="mb-5" />
            <h2 className="text-3xl sm:text-4xl">Đọc để hiểu lá số của mình</h2>
            <p className="mt-3 text-soft">Tám bài ngắn, viết cho người mới bắt đầu.</p>
            <Link href="/tu-vi/kien-thuc" className="mt-4 inline-block text-gold-soft underline decoration-gold/40 underline-offset-4 hover:decoration-gold">Xem tất cả bài viết</Link>
          </div>
          <ul className="grid sm:grid-cols-2 sm:gap-x-10">
            {ARTICLES.map((a) => (
              <li key={a.slug} className="reveal border-t border-line/70">
                <Link href={`/tu-vi/kien-thuc/${a.slug}`} className="group block py-5">
                  <h3 className="text-xl transition-colors group-hover:text-gold-soft">{a.title}</h3>
                  <p className="mt-1 text-sm text-muted">{a.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
