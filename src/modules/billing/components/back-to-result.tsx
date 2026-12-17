"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { recallSession } from "@/lib/session-result";

/** Quay về trang kết quả đang xem dở trước khi đi mua lượt (nhớ trong thẻ trình duyệt). */
export function BackToResult({ fallback = "/" }: { fallback?: string }) {
  const [href, setHref] = useState<string | null>(null);
  useEffect(() => {
    const back = recallSession("back");
    // Chỉ nhận đường dẫn nội bộ.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHref(back && back.startsWith("/") && !back.startsWith("//") ? back : fallback);
  }, [fallback]);
  if (!href) return null;
  return <Button asChild><Link href={href}>{href === fallback ? "Về trang chủ" : "Quay lại kết quả đang xem"}</Link></Button>;
}
