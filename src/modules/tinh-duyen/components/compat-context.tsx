"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useSessionResult } from "@/lib/session-result";
import type { Compatibility } from "../engine/compute";

const Ctx = createContext<{ result: Compatibility | null; setResult: (c: Compatibility | null) => void; ready: boolean } | null>(null);

/** Giữ kết quả trong tab đang mở (sessionStorage): tải lại trang vẫn còn, đóng tab là mất. Không ghi localStorage, cookie hay URL. */
export function CompatProvider({ children }: { children: ReactNode }) {
  const [result, setResult, ready] = useSessionResult<Compatibility>("tinh-duyen");
  return <Ctx.Provider value={useMemo(() => ({ result, setResult, ready }), [result, setResult, ready])}>{children}</Ctx.Provider>;
}
export function useCompat() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCompat cần nằm trong CompatProvider.");
  return ctx;
}
