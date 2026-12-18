"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { clearRegisteredFlag, hasRegisteredFlag, track } from "@/lib/tracking/meta-pixel";
import { useAdsConsent, usePixelEnabled } from "./use-ads-consent";
import { ConsentBanner } from "./consent-banner";

/**
 * Gắn một lần trong layout gốc. Gửi PageView đúng một lần cho mỗi lần chuyển trang (cả chuyển trang phía trình duyệt),
 * chỉ ở trang trong allowlist và sau khi đã đồng ý. Gửi CompleteRegistration khi có cờ đăng ký từ máy chủ.
 * Ngoài bản production trên tên miền chính thức, component này không hiện và không làm gì.
 */
export function MetaPixel() {
  const enabled = usePixelEnabled();
  const consent = useAdsConsent();
  const pathname = usePathname();
  const last = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled || consent === "ssr") return;
    if (consent !== "granted") {
      if (consent === "denied" && hasRegisteredFlag()) clearRegisteredFlag();
      return;
    }
    const key = window.location.pathname + window.location.search;
    if (last.current !== key && track("PageView")) last.current = key;
    if (hasRegisteredFlag() && track("CompleteRegistration", undefined, `reg-${crypto.randomUUID()}`)) clearRegisteredFlag();
  }, [enabled, consent, pathname]);

  return enabled && consent === null ? <ConsentBanner /> : null;
}
