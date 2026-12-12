"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { NumerologyChart } from "../engine/compute";

const Ctx = createContext<{ chart: NumerologyChart | null; setChart: (c: NumerologyChart | null) => void } | null>(null);

/** Giữ kết quả trong bộ nhớ của tab. Không gửi lên máy chủ, không ghi localStorage, cookie hay URL. */
export function NumerologyProvider({ children }: { children: ReactNode }) {
  const [chart, setChart] = useState<NumerologyChart | null>(null);
  return <Ctx.Provider value={useMemo(() => ({ chart, setChart }), [chart])}>{children}</Ctx.Provider>;
}
export function useNumerology() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useNumerology cần nằm trong NumerologyProvider.");
  return ctx;
}
