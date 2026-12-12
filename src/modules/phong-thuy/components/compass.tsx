import { cn } from "@/lib/utils";
import type { DirectionId, StarInfo } from "../engine/bat-trach";
import { DIRECTIONS } from "../engine/bat-trach";

interface Props {
  stars: { direction: (typeof DIRECTIONS)[number]; star: StarInfo }[];
  center: string;
  facing?: DirectionId;
  label: string;
  className?: string;
}

const C = 160;
const pt = (deg: number, r: number) => [C + r * Math.sin((deg * Math.PI) / 180), C - r * Math.cos((deg * Math.PI) / 180)] as const;
function sector(a: number, r1: number, r2: number) {
  const [x1, y1] = pt(a - 22.5, r2), [x2, y2] = pt(a + 22.5, r2), [x3, y3] = pt(a + 22.5, r1), [x4, y4] = pt(a - 22.5, r1);
  return `M${x1},${y1} A${r2},${r2} 0 0 1 ${x2},${y2} L${x3},${y3} A${r1},${r1} 0 0 0 ${x4},${y4} Z`;
}

/** Vòng tám hướng, Bắc ở trên. Hướng tốt tô xanh, hướng xấu tô đỏ nhạt. */
export function Compass({ stars, center, facing, label, className }: Props) {
  return (
    <svg viewBox="-2 -2 324 324" role="img" aria-label={label} className={cn("w-full max-w-sm", className)}>
      <circle cx={C} cy={C} r={156} className="fill-deep stroke-gold/50" strokeWidth={1} />
      {stars.map(({ direction: d, star }) => {
        const [tx, ty] = pt(d.angle, 100);
        const [dx, dy] = pt(d.angle, 138);
        const words = star.name.split(" ");
        return (
          <g key={d.id}>
            <path d={sector(d.angle, 52, 150)} className={cn(star.good ? "fill-moc/25" : "fill-hoa/15", "stroke-line")} strokeWidth={1} />
            <text x={dx} y={dy} textAnchor="middle" dominantBaseline="middle" className="fill-gold-soft text-[13px] font-medium">{d.short}</text>
            {words.map((w, i) => (
              <text key={w} x={tx} y={ty + (i - (words.length - 1) / 2) * 14} textAnchor="middle" dominantBaseline="middle" className={cn("text-[12px]", star.good ? "fill-ink" : "fill-soft")}>{w}</text>
            ))}
          </g>
        );
      })}
      <circle cx={C} cy={C} r={50} className="fill-umber stroke-gold/60" strokeWidth={1} />
      <text x={C} y={C} textAnchor="middle" dominantBaseline="middle" className="fill-gold font-display text-[18px]">{center}</text>
      {facing && (() => {
        const a = DIRECTIONS.find((d) => d.id === facing)!.angle;
        // Viền vàng ô hướng nhà và một mũi tên nhỏ trên vành ngoài, không đè lên chữ.
        const [tx, ty] = pt(a, 159), [l1, l2] = pt(a - 4, 149), [r1, r2] = pt(a + 4, 149);
        return (
          <g>
            <path d={sector(a, 52, 150)} fill="none" className="stroke-gold" strokeWidth={2.5} strokeLinejoin="round" />
            <polygon points={`${l1},${l2} ${tx},${ty} ${r1},${r2}`} className="fill-gold" />
          </g>
        );
      })()}
    </svg>
  );
}
