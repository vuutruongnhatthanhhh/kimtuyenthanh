"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useBazi } from "./bazi-context";
import { BaziView } from "./bazi-view";

export function BaziResultPage() {
  const { chart } = useBazi();
  if (!chart) {
    return (
      <div className="mx-auto max-w-2xl px-4 pt-20 text-center sm:px-6">
        <h1 className="text-4xl">Chưa có lá số để xem</h1>
        <p className="mt-4 text-soft">Để giữ riêng tư, lá số chỉ tồn tại khi trang còn mở và mất khi tải lại. Nhập ngày giờ sinh để lập lại.</p>
        <Button asChild size="lg" className="mt-8"><Link href="/bat-tu/lap-la-so">Lập Bát Tự</Link></Button>
      </div>
    );
  }
  return <BaziView chart={chart} />;
}
