"use client";

import { Bell, ChevronRight, Search, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Popover } from "radix-ui";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { SEGMENT_LABELS } from "@/config/navigation";
import { SERVICES, serviceBySlug } from "@/config/services";
import { cn, formatDate } from "@/lib/utils";
import { dayStemBranch, nameOf } from "@/modules/lich/can-chi";
import { solarToLunar } from "@/modules/lich/lunar";
import { BAZI_ARTICLES } from "@/modules/bat-tu/knowledge/articles-index";
import { NUMEROLOGY_ARTICLES } from "@/modules/than-so-hoc/knowledge/articles-index";
import { COMPAT_ARTICLES } from "@/modules/tinh-duyen/knowledge/articles-index";
import { ASTRO_ARTICLES } from "@/modules/chiem-tinh/knowledge/articles-index";
import { FENGSHUI_ARTICLES } from "@/modules/phong-thuy/knowledge/articles-index";
import { OFFICE_ARTICLES } from "@/modules/phong-thuy-van-phong/knowledge/articles-index";
import { SIM_ARTICLES } from "@/modules/sim-so/knowledge/articles-index";
import { PLATE_ARTICLES } from "@/modules/bien-so-xe/knowledge/articles-index";
import { NAMING_ARTICLES } from "@/modules/dat-ten/knowledge/articles-index";
import { CALENDAR_ARTICLES } from "@/modules/lich-van-nien/knowledge/articles-index";
import { HEXAGRAMS } from "@/modules/kinh-dich/data/hexagrams";
import { ICHING_ARTICLES } from "@/modules/kinh-dich/knowledge/articles-index";
import { DECK } from "@/modules/tarot/data/deck";
import { TAROT_ARTICLES } from "@/modules/tarot/knowledge/articles-index";
import { ARTICLES } from "@/modules/tu-vi/knowledge/articles-index";
import { useUser } from "./use-user";

/** Danh mục bài kiến thức của từng công cụ, để breadcrumb hiện đúng tên bài. */
const ARTICLES_BY_MODULE: Record<string, readonly { slug: string; title: string }[]> = {
  "tu-vi": ARTICLES, "bat-tu": BAZI_ARTICLES, "than-so-hoc": NUMEROLOGY_ARTICLES, "tinh-duyen": COMPAT_ARTICLES, "chiem-tinh": ASTRO_ARTICLES, tarot: TAROT_ARTICLES,
  "kinh-dich": ICHING_ARTICLES, "phong-thuy": FENGSHUI_ARTICLES, "phong-thuy-van-phong": OFFICE_ARTICLES, "sim-so": SIM_ARTICLES, "bien-so-xe": PLATE_ARTICLES, "dat-ten": NAMING_ARTICLES, "lich-van-nien": CALENDAR_ARTICLES,
};

