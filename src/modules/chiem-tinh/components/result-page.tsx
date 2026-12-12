"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAstro } from "./astro-context";
import { AstroView } from "./astro-view";

export function AstroResultPage() {
  const { chart } = useAstro();
  if (!chart) {
    return (
      <div className="mx-auto max-w-2xl px-4 pt-20 text-center sm:px-6">
        <h1 className="text-4xl">Chưa có bản đồ sao để xem</h1>
        <p className="mt-4 text-soft">Để giữ riêng tư, bản đồ chỉ tồn tại khi trang còn mở và mất khi tải lại. Nhập lại ngày giờ sinh để lập.</p>
        <Button asChild size="lg" className="mt-8"><Link href="/chiem-tinh/lap-ban-do">Lập bản đồ sao</Link></Button>
      </div>
    );
  }
  return <AstroView chart={chart} />;
}
