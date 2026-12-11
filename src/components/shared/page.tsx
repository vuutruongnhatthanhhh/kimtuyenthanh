import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Khung trang nội dung: tiêu đề lớn, lời dẫn, chiều rộng đọc thoải mái. */
export function Page({ title, lead, children, width = "max-w-5xl" }: { title: string; lead?: ReactNode; children: ReactNode; width?: string }) {
  return (
    <div className={cn("mx-auto px-4 pt-12 sm:px-6 lg:px-8", width)}>
      <h1 className="text-4xl sm:text-5xl">{title}</h1>
      {lead && <p className="mt-4 max-w-prose text-lg text-soft">{lead}</p>}
      <div className="mt-10">{children}</div>
    </div>
  );
}
