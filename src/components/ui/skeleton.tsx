import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Khối xám giữ chỗ trong lúc chờ dữ liệu. */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-sm bg-line/40 motion-reduce:animate-none", className)} />;
}

/** Khung trang chờ: cùng lề và độ rộng với <Page> để khi nội dung thật hiện ra không bị nhảy. */
export function PageSkeleton({ title, children, width = "max-w-5xl" }: { title?: string; children: ReactNode; width?: string }) {
  return (
    <div role="status" aria-live="polite" className={cn("mx-auto px-4 pt-12 sm:px-6 lg:px-8", width)}>
      <span className="sr-only">Đang tải…</span>
      {title ? <h1 className="text-4xl sm:text-5xl">{title}</h1> : <Skeleton className="h-12 w-2/3 max-w-md sm:h-14" />}
      {children}
    </div>
  );
}
