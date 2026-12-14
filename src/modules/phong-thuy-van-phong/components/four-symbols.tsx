import { cn } from "@/lib/utils";

/**
 * Sơ đồ Tứ tượng nhìn từ trên xuống: người ngồi ở giữa, mặt hướng lên trên.
 * Trái/phải tính theo người ngồi.
 */
export function FourSymbols({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 340 300" role="img" aria-label="Sơ đồ Tứ tượng quanh bàn làm việc: phía trước Chu Tước thoáng đãng, sau lưng Huyền Vũ là tường tựa, bên trái Thanh Long cao hơn, bên phải Bạch Hổ thấp hơn." className={cn("w-full max-w-md", className)}>
      <rect x="70" y="12" width="200" height="56" rx="6" className="fill-moc/10 stroke-moc/50" strokeDasharray="4 4" />
      <text x="170" y="36" textAnchor="middle" className="fill-gold-soft font-display text-[16px]">Chu Tước</text>
      <text x="170" y="55" textAnchor="middle" className="fill-soft text-[11px]">Phía trước: thoáng, sáng</text>

      <rect x="14" y="88" width="62" height="130" rx="6" className="fill-gold/15 stroke-gold/60" />
      <text x="45" y="140" textAnchor="middle" className="fill-gold-soft font-display text-[14px]">Thanh</text>
      <text x="45" y="157" textAnchor="middle" className="fill-gold-soft font-display text-[14px]">Long</text>
      <text x="45" y="178" textAnchor="middle" className="fill-soft text-[10px]">Trái: cao</text>

      <rect x="264" y="148" width="62" height="70" rx="6" className="fill-gold/5 stroke-line" />
      <text x="295" y="172" textAnchor="middle" className="fill-soft font-display text-[14px]">Bạch Hổ</text>
      <text x="295" y="192" textAnchor="middle" className="fill-muted text-[10px]">Phải: thấp</text>

      <rect x="100" y="96" width="140" height="66" rx="4" className="fill-umber stroke-gold/70" />
      <rect x="140" y="104" width="60" height="8" rx="2" className="fill-gold/60" />
      <text x="170" y="142" textAnchor="middle" className="fill-ink text-[12px]">Bàn làm việc</text>
      <circle cx="170" cy="190" r="17" className="fill-deep stroke-gold" strokeWidth="1.5" />
      <path d="M163 181 L170 172 L177 181" className="fill-none stroke-gold" strokeWidth="1.5" />
      <text x="170" y="222" textAnchor="middle" className="fill-muted text-[10px]">Người ngồi</text>

      <rect x="30" y="240" width="280" height="44" rx="4" className="fill-gold/20 stroke-gold/70" />
      <text x="170" y="260" textAnchor="middle" className="fill-gold-soft font-display text-[16px]">Huyền Vũ</text>
      <text x="170" y="277" textAnchor="middle" className="fill-soft text-[11px]">Sau lưng: tường, chỗ dựa vững</text>
    </svg>
  );
}
