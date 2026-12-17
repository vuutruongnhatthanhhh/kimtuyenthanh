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
import { analyzePlate, formatPlate, parsePlate, type PlateResult, type VehicleKind } from "../engine/plate";
import { PlateView } from "./plate-view";

const field = "h-10 w-full rounded-sm border border-line bg-deep/50 px-3 text-ink focus:border-gold focus:outline-none";
const LABELS = ["Biển số", "Biển thứ hai", "Biển thứ ba"];
const BALANCE = { hop: "Tương hợp", "can-bang": "Trung hòa", "nghieng-khac": "Nghiêng khắc" } as const;
const KINDS: { id: VehicleKind; name: string; example: string }[] = [
  { id: "o-to", name: "Ô tô", example: "51G-123.45" },
  { id: "xe-may", name: "Xe máy", example: "29-B1 123.45" },
];

export function PlateBoard() {
  const [kind, setKind] = useState<VehicleKind>("o-to");
  const [plates, setPlates] = useState([""]);
  const pre = usePrefill();
  const [date, setDate] = useState(pre?.date ?? "");
  const [error, setError] = useState("");
  const [saved, setResults] = useSessionResult<PlateResult[]>("bien-so-xe");
  const results = saved ?? [];
  const [active, setActive] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const example = KINDS.find((k) => k.id === kind)!.example;

  const setAt = (i: number, v: string) => setPlates(plates.map((x, k) => (k === i ? v : x)));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const filled = plates.map((x) => x.trim()).filter(Boolean);
    if (filled.length === 0) return setError("Hãy nhập biển số.");
    const parsed = filled.map((x) => parsePlate(x, kind));
    const bad = parsed.findIndex((p) => !p);
    if (bad !== -1) return setError(`${filled.length > 1 ? `Biển thứ ${bad + 1} ` : "Biển số "}chưa đúng dạng ${kind === "o-to" ? "ô tô" : "xe máy"}. Ví dụ: ${example}.`);
    let birth = null;
    if (date.trim()) {
      birth = parseDmy(date);
      if (!birth) return setError("Ngày sinh chưa đúng. Nhập theo dạng ngày/tháng/năm, ví dụ 20/05/1990.");
      if (birth.year < MIN_YEAR || birth.year > MAX_YEAR - 1) return setError(`Năm sinh cần trong khoảng ${MIN_YEAR}–${MAX_YEAR - 1}.`);
    }
    setError("");
    setResults(parsed.map((p) => analyzePlate(p!, birth)));
    setActive(0);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const r = results[active];
  return (
    <div className="space-y-12">
      <form onSubmit={submit} noValidate className="max-w-2xl space-y-7">
        <PrefillNote prefill={pre} />
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-soft">Loại xe</legend>
          <div className="flex max-w-xs rounded-sm border border-line bg-deep/50 p-1">
            {KINDS.map((k) => (
              <label key={k.id} className="relative flex-1 cursor-pointer">
                <input type="radio" name="kind" value={k.id} checked={kind === k.id} onChange={() => setKind(k.id)} className="peer sr-only" />
                <span className="flex h-8 items-center justify-center rounded-sm text-sm text-soft peer-checked:bg-gold peer-checked:font-medium peer-checked:text-deep peer-focus-visible:outline-2 peer-focus-visible:outline-gold-soft">{k.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="space-y-4">
          {plates.map((v, i) => (
            <div key={i}>
              <label htmlFor={`bien-${i}`} className="mb-2 block text-sm font-medium text-soft">{LABELS[i]}</label>
              <div className="flex gap-2">
                <input id={`bien-${i}`} type="text" autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder={example} maxLength={16} value={v} onChange={(e) => setAt(i, e.target.value)} className={cn(field, "max-w-xs font-display text-lg tracking-wider uppercase")} />
                {i > 0 && <button type="button" onClick={() => setPlates(plates.filter((_, k) => k !== i))} aria-label={`Bỏ ${LABELS[i].toLowerCase()}`} className="grid size-10 place-items-center rounded-sm border border-line text-muted hover:text-ink"><X className="size-4" /></button>}
              </div>
            </div>
          ))}
          {plates.length < 3 && (
            <button type="button" onClick={() => setPlates([...plates, ""])} className="inline-flex items-center gap-2 text-sm text-gold-soft hover:underline">
              <Plus className="size-4" aria-hidden="true" />Thêm biển để so sánh
            </button>
          )}
        </div>
        <div className="max-w-xs">
          <label htmlFor="bien-date" className="mb-2 block text-sm font-medium text-soft">Ngày sinh chủ xe (không bắt buộc)</label>
          <DateInput id="bien-date" value={date} onChange={setDate} className={field} aria-describedby="bien-date-hint" />
          <p id="bien-date-hint" className="mt-1 text-xs text-muted">Ngày/tháng/năm dương lịch, để so với mệnh và gợi ý màu xe.</p>
        </div>
        {error && <p role="alert" className="text-hoa">{error}</p>}
        <div className="space-y-2">
          <Button type="submit" size="lg">Xem ý nghĩa biển số</Button>
          <p className="text-sm text-muted">Mọi thứ được tính ngay trên máy bạn. Biển số và ngày sinh không được gửi đi; kết quả chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất.</p>
        </div>
      </form>

      {r && (
        <section aria-labelledby="bien-kq" className="space-y-10 border-t border-gold/40 pt-10">
          <h2 id="bien-kq" ref={headingRef} tabIndex={-1} className="text-4xl focus:outline-none">{results.length > 1 ? `So sánh ${results.length} biển` : "Ý nghĩa biển số"}</h2>

          {results.length > 1 && (
            <>
              <div role="region" aria-label="Bảng so sánh các biển" tabIndex={0} className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-gold-soft">
                <table className="w-full min-w-[36rem] text-left text-sm">
                  <thead className="text-muted">
                    <tr className="border-b border-line/70"><th className="py-2 pr-3 font-normal">Biển</th><th className="py-2 pr-3 font-normal">Nút</th><th className="py-2 pr-3 font-normal">Dương / âm</th><th className="py-2 pr-3 font-normal">Dạng số</th><th className="py-2 pr-3 font-normal">Quẻ</th>{results[0].menh && <th className="py-2 font-normal">Với mệnh {ELEMENT_NAMES[results[0].menh.napAm.element]}</th>}</tr>
                  </thead>
                  <tbody>
                    {results.map((x) => (
                      <tr key={formatPlate(x.plate)} className="border-b border-line/50 text-soft">
                        <td className="py-2 pr-3 font-display text-base whitespace-nowrap text-ink">{formatPlate(x.plate)}</td>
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
              <div role="group" aria-label="Xem chi tiết từng biển" className="flex flex-wrap gap-2">
                {results.map((x, i) => (
                  <button key={formatPlate(x.plate)} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className={cn("rounded-sm border px-3 py-1.5 text-sm", i === active ? "border-gold bg-gold text-deep" : "border-line text-soft hover:border-gold/60")}>{formatPlate(x.plate)}</button>
                ))}
              </div>
            </>
          )}

          <PlateView key={formatPlate(r.plate)} r={r} gateData={{ plates: results.map((x) => formatPlate(x.plate)).sort(), canChi: r.menh?.canChi ?? null }} />
        </section>
      )}
    </div>
  );
}
