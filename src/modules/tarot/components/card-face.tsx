import { cn } from "@/lib/utils";
import type { TarotCard } from "../data/deck";
import { MAJOR_SCENES } from "./art/majors";
import { MinorScene } from "./art/minors";
import { GOLD, GOLD_DEEP, H, INK, W, starPath } from "./art/parts";

/** Khung lá bài 280 × 480 (tỉ lệ 7 : 12); tranh nằm trong khung 228 × 330 tại (26, 62). */
const CW = 280;
const CH = 480;
const ART_X = 26;
const ART_Y = 62;

/** Hoa văn góc khung. */
const Corner = ({ x, y, sx, sy }: { x: number; y: number; sx: number; sy: number }) => (
  <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`} fill="none" stroke={GOLD_DEEP} strokeWidth={1.4} strokeLinecap="round">
    <path d="M0 22 Q0 0 22 0" />
    <path d="M6 30 Q6 6 30 6" opacity={0.6} />
    <circle cx={9} cy={9} r={3} fill={GOLD} stroke="none" />
  </g>
);

const fontFor = (name: string) => (name.length > 18 ? 15 : name.length > 15 ? 17 : name.length > 11 ? 19 : 22);

/**
 * Mặt bài do Kim Tuyền Thanh tự vẽ, theo phong cách bộ tarot cổ điển: khung viền vàng, số La Mã trong ô phía trên,
 * tranh minh họa ở giữa, tên lá trên dải băng phía dưới. Hình vẽ là trang trí; tên lá đọc được qua nhãn của liên kết.
 */
export function CardFace({ card, reversed = false, className }: { card: TarotCard; reversed?: boolean; className?: string }) {
  const p = `tc-${card.slug}`;
  return (
    <div className={cn("relative aspect-[7/12] overflow-hidden rounded-md shadow-lift", className)}>
      <svg viewBox={`0 0 ${CW} ${CH}`} className={cn("block h-full w-full", reversed && "rotate-180")} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`${p}-paper`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f7eed6" />
            <stop offset="1" stopColor="#e6d3a8" />
          </linearGradient>
          <clipPath id={`${p}-clip`}><rect x={ART_X} y={ART_Y} width={W} height={H} rx={4} /></clipPath>
        </defs>
        <rect width={CW} height={CH} rx={14} fill="#2a1a10" />
        <rect x={5} y={5} width={CW - 10} height={CH - 10} rx={10} fill={`url(#${p}-paper)`} />
        <rect x={12} y={12} width={CW - 24} height={CH - 24} rx={6} fill="none" stroke={GOLD_DEEP} strokeWidth={2} />
        <rect x={17} y={17} width={CW - 34} height={CH - 34} rx={4} fill="none" stroke={GOLD} strokeWidth={0.8} />
        <Corner x={20} y={20} sx={1} sy={1} />
        <Corner x={CW - 20} y={20} sx={-1} sy={1} />
        <Corner x={20} y={CH - 20} sx={1} sy={-1} />
        <Corner x={CW - 20} y={CH - 20} sx={-1} sy={-1} />

        {/* Ô số phía trên */}
        <path d={`M${CW / 2 - 52} 26 H${CW / 2 + 52} L${CW / 2 + 60} 40 L${CW / 2 + 52} 54 H${CW / 2 - 52} L${CW / 2 - 60} 40Z`} fill="#2a1a10" stroke={GOLD} strokeWidth={1.2} />
        <text x={CW / 2} y={47} textAnchor="middle" fontSize={card.label.length > 4 ? 15 : 20} fill="#f3dfae" style={{ fontFamily: "var(--font-noto-serif-display), serif", letterSpacing: card.label.length > 4 ? "0.02em" : "0.08em" }}>{card.label}</text>
        <path d={starPath(CW / 2 - 76, 40, 4)} fill={GOLD} />
        <path d={starPath(CW / 2 + 76, 40, 4)} fill={GOLD} />

        {/* Tranh */}
        <g clipPath={`url(#${p}-clip)`}>
          <g transform={`translate(${ART_X} ${ART_Y})`}>
            {card.arcana === "major" ? MAJOR_SCENES[card.id](p) : <MinorScene suit={card.suit!} rank={card.rank!} p={p} />}
          </g>
        </g>
        <rect x={ART_X} y={ART_Y} width={W} height={H} rx={4} fill="none" stroke={INK} strokeWidth={2} />
        <rect x={ART_X - 4} y={ART_Y - 4} width={W + 8} height={H + 8} rx={6} fill="none" stroke={GOLD} strokeWidth={1} />

        {/* Dải băng tên */}
        <path d={`M30 410 H${CW - 30} L${CW - 22} 430 L${CW - 30} 450 H30 L22 430Z`} fill="#2a1a10" stroke={GOLD} strokeWidth={1.2} />
        <text x={CW / 2} y={437} textAnchor="middle" fontSize={fontFor(card.name)} fill="#f3dfae" style={{ fontFamily: "var(--font-noto-serif-display), serif" }}>{card.name}</text>
      </svg>
    </div>
  );
}

