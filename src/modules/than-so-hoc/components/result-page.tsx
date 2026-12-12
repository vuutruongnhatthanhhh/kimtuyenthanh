"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useNumerology } from "./numerology-context";
import { NumerologyView } from "./numerology-view";

export function NumerologyResultPage() {
  const { chart } = useNumerology();
  if (!chart) {
    return (
      <div className="mx-auto max-w-2xl px-4 pt-20 text-center sm:px-6">
        <h1 className="text-4xl">Chưa có kết quả để xem</h1>
        <p className="mt-4 text-soft">Để giữ riêng tư, kết quả chỉ tồn tại khi trang còn mở và mất khi tải lại. Nhập lại họ tên và ngày sinh để tính.</p>
        <Button asChild size="lg" className="mt-8"><Link href="/than-so-hoc/tinh">Tính thần số học</Link></Button>
      </div>
    );
  }
  return <NumerologyView chart={chart} />;
}
