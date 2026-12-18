"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { trackInitiateCheckout } from "@/lib/tracking/meta-pixel";
import { startCheckout } from "../actions";
import { PACKAGES, formatVnd, type PackageId } from "../plans";

const FEATURES: Record<PackageId, string[]> = {
  "le-1": ["Mở đầy đủ một kết quả bất kỳ", "Xem lại kết quả đó miễn phí"],
  "goi-10": ["10 lượt, mỗi lượt 10.000đ", "Lượt không hết hạn, dùng dần", "Hợp để xem cho cả nhà"],
  thang: ["Mở bao nhiêu kết quả cũng được, không trừ lượt", "Dùng cho mọi công cụ, xem cho cả nhà", "Hiệu lực 30 ngày kể từ lúc thanh toán", "Lượt đang có được giữ nguyên"],
};

/** Ba gói giá. Bấm mua thì máy chủ tạo đơn payOS rồi chuyển sang trang thanh toán. */
export function Pricing({ signedIn }: { signedIn: boolean }) {
  const [busy, setBusy] = useState<PackageId | null>(null);
  const [error, setError] = useState("");
  const [, start] = useTransition();

  const buy = (id: PackageId) => {
    setError("");
    setBusy(id);
    start(async () => {
      const r = await startCheckout(id).catch(() => ({ ok: false as const, error: "Không kết nối được máy chủ. Vui lòng thử lại." }));
      if (r.ok) {
        await trackInitiateCheckout(r.orderCode, r.amount);
        window.location.assign(r.url);
        return;
      }
      setBusy(null);
      setError(r.error);
    });
  };

  return (
    <div>
      <ul className="grid gap-5 md:grid-cols-3">
        {PACKAGES.map((p) => {
          const featured = p.id === "goi-10";
          return (
            <li key={p.id} className={cn("flex flex-col rounded-sm border p-6", featured ? "border-gold bg-raised" : "border-line/70 bg-umber/50")}>
              {featured && <p className="mb-2 text-xs font-medium tracking-wide text-gold uppercase">Tiết kiệm nhất</p>}
              <h2 className="font-display text-2xl">{p.name}</h2>
              <p className="mt-3 font-display text-4xl text-gold-soft">{formatVnd(p.price)}</p>
              <p className={cn("mt-1 text-sm", featured ? "text-soft" : "text-muted")}>{p.detail}</p>
              <ul className="mt-5 flex-1 space-y-2 text-soft">
                {FEATURES[p.id].map((f) => (
                  <li key={f} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-moc" aria-hidden="true" />{f}</li>
                ))}
              </ul>
              {signedIn ? (
                <Button className="mt-6" variant={featured ? "gold" : "outline"} onClick={() => buy(p.id)} disabled={busy !== null}>
                  {busy === p.id ? "Đang mở trang thanh toán…" : `Mua ${p.name.toLowerCase()}`}
                </Button>
              ) : (
                <Button asChild className="mt-6" variant={featured ? "gold" : "outline"}><Link href="/dang-nhap?tiep=%2Fpremium">Đăng nhập để mua</Link></Button>
              )}
            </li>
          );
        })}
      </ul>
      {error && <p role="alert" className="mt-5 text-danger">{error}</p>}
    </div>
  );
}
