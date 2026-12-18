"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { writeConsent } from "@/lib/tracking/consent";
import { grantPixel, revokePixel } from "@/lib/tracking/meta-pixel";
import { usePixelEnabled } from "./use-ads-consent";

/** Hỏi đồng ý cookie quảng cáo. Hai lựa chọn ngang nhau; chưa chọn thì không tải gì của Meta. */
export function ConsentBanner() {
  return (
    <section aria-labelledby="cookie-title" className="no-print fixed inset-x-3 bottom-3 z-40 mx-auto max-w-2xl rounded-sm border border-line bg-umber p-5 shadow-lift sm:inset-x-6">
      <h2 id="cookie-title" className="font-display text-lg text-ink">Cookie quảng cáo</h2>
      <p className="mt-2 text-sm text-soft">
        Kim Tuyền Thanh muốn dùng Meta Pixel (Facebook) để đo hiệu quả quảng cáo, chỉ trên các trang chung như trang chủ, bảng giá, chính sách và khi bạn mua lượt.
        Không gửi họ tên, email, ngày giờ sinh, câu hỏi hay kết quả luận giải. Bạn đổi ý được bất cứ lúc nào ở chân trang.{" "}
        <Link href="/chinh-sach-bao-mat" className="underline underline-offset-2 hover:text-ink">Chính sách bảo mật</Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button size="sm" onClick={() => { writeConsent("granted"); grantPixel(); }}>Đồng ý</Button>
        <Button size="sm" variant="outline" onClick={() => { revokePixel(); writeConsent("denied"); }}>Từ chối</Button>
      </div>
    </section>
  );
}

/** Nút ở chân trang để xem lại / rút lại lựa chọn. Chỉ hiện khi Pixel được bật trên tên miền này. */
export function CookieSettingsButton({ className }: { className?: string }) {
  const enabled = usePixelEnabled();
  if (!enabled) return null;
  return (
    <button type="button" className={className} onClick={() => { revokePixel(); writeConsent(null); }}>
      Cài đặt cookie quảng cáo
    </button>
  );
}
