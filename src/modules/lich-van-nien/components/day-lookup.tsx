"use client";

import { useRef, useState } from "react";
import { DateInput, parseDmy, toDmy } from "@/components/shared/date-input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { addDays, MAX_YEAR, MIN_YEAR, leapMonthOf, lunarToSolar, type SolarDate } from "@/modules/lich/lunar";
import { dayInfo } from "../engine/day";
import { DayDetail } from "./day-detail";

const field = "h-10 w-full rounded-sm border border-line bg-deep/50 px-3 text-ink focus:border-gold focus:outline-none";
const num = (v: string, n: number) => v.replace(/\D/g, "").slice(0, n);

export function DayLookup() {
  const [mode, setMode] = useState<"duong" | "am">("duong");
  const [solarText, setSolarText] = useState("");
  const [lunar, setLunar] = useState({ day: "", month: "", year: "" });
  const [leap, setLeap] = useState(false);
  const [error, setError] = useState("");
  const [date, setDate] = useState<SolarDate | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const ly = Number(lunar.year);
  const leapMonth = mode === "am" && lunar.year.length === 4 && ly >= MIN_YEAR && ly <= MAX_YEAR ? leapMonthOf(ly) : null;
  const canLeap = leapMonth !== null && Number(lunar.month) === leapMonth;

  const show = (d: SolarDate) => {
    setDate(d);
    setError("");
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "duong") {
      const d = parseDmy(solarText);
      if (!d) return setError("Ngày chưa đúng. Nhập theo dạng ngày/tháng/năm, ví dụ 15/12/2026.");
      if (d.year < MIN_YEAR || d.year > MAX_YEAR) return setError(`Năm cần trong khoảng ${MIN_YEAR}–${MAX_YEAR}.`);
      return show(d);
    }
    const [day, month, year] = [Number(lunar.day), Number(lunar.month), Number(lunar.year)];
    if (!lunar.day || !lunar.month || lunar.year.length !== 4) return setError("Nhập đủ ngày, tháng và năm âm lịch (năm bốn chữ số).");
    if (year < MIN_YEAR || year > MAX_YEAR) return setError(`Năm cần trong khoảng ${MIN_YEAR}–${MAX_YEAR}.`);
    if (month < 1 || month > 12) return setError("Tháng âm lịch từ 1 đến 12.");
    try {
      show(lunarToSolar({ day, month, year, isLeapMonth: canLeap && leap }));
    } catch (err) {
      setError(err instanceof RangeError ? err.message : "Không đổi được ngày này.");
    }
  };

  const step = (n: number) => {
    if (!date) return;
    const d = addDays(date, n);
    if (d.year < MIN_YEAR || d.year > MAX_YEAR) return;
    setDate(d);
    setSolarText(toDmy(d));
  };

  return (
    <div className="space-y-10">
      <form onSubmit={submit} noValidate className="max-w-3xl space-y-5">
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-soft">Ngày bạn nhập là</legend>
          <div className="flex max-w-xs rounded-sm border border-line bg-deep/50 p-1">
            {(["duong", "am"] as const).map((m) => (
              <label key={m} className="relative flex-1 cursor-pointer">
                <input type="radio" name="xn-mode" value={m} checked={mode === m} onChange={() => { setMode(m); setError(""); }} className="peer sr-only" />
                <span className="flex h-8 items-center justify-center rounded-sm text-sm text-soft peer-checked:bg-gold peer-checked:font-medium peer-checked:text-deep peer-focus-visible:outline-2 peer-focus-visible:outline-gold-soft">{m === "duong" ? "Dương lịch" : "Âm lịch"}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {mode === "duong" ? (
          <div className="max-w-xs">
            <label htmlFor="xn-date" className="mb-2 block text-sm font-medium text-soft">Ngày dương lịch</label>
            <DateInput id="xn-date" value={solarText} onChange={setSolarText} className={field} />
          </div>
        ) : (
          <div className="flex flex-wrap items-end gap-3">
            {(["day", "month", "year"] as const).map((k) => (
              <div key={k} className={k === "year" ? "w-28" : "w-20"}>
                <label htmlFor={`xn-am-${k}`} className="mb-2 block text-sm font-medium text-soft">{k === "day" ? "Ngày âm" : k === "month" ? "Tháng âm" : "Năm âm"}</label>
                <input id={`xn-am-${k}`} type="text" inputMode="numeric" autoComplete="off" maxLength={k === "year" ? 4 : 2} placeholder={k === "year" ? "2026" : "1"} value={lunar[k]} onChange={(e) => setLunar({ ...lunar, [k]: num(e.target.value, k === "year" ? 4 : 2) })} className={field} />
              </div>
            ))}
            <label className={cn("flex h-10 items-center gap-2 text-sm", canLeap ? "text-soft" : "text-muted")}>
              <input type="checkbox" checked={canLeap && leap} disabled={!canLeap} onChange={(e) => setLeap(e.target.checked)} className="size-4 accent-gold" />
              Tháng nhuận
            </label>
          </div>
        )}
        {mode === "am" && leapMonth !== null && <p className="text-xs text-muted">Năm {lunar.year} âm lịch có tháng {leapMonth} nhuận.</p>}
        {error && <p className="border-l-2 border-danger pl-4 text-danger">{error}</p>}
        <Button type="submit">Xem ngày</Button>
      </form>

      {date && (
        <div ref={resultRef} tabIndex={-1} className="focus:outline-none">
          <div className="mb-4 flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => step(-1)}>Ngày trước</Button>
            <Button type="button" variant="outline" size="sm" onClick={() => step(1)}>Ngày sau</Button>
          </div>
          <DayDetail info={dayInfo(date)} />
        </div>
      )}
    </div>
  );
}
