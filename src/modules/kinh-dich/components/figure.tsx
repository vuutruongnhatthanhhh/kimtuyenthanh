import { cn } from "@/lib/utils";

interface Props {
  /** bit 0 là hào dưới cùng. */
  bits: number;
  count?: 3 | 6;
  /** Vị trí hào động (0 là hào dưới). */
  moving?: number[];
  label?: string;
  className?: string;
  /** Hào chưa có giá trị, vẽ mờ. */
  faded?: number[];
  /** Màu hào: mặc định vàng. */
  tone?: "gold" | "ink";
}

/** Vẽ quẻ bằng các vạch: dương là vạch liền, âm là vạch đứt. Hào động có dấu chấm bên phải. */
export function LinesFigure({ bits, count = 6, moving = [], faded = [], label, className, tone = "gold" }: Props) {
  const color = tone === "gold" ? "bg-gold" : "bg-ink/85";
  return (
    <div role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={cn("flex w-16 flex-col", className)}>
      {Array.from({ length: count }, (_, k) => count - 1 - k).map((pos) => {
        const yang = ((bits >> pos) & 1) === 1;
        const mov = moving.includes(pos);
        return (
          <div key={pos} className={cn("relative flex aspect-[10/1] w-full gap-[18%] not-last:mb-[9%]", faded.includes(pos) && "opacity-15")}>
            {yang ? <span className={cn("h-full flex-1 rounded-[1px]", color)} /> : <><span className={cn("h-full flex-1 rounded-[1px]", color)} /><span className={cn("h-full flex-1 rounded-[1px]", color)} /></>}
            {mov && <span className="absolute top-1/2 -right-[16%] size-[0.4rem] -translate-y-1/2 rounded-full bg-hoa" />}
          </div>
        );
      })}
    </div>
  );
}
