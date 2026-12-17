"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useSessionResult } from "@/lib/session-result";
import type { DateOnlyReading, Reading } from "../services/reading";

type Value = Reading | DateOnlyReading | null;
const Ctx = createContext<{ reading: Value; setReading: (r: Value) => void; ready: boolean } | null>(null);

/** Giữ kết quả trong tab đang mở (sessionStorage): tải lại trang vẫn còn, đóng tab là mất. Không ghi localStorage, cookie hay URL. */
export function ReadingProvider({ children }: { children: ReactNode }) {
  const [reading, setReading, ready] = useSessionResult<Value>("tu-vi");
  return <Ctx.Provider value={useMemo(() => ({ reading, setReading, ready }), [reading, setReading, ready])}>{children}</Ctx.Provider>;
}
export function useReading() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useReading cần nằm trong ReadingProvider.");
  return ctx;
}
