import { CONTACT, formatPhone, zaloUrl } from "@/config/contact";
import { cn } from "@/lib/utils";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M24 12a12 12 0 1 0-13.88 11.85v-8.38H7.08V12h3.04V9.36c0-3 1.8-4.67 4.54-4.67 1.31 0 2.68.24 2.68.24v2.95h-1.51c-1.49 0-1.95.93-1.95 1.87V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 24 12Z" />
    </svg>
  );
}

function ZaloIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <rect x="1" y="2" width="22" height="18" rx="6" fill="currentColor" />
      <path d="M6 20.5 8.5 17h-3Z" fill="currentColor" />
      <text x="12" y="14.6" textAnchor="middle" fontSize="8.2" fontWeight="700" fontFamily="Arial, sans-serif" className="fill-deep">Zalo</text>
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.7 1.5V6.7a4.7 4.7 0 0 1-4.7-4.7Z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

const ITEMS = [
  { key: "fb", label: "Facebook Kim Tuyền Thanh", short: "Facebook", detail: "Nhắn tin qua Facebook", href: CONTACT.facebook, Icon: FacebookIcon },
  { key: "zalo", label: `Zalo ${formatPhone(CONTACT.zaloPhone)}`, short: "Zalo", detail: `Zalo ${formatPhone(CONTACT.zaloPhone)}`, href: zaloUrl(CONTACT.zaloPhone), Icon: ZaloIcon },
  { key: "tiktok", label: "TikTok @kimtuyenthanh2026", short: "TikTok", detail: "@kimtuyenthanh2026", href: CONTACT.tiktok, Icon: TikTokIcon },
  { key: "email", label: `Email ${CONTACT.email}`, short: "Email", detail: CONTACT.email, href: `mailto:${CONTACT.email}`, Icon: MailIcon },
];

/** Liên kết mailto mở trình gửi thư ngay tại chỗ, không mở thẻ mới. */
const external = (href: string) => (href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" });

/** Hàng biểu tượng nhỏ (chân trang). */
export function ContactIcons({ className }: { className?: string }) {
  return (
    <ul className={cn("flex gap-2", className)} aria-label="Liên hệ">
      {ITEMS.map(({ key, label, href, Icon }) => (
        <li key={key}>
          <a href={href} {...external(href)} aria-label={label} title={label} className="grid size-10 place-items-center rounded-full border border-line text-soft transition-colors hover:border-gold hover:text-gold-soft">
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Thẻ liên hệ lớn (trang Liên hệ). */
export function ContactCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {ITEMS.map(({ key, short, detail, href, Icon }) => (
        <li key={key}>
          <a href={href} {...external(href)} className="flex items-center gap-4 rounded-sm border border-line/70 bg-umber/50 p-5 transition-colors hover:border-gold">
            <Icon className="size-10 shrink-0 text-gold" />
            <span>
              <span className="block font-display text-xl text-ink">{short}</span>
              <span className="block break-all text-sm text-soft">{detail}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
