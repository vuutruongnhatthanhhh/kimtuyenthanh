import { cn } from "@/lib/utils";

/** Điểm 1–5 dạng chấm. Đọc được bằng trình đọc màn hình và không chỉ dựa vào màu. */
export function ScoreDots({ score, className }: { score: number; className?: string }) {
  return (
    <span role="img" aria-label={`${score} trên 5`} className={cn("inline-flex items-center gap-1", className)}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} aria-hidden="true" className={cn("size-2.5 rounded-full border", i <= score ? "border-gold bg-gold" : "border-line bg-transparent")} />
      ))}
    </span>
  );
}
