import Link from "next/link";
import { BrandMark } from "@/components/decorative/brand-mark";
import { CloudDivider } from "@/components/decorative/ornaments";
import { ContactIcons } from "@/components/shared/contact-links";
import { CookieSettingsButton } from "@/components/tracking/consent-banner";
import { FOOTER_LINKS } from "@/config/navigation";
import { SITE } from "@/config/site";

export function Footer() {
  return (
    <footer className="no-print mt-20 border-t border-line/60 bg-deep/60 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="flex items-center gap-3 font-brand text-2xl"><BrandMark className="size-12 shrink-0 text-gold" />{SITE.name}</p>
          <p className="mt-1 text-soft">{SITE.slogan}</p>
          <ContactIcons className="mt-4" />
          <CloudDivider className="mt-5" />
          <p className="mt-5 max-w-prose text-sm text-muted">
            Tử Vi Đẩu Số, Bát Tự, Thần số học, xem tuổi, chiêm tinh, tarot, Kinh Dịch, phong thủy và ý nghĩa con số là những hệ thống quan niệm truyền thống, chưa được khoa học chứng minh có khả năng dự đoán tương lai. Nội dung trên Kim Tuyền Thanh để tham khảo, tìm hiểu văn hóa và suy ngẫm cá nhân.
          </p>
        </div>
        <ul className="grid content-start gap-x-6 gap-y-1 sm:grid-cols-2">
          {FOOTER_LINKS.map((l) => <li key={l.href}><Link href={l.href} className="inline-block py-1.5 text-sm text-soft hover:text-gold-soft">{l.label}</Link></li>)}
          <li className="empty:hidden"><CookieSettingsButton className="inline-block py-1.5 text-left text-sm text-soft hover:text-gold-soft" /></li>
        </ul>
      </div>
    </footer>
  );
}
