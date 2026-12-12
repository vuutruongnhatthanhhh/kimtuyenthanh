"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { NatalChart } from "../engine/chart";

const Ctx = createContext<{ chart: NatalChart | null; setChart: (c: NatalChart | null) => void } | null>(null);

/** Giữ bản đồ sao trong bộ nhớ của tab. Không gửi lên máy chủ, không ghi localStorage, cookie hay URL. */
export function AstroProvider({ children }: { children: ReactNode }) {
  const [chart, setChart] = useState<NatalChart | null>(null);
  return <Ctx.Provider value={useMemo(() => ({ chart, setChart }), [chart])}>{children}</Ctx.Provider>;
}
export function useAstro() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAstro cần nằm trong AstroProvider.");
  return ctx;
}
