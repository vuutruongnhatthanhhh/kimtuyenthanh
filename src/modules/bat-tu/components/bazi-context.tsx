"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { BaziChart } from "../domain/types";

const Ctx = createContext<{ chart: BaziChart | null; setChart: (c: BaziChart | null) => void } | null>(null);

/** Giữ lá số trong bộ nhớ của tab. Cố ý không ghi localStorage, cookie hay URL. */
export function BaziProvider({ children }: { children: ReactNode }) {
  const [chart, setChart] = useState<BaziChart | null>(null);
  return <Ctx.Provider value={useMemo(() => ({ chart, setChart }), [chart])}>{children}</Ctx.Provider>;
}
export function useBazi() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useBazi cần nằm trong BaziProvider.");
  return ctx;
}
