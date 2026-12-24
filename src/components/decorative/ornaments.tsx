import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Mây cổ: dải cuộn ngang dùng làm đường ngăn. */
export function CloudDivider({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 24" className={cn("h-5 w-48 text-gold/60", className)} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <path d="M2 18h70c8 0 12-4 12-9s-4-7-8-7-6 3-6 5 2 4 4 3M238 18h-70c-8 0-12-4-12-9s4-7 8-7 6 3 6 5-2 4-4 3" />
      <path d="M96 18c0-9 6-14 12-14 5 0 7 4 7 6M144 18c0-9-6-14-12-14-5 0-7 4-7 6M100 18h40" />
      <circle cx="120" cy="13" r="2.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

const DUST = [[8, 70, 0], [19, 30, 3], [27, 84, 6], [38, 52, 1.5], [47, 22, 8], [58, 76, 4], [66, 40, 10], [74, 88, 2], [83, 26, 7], [91, 60, 5]];

/** Hạt bụi vàng bay lên chậm. */
export function GoldDust() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {DUST.map(([x, y, delay]) => (
        <span key={x} className="absolute size-1 animate-dust rounded-full bg-gold-soft opacity-0 blur-[0.5px]" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }} />
      ))}
    </div>
  );
}

/** Biểu tượng riêng cho từng dịch vụ, vẽ trên lưới 48. */
const GLYPHS: Record<string, ReactNode> = {
  "tu-vi": <><path d="M6 6h36v36H6zM6 18h36M6 30h36M18 6v12M18 30v12M30 6v12M30 30v12" /><path d="m24 20 1.4 2.8 3.1.4-2.3 2.2.6 3.1-2.8-1.5-2.8 1.5.6-3.1-2.3-2.2 3.1-.4z" fill="currentColor" /></>,
  "bat-tu": <><path d="M8 42V12M19 42V8M30 42V8M41 42V12" strokeWidth="4" /><path d="M4 43h41M5 9h6M16 5h6M27 5h6M38 9h6" /></>,
  "van-han": <><circle cx="24" cy="24" r="18" /><circle cx="24" cy="24" r="12" opacity=".45" /><path d="M24 6v4M24 38v4M6 24h4M38 24h4M11.3 11.3l2.8 2.8M33.9 33.9l2.8 2.8M36.7 11.3l-2.8 2.8M14.1 33.9l-2.8 2.8" /><text x="24" y="25" textAnchor="middle" dominantBaseline="central" fontSize="11" fill="currentColor" stroke="none">27</text></>,
  "than-so-hoc": <><circle cx="24" cy="24" r="18" /><path d="M24 6v36M6 24h36M11.3 11.3l25.4 25.4M36.7 11.3 11.3 36.7" opacity=".45" /><text x="24" y="25" textAnchor="middle" dominantBaseline="central" fontSize="17" fill="currentColor" stroke="none">9</text></>,
  "tinh-duyen": <><circle cx="18" cy="24" r="12" /><circle cx="30" cy="24" r="12" /><path d="M24 14.5c3 2.5 5 5.8 5 9.5s-2 7-5 9.5c-3-2.5-5-5.8-5-9.5s2-7 5-9.5z" fill="currentColor" fillOpacity=".35" /></>,
  "phong-thuy": <><path d="M15 4h18l11 11v18L33 44H15L4 33V15z" /><circle cx="24" cy="24" r="9" /><path d="m24 12 4 12-4 12-4-12z" fill="currentColor" fillOpacity=".4" /></>,
  "lich-van-nien": <><path d="M8 10h32v32H8zM8 18h32M16 5v8M32 5v8" /><path d="M29 25a7 7 0 1 0 2 9 6 6 0 0 1-2-9z" fill="currentColor" fillOpacity=".5" /></>,
  "dat-ten": <><path d="M40 6C24 8 14 18 11 34l-3 8" /><path d="M11 34c14 2 25-9 29-28M18 24l10 1" /><path d="M22 43h20" /></>,
  "chiem-tinh": <><circle cx="24" cy="24" r="6" fill="currentColor" fillOpacity=".5" /><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(-25 24 24)" /><ellipse cx="24" cy="24" rx="20" ry="14" transform="rotate(35 24 24)" opacity=".5" /><circle cx="41" cy="15" r="2" fill="currentColor" /></>,
  "kinh-dich": <path d="M8 8h32M8 16h13M27 16h13M8 24h32M8 32h13M27 32h13M8 40h32" strokeWidth="3" />,
  tarot: <><rect x="6" y="9" width="20" height="32" rx="2" transform="rotate(-8 16 25)" /><rect x="21" y="8" width="20" height="32" rx="2" transform="rotate(8 31 24)" fill="var(--color-umber)" /><path d="m31 16 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="currentColor" fillOpacity=".5" /></>,
  "tro-ly-ai": <><path d="M24 4c2 10 6 14 16 16-10 2-14 6-16 16-2-10-6-14-16-16 10-2 14-6 16-16z" /><path d="M38 33c.8 4 2.2 5.4 6 6-3.800.800-5.200 2.200-6 6-.8-3.800-2.200-5.200-6-6 3.800-.8 5.200-2.200 6-6z" /></>,
  "cua-hang": <><path d="M12 22c0 12 4 20 12 20s12-8 12-20" /><path d="M10 22h28M16 22c0-9 3-15 8-15s8 6 8 15" /><circle cx="24" cy="31" r="4" fill="currentColor" fillOpacity=".5" /></>,
};

export function ServiceGlyph({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-12", className)} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" style={{ fontFamily: "var(--font-display)" }}>
      {GLYPHS[slug]}
    </svg>
  );
}
