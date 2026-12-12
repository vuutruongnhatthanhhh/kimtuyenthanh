"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCompat } from "./compat-context";
import { CompatView } from "./compat-view";

export function CompatResultPage() {
  const { result } = useCompat();
  if (!result) {
    return (
      <div className="mx-auto max-w-2xl px-4 pt-20 text-center sm:px-6">
        <h1 className="text-4xl">Chưa có kết quả để xem</h1>
        <p className="mt-4 text-soft">Để giữ riêng tư, kết quả chỉ tồn tại khi trang còn mở và mất khi tải lại. Nhập lại ngày sinh hai người để xem.</p>
        <Button asChild size="lg" className="mt-8"><Link href="/tinh-duyen/xem">Xem tình duyên</Link></Button>
      </div>
    );
  }
  return <CompatView result={result} />;
}
