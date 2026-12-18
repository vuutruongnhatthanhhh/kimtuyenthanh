import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminNav } from "@/modules/admin/components/admin-nav";
import { requireAdmin } from "@/modules/admin/server/guard";

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/** Khung trang quản trị. Mỗi trang con vẫn tự gọi requireAdmin trước khi đọc dữ liệu. */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin("/admin");
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl sm:text-5xl">Quản trị</h1>
      <div className="mt-6"><AdminNav /></div>
      {children}
    </div>
  );
}
