"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Tổng quan" },
  { href: "/admin/nguoi-dung", label: "Người dùng" },
  { href: "/admin/don-hang", label: "Đơn thanh toán" },
  { href: "/admin/thong-ke", label: "Thống kê lượt mở" },
  { href: "/admin/quan-tri-vien", label: "Quản trị viên" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Quản trị" className="mb-10 flex flex-wrap gap-2 border-b border-line/70 pb-4">
      {LINKS.map(({ href, label }) => {
        const active = href === "/admin" ? path === href : path.startsWith(href);
        return (
          <Link key={href} href={href} aria-current={active ? "page" : undefined} className={cn("rounded-sm px-3.5 py-2 text-sm transition-colors", active ? "bg-gold text-deep font-medium" : "text-soft hover:bg-raised hover:text-ink")}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