/** Mặt sau lá bài: nền đêm, hoa văn đối xứng mặt trời và mặt trăng, viền vàng. */
export function CardBack({ className }: { className?: string }) {
  const rays = Array.from({ length: 24 }, (_, i) => (i * Math.PI) / 12);
  return (
    <div className={cn("relative aspect-[7/12] overflow-hidden rounded-md shadow-lift", className)} aria-hidden="true">
      <svg viewBox={`0 0 ${CW} ${CH}`} className="block h-full w-full" focusable="false">
        <defs>
          <radialGradient id="tc-back-bg" cx="0.5" cy="0.5" r="0.7">
            <stop offset="0" stopColor="#2c3e63" />
            <stop offset="1" stopColor="#141b2e" />
          </radialGradient>
          <pattern id="tc-back-pat" width={20} height={20} patternUnits="userSpaceOnUse">
            <path d="M10 0 L20 10 L10 20 L0 10Z" fill="none" stroke={GOLD} strokeWidth={0.5} opacity={0.35} />
            <circle cx={10} cy={10} r={1} fill={GOLD} opacity={0.5} />
          </pattern>
        </defs>
        <rect width={CW} height={CH} rx={14} fill="#2a1a10" />
        <rect x={5} y={5} width={CW - 10} height={CH - 10} rx={10} fill="url(#tc-back-bg)" />
        <rect x={18} y={18} width={CW - 36} height={CH - 36} rx={6} fill="url(#tc-back-pat)" stroke={GOLD} strokeWidth={1.5} />
        <rect x={24} y={24} width={CW - 48} height={CH - 48} rx={4} fill="none" stroke={GOLD_DEEP} strokeWidth={0.8} />
        <Corner x={28} y={28} sx={1} sy={1} />
        <Corner x={CW - 28} y={28} sx={-1} sy={1} />
        <Corner x={28} y={CH - 28} sx={1} sy={-1} />
        <Corner x={CW - 28} y={CH - 28} sx={-1} sy={-1} />
        <circle cx={CW / 2} cy={CH / 2} r={92} fill="#141b2e" stroke={GOLD} strokeWidth={1.5} />
        <circle cx={CW / 2} cy={CH / 2} r={84} fill="none" stroke={GOLD_DEEP} strokeWidth={0.8} />
        {rays.map((a, i) => <path key={i} d={`M${CW / 2 + 40 * Math.cos(a)} ${CH / 2 + 40 * Math.sin(a)} L${CW / 2 + (i % 2 ? 66 : 78) * Math.cos(a)} ${CH / 2 + (i % 2 ? 66 : 78) * Math.sin(a)}`} stroke={GOLD} strokeWidth={i % 2 ? 1 : 1.8} />)}
        <circle cx={CW / 2} cy={CH / 2} r={34} fill="#e7c46a" />
        <circle cx={CW / 2 + 12} cy={CH / 2 - 6} r={28} fill="#141b2e" />
        <path d={starPath(CW / 2 - 8, CH / 2 + 2, 10, 8, 0.4)} fill="#f7e6b0" />
        {[[CW / 2, 70], [CW / 2, CH - 70]].map(([x, y]) => <path key={y} d={starPath(x, y, 14, 8, 0.4)} fill={GOLD} />)}
        {[[70, CH / 2], [CW - 70, CH / 2]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={5} fill={GOLD} />)}
      </svg>
    </div>
  );
}
