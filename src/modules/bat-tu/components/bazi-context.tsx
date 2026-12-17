"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useSessionResult } from "@/lib/session-result";
import type { BaziChart } from "../domain/types";

const Ctx = createContext<{ chart: BaziChart | null; setChart: (c: BaziChart | null) => void; ready: boolean } | null>(null);

/** Giữ kết quả trong tab đang mở (sessionStorage): tải lại trang vẫn còn, đóng tab là mất. Không ghi localStorage, cookie hay URL. */
export function BaziProvider({ children }: { children: ReactNode }) {
  const [chart, setChart, ready] = useSessionResult<BaziChart>("bat-tu");
  return <Ctx.Provider value={useMemo(() => ({ chart, setChart, ready }), [chart, setChart, ready])}>{children}</Ctx.Provider>;
}
export function useBazi() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useBazi cần nằm trong BaziProvider.");
  return ctx;
}
