"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

/** Thông tin điền sẵn khi mở một công cụ từ Hồ sơ của tôi. */
export interface Prefill {
  name: string;
  gender: "nam" | "nu";
  /** Ngày sinh dương lịch dd/mm/yyyy. */
  date: string;
  lunarYear: number;
  surname: string;
  /** Giờ sinh hh:mm và nơi sinh, nếu có (dùng khi lưu vào Hồ sơ). */
  time?: string;
  placeId?: string;
}

const Ctx = createContext<{ value: Prefill | null; set: (p: Prefill | null) => void } | null>(null);

/** Chỉ giữ trong bộ nhớ của tab: không đưa vào URL, localStorage hay cookie. */
export function PrefillProvider({ children }: { children: ReactNode }) {
  const [value, set] = useState<Prefill | null>(null);
  return <Ctx.Provider value={useMemo(() => ({ value, set }), [value])}>{children}</Ctx.Provider>;
}

export function useSetPrefill() {
  return useContext(Ctx)?.set ?? (() => {});
}

/** Đọc thông tin điền sẵn một lần khi công cụ mở ra rồi xóa, để lần sau mở lại là form trống. */
export function usePrefill(): Prefill | null {
  const ctx = useContext(Ctx);
  const [value] = useState(() => ctx?.value ?? null);
  const set = ctx?.set;
  useEffect(() => {
    if (value && set) set(null);
  }, [value, set]);
  return value;
}

export function PrefillNote({ prefill }: { prefill: Prefill | null }) {
  if (!prefill) return null;
  return <p className="rounded-sm border border-gold/30 bg-gold/5 px-4 py-3 text-sm text-soft">Đã điền sẵn thông tin của <strong className="font-medium text-ink">{prefill.name}</strong> từ Hồ sơ của tôi. Bạn vẫn sửa được trước khi xem.</p>;
}