function Breadcrumb() {
  const segments = usePathname().split("/").filter(Boolean);
  if (segments.length === 0) return <span className="text-sm text-soft">Trang chủ</span>;
  const article = (i: number) => (segments[i - 1] === "kien-thuc" ? ARTICLES_BY_MODULE[segments[0]]?.find((a) => a.slug === segments[i])?.title : undefined);
  const label = (s: string, i: number) => article(i) ?? SEGMENT_LABELS[s] ?? serviceBySlug(s)?.name ?? HEXAGRAMS.find((h) => h.slug === s)?.name ?? DECK.find((c) => c.slug === s)?.name ?? "Chi tiết";
  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex items-center gap-1.5 text-sm">
        <li className={segments.length > 1 ? "hidden 2xl:block" : "hidden sm:block"}><Link href="/" className="text-muted hover:text-ink">Trang chủ</Link></li>
        {segments.map((s, i) => {
          const last = i === segments.length - 1;
          return (
            <li key={s} className={last ? "flex min-w-0 items-center gap-1.5 sm:max-w-[14rem] sm:shrink-0" : "hidden min-w-0 items-center gap-1.5 sm:flex"}>
              <ChevronRight className={cn("hidden size-3.5 shrink-0 text-line", i === 0 && segments.length > 1 ? "2xl:block" : "sm:block")} aria-hidden="true" />
              {last ? <span aria-current="page" className="truncate text-ink">{label(s, i)}</span> : <Link href={`/${segments.slice(0, i + 1).join("/")}`} className="truncate whitespace-nowrap text-muted hover:text-ink">{label(s, i)}</Link>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

const strip = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/gi, "d").toLowerCase();
const TARGETS = [
  { label: "Lập lá số tử vi", href: "/tu-vi/lap-la-so", note: "Tử Vi" },
  { label: "Lập lá số Bát Tự, tứ trụ", href: "/bat-tu/lap-la-so", note: "Bát Tự" },
  { label: "Tính thần số học, con số chủ đạo", href: "/than-so-hoc/tinh", note: "Thần số học" },
  { label: "Xem tuổi vợ chồng, tình duyên hai người", href: "/tinh-duyen/xem", note: "Tình duyên" },
  { label: "Lập bản đồ sao, cung hoàng đạo, cung mọc", href: "/chiem-tinh/lap-ban-do", note: "Chiêm tinh" },
  { label: "Rút bài tarot", href: "/tarot/rut-bai", note: "Tarot" },
  { label: "Gieo quẻ Kinh Dịch, xin quẻ", href: "/kinh-dich/gieo-que", note: "Kinh Dịch" },
  { label: "Xem hướng nhà hợp tuổi, phong thủy", href: "/phong-thuy/xem-huong", note: "Phong thủy" },
  { label: "Tra cung mệnh, cung phi theo năm sinh", href: "/phong-thuy/cung-menh", note: "Phong thủy" },
  { label: "Bố trí phong thủy phòng ngủ, bếp, bàn thờ", href: "/phong-thuy/nguyen-tac", note: "Phong thủy" },
  { label: "Xem hướng bàn làm việc hợp tuổi", href: "/phong-thuy-van-phong/ban-lam-viec", note: "Phong thủy văn phòng" },
  { label: "Bố trí văn phòng, phòng giám đốc", href: "/phong-thuy-van-phong/bo-tri", note: "Phong thủy văn phòng" },
  { label: "Cây phong thủy văn phòng hợp mệnh", href: "/phong-thuy-van-phong/cay-hop-menh", note: "Phong thủy văn phòng" },
  { label: "Xem ý nghĩa sim số điện thoại", href: "/sim-so/xem-sim", note: "Sim số" },
  { label: "Ý nghĩa con số, cặp số 68, 79, 39", href: "/sim-so/y-nghia", note: "Sim số" },
  { label: "Đầu số nhà mạng Viettel, Vinaphone, MobiFone", href: "/sim-so/dau-so", note: "Sim số" },
  { label: "Xem ý nghĩa biển số xe, số nút", href: "/bien-so-xe/xem-bien", note: "Biển số xe" },
  { label: "Mã tỉnh trên biển số xe", href: "/bien-so-xe/ma-tinh", note: "Biển số xe" },
  { label: "Màu xe hợp mệnh, hợp tuổi", href: "/bien-so-xe/mau-xe", note: "Biển số xe" },
  { label: "Gợi ý đặt tên cho con hợp mệnh", href: "/dat-ten/goi-y", note: "Đặt tên" },
  { label: "Phân tích ý nghĩa họ tên", href: "/dat-ten/phan-tich", note: "Đặt tên" },
  { label: "Từ điển tên Hán Việt", href: "/dat-ten/tu-dien", note: "Đặt tên" },
  { label: "Lịch âm hôm nay, lịch tháng", href: "/lich-van-nien", note: "Lịch vạn niên" },
  { label: "Xem ngày: can chi, hoàng đạo, giờ tốt", href: "/lich-van-nien/xem-ngay", note: "Lịch vạn niên" },
  { label: "Chọn ngày tốt cưới hỏi, khai trương, động thổ", href: "/lich-van-nien/ngay-tot", note: "Lịch vạn niên" },
  { label: "24 tiết khí trong năm", href: "/lich-van-nien/tiet-khi", note: "Lịch vạn niên" },
  { label: "Ngày lễ tết âm lịch và dương lịch", href: "/lich-van-nien/ngay-le", note: "Lịch vạn niên" },
  { label: "Đổi ngày âm lịch, dương lịch", href: "/tra-cuu", note: "Tra cứu" },
  { label: "Tra can chi và nạp âm", href: "/tra-cuu", note: "Tra cứu" },
  ...SERVICES.filter((s) => s.onDashboard).map((s) => ({ label: s.name, href: `/${s.slug}`, note: s.status === "active" ? "Dịch vụ" : "Sắp ra mắt" })),
  ...ARTICLES.map((a) => ({ label: a.title, href: `/tu-vi/kien-thuc/${a.slug}`, note: "Kiến thức Tử Vi" })),
  ...BAZI_ARTICLES.map((a) => ({ label: a.title, href: `/bat-tu/kien-thuc/${a.slug}`, note: "Kiến thức Bát Tự" })),
  ...NUMEROLOGY_ARTICLES.map((a) => ({ label: a.title, href: `/than-so-hoc/kien-thuc/${a.slug}`, note: "Kiến thức Thần số học" })),
  ...COMPAT_ARTICLES.map((a) => ({ label: a.title, href: `/tinh-duyen/kien-thuc/${a.slug}`, note: "Kiến thức Tình duyên" })),
  ...ASTRO_ARTICLES.map((a) => ({ label: a.title, href: `/chiem-tinh/kien-thuc/${a.slug}`, note: "Kiến thức Chiêm tinh" })),
  ...TAROT_ARTICLES.map((a) => ({ label: a.title, href: `/tarot/kien-thuc/${a.slug}`, note: "Kiến thức Tarot" })),
  ...DECK.map((c) => ({ label: `Lá ${c.name} (${c.en})`, href: `/tarot/bai/${c.slug}`, note: "Lá bài Tarot" })),
  ...ICHING_ARTICLES.map((a) => ({ label: a.title, href: `/kinh-dich/kien-thuc/${a.slug}`, note: "Kiến thức Kinh Dịch" })),
  ...FENGSHUI_ARTICLES.map((a) => ({ label: a.title, href: `/phong-thuy/kien-thuc/${a.slug}`, note: "Kiến thức Phong thủy" })),
  ...OFFICE_ARTICLES.map((a) => ({ label: a.title, href: `/phong-thuy-van-phong/kien-thuc/${a.slug}`, note: "Phong thủy văn phòng" })),
  ...SIM_ARTICLES.map((a) => ({ label: a.title, href: `/sim-so/kien-thuc/${a.slug}`, note: "Sim số" })),
  ...PLATE_ARTICLES.map((a) => ({ label: a.title, href: `/bien-so-xe/kien-thuc/${a.slug}`, note: "Biển số xe" })),
  ...NAMING_ARTICLES.map((a) => ({ label: a.title, href: `/dat-ten/kien-thuc/${a.slug}`, note: "Đặt tên" })),
  ...CALENDAR_ARTICLES.map((a) => ({ label: a.title, href: `/lich-van-nien/kien-thuc/${a.slug}`, note: "Lịch vạn niên" })),
  ...HEXAGRAMS.map((h) => ({ label: `Quẻ ${h.n} ${h.fullName}`, href: `/kinh-dich/que/${h.slug}`, note: "Quẻ Kinh Dịch" })),
];

function ServiceSearch() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const router = useRouter();
  const results = query.trim() ? TARGETS.filter((t) => strip(t.label).includes(strip(query.trim()))).slice(0, 7) : [];
  const close = () => { setQuery(""); setFocused(false); };
  return (
    <form
      role="search"
      className="relative hidden w-full max-w-xs md:block"
      onSubmit={(e) => { e.preventDefault(); if (results[0]) { router.push(results[0].href); close(); } }}
      onFocus={() => setFocused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}
      onKeyDown={(e) => { if (e.key === "Escape") close(); }}
    >
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm dịch vụ, kiến thức" aria-label="Tìm dịch vụ, kiến thức" className="h-10 w-full rounded-sm border border-line bg-deep/50 pr-3 pl-9 text-sm placeholder:text-muted focus:border-gold" />
      {focused && query.trim() && (
        <ul className="absolute top-full right-0 left-0 mt-2 overflow-hidden rounded-sm border border-line bg-raised shadow-lift">
          {results.length === 0 && <li className="px-4 py-3 text-sm text-soft">Không tìm thấy mục phù hợp.</li>}
          {results.map((r) => (
            <li key={r.label}>
              <Link href={r.href} onClick={close} className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm hover:bg-card focus-visible:bg-card">
                <span>{r.label}</span><span className="shrink-0 text-xs text-soft">{r.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}

const subscribe = (cb: () => void) => { const t = setInterval(cb, 60000); return () => clearInterval(t); };
/** Ngày hôm nay theo giờ Việt Nam, dạng chuỗi để ổn định giữa các lần render. */
const todayVn = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());

function Today() {
  const iso = useSyncExternalStore(subscribe, todayVn, () => null);
  if (!iso) return <div className="hidden h-9 w-40 xl:block" />;
  const [year, month, day] = iso.split("-").map(Number);
  const lunar = solarToLunar({ year, month, day });
  return (
    <Link href="/lich-van-nien" title="Mở lịch vạn niên" className="hidden shrink-0 text-right text-sm leading-snug hover:[&>p]:text-gold-soft xl:block">
      <p className="text-soft">{formatDate({ year, month, day })}</p>
      <p className="text-muted">{lunar.day} tháng {lunar.month}{lunar.isLeapMonth ? " nhuận" : ""} âm, ngày {nameOf(dayStemBranch({ year, month, day }))}</p>
    </Link>
  );
}

export function Header({ menu }: { menu: ReactNode }) {
  const user = useUser();
  return (
    <header className="no-print sticky top-0 z-20 flex h-18 items-center gap-3 border-b border-line/60 bg-night/92 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
      {menu}
      <div className="min-w-0 flex-1"><Breadcrumb /></div>
      <ServiceSearch />
      <Today />
      <Popover.Root>
        <Popover.Trigger className="grid size-11 shrink-0 place-items-center rounded-sm text-soft hover:bg-raised" aria-label="Thông báo"><Bell className="size-[1.15rem]" strokeWidth={1.5} aria-hidden="true" /></Popover.Trigger>
        <Popover.Portal>
          <Popover.Content sideOffset={8} align="end" className="z-40 w-64 rounded-sm border border-line bg-raised p-4 text-sm text-soft shadow-lift">Bạn chưa có thông báo nào.</Popover.Content>
        </Popover.Portal>
      </Popover.Root>
      {user ? (
        <Link href="/tai-khoan" className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/60 bg-card text-gold-soft" aria-label="Tài khoản của tôi"><UserRound className="size-4.5" aria-hidden="true" /></Link>
      ) : (
        <Link href="/dang-nhap" className={buttonVariants({ variant: "outline", size: "sm", className: "shrink-0" })}>Đăng nhập</Link>
      )}
    </header>
  );
}
