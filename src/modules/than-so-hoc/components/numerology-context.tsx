"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useSessionResult } from "@/lib/session-result";
import type { NumerologyChart } from "../engine/compute";

const Ctx = createContext<{ chart: NumerologyChart | null; setChart: (c: NumerologyChart | null) => void; ready: boolean } | null>(null);

/** Giữ kết quả trong tab đang mở (sessionStorage): tải lại trang vẫn còn, đóng tab là mất. Không ghi localStorage, cookie hay URL. */
export function NumerologyProvider({ children }: { children: ReactNode }) {
  const [chart, setChart, ready] = useSessionResult<NumerologyChart>("than-so-hoc");
  return <Ctx.Provider value={useMemo(() => ({ chart, setChart, ready }), [chart, setChart, ready])}>{children}</Ctx.Provider>;
}
export function useNumerology() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useNumerology cần nằm trong NumerologyProvider.");
  return ctx;
}
