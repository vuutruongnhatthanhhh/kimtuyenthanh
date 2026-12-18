"use client";

import { useSyncExternalStore } from "react";
import { onConsentChange, readConsent, type AdsConsent } from "@/lib/tracking/consent";
import { pixelEnabled } from "@/lib/tracking/meta-pixel";

/** "ssr": đang dựng trên máy chủ hoặc chưa hydrate; khi đó không hiện gì và không gửi gì. */
export function useAdsConsent(): AdsConsent | "ssr" {
  return useSyncExternalStore(onConsentChange, readConsent, () => "ssr" as const);
}

export function usePixelEnabled(): boolean {
  return useSyncExternalStore(() => () => {}, pixelEnabled, () => false);
}
