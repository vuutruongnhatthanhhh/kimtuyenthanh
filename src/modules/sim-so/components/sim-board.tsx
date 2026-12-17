"use client";

import { Plus, X } from "lucide-react";
import { useRef, useState } from "react";
import { useSessionResult } from "@/lib/session-result";
import { PrefillNote, usePrefill } from "@/modules/ho-so/components/prefill-context";
import { DateInput, parseDmy } from "@/components/shared/date-input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES } from "@/modules/lich/can-chi";
import { MAX_YEAR, MIN_YEAR } from "@/modules/lich/lunar";
import { analyzeSim, formatPhone, normalizePhone, type SimResult } from "../engine/sim";
import { SimView } from "./sim-view";

const field = "h-10 w-full rounded-sm border border-line bg-deep/50 px-3 text-ink focus:border-gold focus:outline-none";
const LABELS = ["Số điện thoại", "Số thứ hai", "Số thứ ba"];
const BALANCE = { hop: "Tương hợp", "can-bang": "Trung hòa", "nghieng-khac": "Nghiêng khắc" } as const;

export function SimBoard() {
  const [numbers, setNumbers] = useState([""]);
  const pre = usePrefill();
  const [date, setDate] = useState(pre?.date ?? "");
  const [error, setError] = useState("");
  const [saved, setResults] = useSessionResult<SimResult[]>("sim-so");
  const results = saved ?? [];
  const [active, setActive] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const setAt = (i: number, v: string) => setNumbers(numbers.map((x, k) => (k === i ? v : x)));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const filled = numbers.map((x) => x.trim()).filter(Boolean);
    if (filled.length === 0) return setError("Hãy nhập số điện thoại.");
    const parsed = filled.map(normalizePhone);
    const bad = parsed.findIndex((p) => !p);
    if (bad !== -1) return setError(`${filled.length > 1 ? `Số thứ ${bad + 1} ` : "Số điện thoại "}chưa đúng. Nhập số di động Việt Nam 10 chữ số, ví dụ 0912 345 678.`);
    let birth = null;
    if (date.trim()) {
      birth = parseDmy(date);
      if (!birth) return setError("Ngày sinh chưa đúng. Nhập theo dạng ngày/tháng/năm, ví dụ 20/05/1990.");
      if (birth.year < MIN_YEAR || birth.year > MAX_YEAR - 1) return setError(`Năm sinh cần trong khoảng ${MIN_YEAR}–${MAX_YEAR - 1}.`);
    }
    setError("");
    setResults((parsed as string[]).map((n) => analyzeSim(n, birth)));
    setActive(0);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const r = results[active];
  return (
    <div className="space-y-12">
      <form onSubmit={submit} noValidate className="max-w-2xl space-y-7">
        <PrefillNote prefill={pre} />
        <div className="space-y-4">
          {numbers.map((v, i) => (
            <div key={i}>
              <label htmlFor={`sim-${i}`} className="mb-2 block text-sm font-medium text-soft">{LABELS[i]}</label>
              <div className="flex gap-2">
                <input id={`sim-${i}`} type="text" inputMode="tel" autoComplete="off" placeholder="0912 345 678" maxLength={16} value={v} onChange={(e) => setAt(i, e.target.value)} className={cn(field, "max-w-xs font-display text-lg tracking-wider")} />
                {i > 0 && <button type="button" onClick={() => setNumbers(numbers.filter((_, k) => k !== i))} aria-label={`Bỏ ${LABELS[i].toLowerCase()}`} className="grid size-10 place-items-center rounded-sm border border-line text-muted hover:text-ink"><X className="size-4" /></button>}
              </div>
            </div>
          ))}
          {numbers.length < 3 && (
            <button type="button" onClick={() => setNumbers([...numbers, ""])} className="inline-flex items-center gap-2 text-sm text-gold-soft hover:underline">
              <Plus className="size-4" aria-hidden="true" />Thêm số để so sánh
            </button>
          )}
        </div>
        <div className="max-w-xs">
          <label htmlFor="sim-date" className="mb-2 block text-sm font-medium text-soft">Ngày sinh chủ thuê bao (không bắt buộc)</label>
          <DateInput id="sim-date" value={date} onChange={setDate} className={field} aria-describedby="sim-date-hint" />
          <p id="sim-date-hint" className="mt-1 text-xs text-muted">Ngày/tháng/năm dương lịch, để so dãy số với mệnh.</p>
        </div>
        {error && <p role="alert" className="text-hoa">{error}</p>}
        <div className="space-y-2">
          <Button type="submit" size="lg">Xem ý nghĩa sim</Button>
          <p className="text-sm text-muted">Mọi thứ được tính ngay trên máy bạn. Số điện thoại và ngày sinh không được gửi đi; kết quả chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất.</p>
        </div>
      </form>

      {r && (
        <section aria-labelledby="sim-kq" className="space-y-10 border-t border-gold/40 pt-10">
          <h2 id="sim-kq" ref={headingRef} tabIndex={-1} className="text-4xl focus:outline-none">{results.length > 1 ? `So sánh ${results.length} số` : "Ý nghĩa dãy số"}</h2>

          {results.length > 1 && (
            <>
              <div role="region" aria-label="Bảng so sánh các số" tabIndex={0} className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-gold-soft">
                <table className="w-full min-w-[36rem] text-left text-sm">
                  <thead className="text-muted">
                    <tr className="border-b border-line/70"><th className="py-2 pr-3 font-normal">Số</th><th className="py-2 pr-3 font-normal">Nút</th><th className="py-2 pr-3 font-normal">Dương / âm</th><th className="py-2 pr-3 font-normal">Đuôi</th><th className="py-2 pr-3 font-normal">Quẻ</th>{results[0].menh && <th className="py-2 font-normal">Với mệnh {ELEMENT_NAMES[results[0].menh.napAm.element]}</th>}</tr>
                  </thead>
                  <tbody>
                    {results.map((x) => (
                      <tr key={x.number} className="border-b border-line/50 text-soft">
                        <td className="py-2 pr-3 font-display text-base whitespace-nowrap text-ink">{formatPhone(x.number)}</td>
                        <td className="py-2 pr-3">{x.nut}</td>
                        <td className="py-2 pr-3">{x.yinYang.duong} / {x.yinYang.am}</td>
                        <td className="py-2 pr-3">{x.patterns.map((p) => p.name).join(", ") || x.combos.slice(0, 2).map((c) => c.name).join(", ") || "Thường"}</td>
                        <td className="py-2 pr-3">{x.hexagram.main.fullName}</td>
                        {x.menh && <td className="py-2">{BALANCE[x.menh.balance]}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div role="group" aria-label="Xem chi tiết từng số" className="flex flex-wrap gap-2">
                {results.map((x, i) => (
                  <button key={x.number} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={cn("rounded-sm border px-3 py-1.5 text-sm", i === active ? "border-gold bg-gold text-deep" : "border-line text-soft hover:border-gold/60")}>{formatPhone(x.number)}</button>
                ))}
              </div>
            </>
          )}

          <SimView key={r.number} r={r} gateData={{ numbers: results.map((x) => x.number).sort(), canChi: r.menh?.canChi ?? null }} />
        </section>
      )}
    </div>
  );
}
