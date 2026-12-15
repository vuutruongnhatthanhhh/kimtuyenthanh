"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { MAX_YEAR, MIN_YEAR } from "@/modules/lich/lunar";

/** Chọn năm dương lịch: gõ trực tiếp hoặc bấm năm trước, năm sau. */
export function YearField({ id, year, onChange }: { id: string; year: number; onChange: (y: number) => void }) {
  const [text, setText] = useState(String(year));
  const set = (y: number) => {
    if (y < MIN_YEAR || y > MAX_YEAR) return;
    setText(String(y));
    onChange(y);
  };
  const btn = "grid size-10 place-items-center rounded-sm border border-line text-soft hover:border-gold hover:text-gold-soft disabled:opacity-40";
  return (
    <div className="flex items-end gap-2">
      <button type="button" className={btn} onClick={() => set(year - 1)} disabled={year <= MIN_YEAR} aria-label="Năm trước"><ChevronLeft className="size-5" /></button>
      <div>
        <label htmlFor={id} className="mb-1 block text-sm text-soft">Năm</label>
        <input
          id={id} type="text" inputMode="numeric" maxLength={4} value={text}
          className="h-10 w-24 rounded-sm border border-line bg-deep/50 px-3 text-ink focus:border-gold focus:outline-none"
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, "").slice(0, 4);
            setText(v);
            const y = Number(v);
            if (v.length === 4 && y >= MIN_YEAR && y <= MAX_YEAR) onChange(y);
          }}
        />
      </div>
      <button type="button" className={btn} onClick={() => set(year + 1)} disabled={year >= MAX_YEAR} aria-label="Năm sau"><ChevronRight className="size-5" /></button>
    </div>
  );
}
