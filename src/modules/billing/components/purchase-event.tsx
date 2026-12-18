"use client";

import { useEffect } from "react";
import { trackPurchase } from "@/lib/tracking/meta-pixel";

/** Chỉ được dựng khi máy chủ đã xác nhận đơn đã thanh toán (xem paidOrderForTracking). Không hiện gì. */
export function PurchaseEvent({ orderCode, amount }: { orderCode: number; amount: number }) {
  useEffect(() => {
    trackPurchase(orderCode, amount);
  }, [orderCode, amount]);
  return null;
}
