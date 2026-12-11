"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { DateOnlyReading, Reading } from "../services/reading";

type Value = Reading | DateOnlyReading | null;
const Ctx = createContext<{ reading: Value; setReading: (r: Value) => void } | null>(null);

/** Giữ kết quả trong bộ nhớ của tab. Cố ý không ghi localStorage, cookie hay URL. */
export function ReadingProvider({ children }: { children: ReactNode }) {
  const [reading, setReading] = useState<Value>(null);
  return <Ctx.Provider value={useMemo(() => ({ reading, setReading }), [reading])}>{children}</Ctx.Provider>;
}
export function useReading() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useReading cần nằm trong ReadingProvider.");
  return ctx;
}
