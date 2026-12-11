"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-4 pt-24 text-center">
      <h1 className="text-4xl">Trang này đang gặp trục trặc</h1>
      <p className="mt-4 text-soft">Thử tải lại. Nếu vẫn lỗi, bạn quay lại sau ít phút.</p>
      <Button className="mt-8" onClick={reset}>Thử lại</Button>
    </div>
  );
}
