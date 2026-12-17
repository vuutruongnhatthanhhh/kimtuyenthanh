"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useSessionResult } from "@/lib/session-result";
import type { NatalChart } from "../engine/chart";

const Ctx = createContext<{ chart: NatalChart | null; setChart: (c: NatalChart | null) => void; ready: boolean } | null>(null);

/** Giữ kết quả trong tab đang mở (sessionStorage): tải lại trang vẫn còn, đóng tab là mất. Không ghi localStorage, cookie hay URL. */
export function AstroProvider({ children }: { children: ReactNode }) {
  const [chart, setChart, ready] = useSessionResult<NatalChart>("chiem-tinh");
  return <Ctx.Provider value={useMemo(() => ({ chart, setChart, ready }), [chart, setChart, ready])}>{children}</Ctx.Provider>;
}
export function useAstro() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAstro cần nằm trong AstroProvider.");
  return ctx;
}
