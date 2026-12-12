"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Compatibility } from "../engine/compute";

const Ctx = createContext<{ result: Compatibility | null; setResult: (c: Compatibility | null) => void } | null>(null);

/** Giữ kết quả trong bộ nhớ của tab. Không ghi localStorage, cookie hay URL. */
export function CompatProvider({ children }: { children: ReactNode }) {
  const [result, setResult] = useState<Compatibility | null>(null);
  return <Ctx.Provider value={useMemo(() => ({ result, setResult }), [result])}>{children}</Ctx.Provider>;
}
export function useCompat() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCompat cần nằm trong CompatProvider.");
  return ctx;
}
