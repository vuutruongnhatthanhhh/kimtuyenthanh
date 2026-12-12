"use client";

import { isValidSolar, type SolarDate } from "@/modules/lich/lunar";

/**
 * Định dạng chuỗi người dùng gõ thành dd/mm/yyyy. Gõ liền chữ số thì tự chèn "/";
 * dán "5-2-1990" hay "5.2.1990" thì đổi dấu phân cách và thêm số 0.
 */
export function formatDmy(raw: string): string {
  const parts = raw.trim().split(/[/.\-\s]+/);
  if (parts.length === 3 && parts.every((p) => /^\d+$/.test(p)) && parts[2].length === 4 && parts[0].length <= 2 && parts[1].length <= 2) {
    return `${parts[0].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[2]}`;
  }
  const d = raw.replace(/\D/g, "").slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

/** Đọc dd/mm/yyyy; trả null nếu chưa đủ hoặc ngày không tồn tại (như 31/02). */
export function parseDmy(value: string): SolarDate | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value.trim());
  if (!m) return null;
  const date = { day: Number(m[1]), month: Number(m[2]), year: Number(m[3]) };
  return isValidSolar(date) ? date : null;
}

export const toDmy = (d: SolarDate) => `${String(d.day).padStart(2, "0")}/${String(d.month).padStart(2, "0")}/${d.year}`;

interface Props { id: string; value: string; onChange: (v: string) => void; className?: string; "aria-describedby"?: string }

/** Ô nhập ngày luôn theo dd/mm/yyyy, không phụ thuộc ngôn ngữ của trình duyệt. */
export function DateInput({ id, value, onChange, className, ...rest }: Props) {
  return (
    <input id={id} type="text" inputMode="numeric" autoComplete="off" placeholder="dd/mm/yyyy" maxLength={10} value={value} onChange={(e) => onChange(formatDmy(e.target.value))} className={className} aria-describedby={rest["aria-describedby"]} />
  );
}
