"use client";

import { useRef, useState } from "react";
import { useSessionResult } from "@/lib/session-result";
import { Paywall } from "@/modules/billing/components/paywall";
import { PrefillNote, usePrefill } from "@/modules/ho-so/components/prefill-context";
import { Button } from "@/components/ui/button";
import { cn, formatDate } from "@/lib/utils";
import { BRANCHES, nameOf, yearStemBranch } from "@/modules/lich/can-chi";
import { MAX_YEAR, MIN_YEAR, type SolarDate } from "@/modules/lich/lunar";
import { toJdn } from "@/modules/lich/astronomy";
import { TASKS, THAN, TRUC, XIU } from "../data/tables";
import { WEEKDAYS, findGoodDays, type GoodDay } from "../engine/day";

const field = "h-10 w-full rounded-sm border border-line bg-deep/50 px-3 text-ink focus:border-gold focus:outline-none";
const RANGES = [1, 2, 3];

interface Result { list: GoodDay[]; task: (typeof TASKS)[number]; from: SolarDate; months: number; birth: { year: number; branch: number } | null }

const FREE_DAYS = 2;

function DayCard({ info, xiuGood }: GoodDay) {
  return (
    <li className="rounded-sm border border-line/70 bg-umber/50 p-4">
      <p className="flex items-baseline justify-between gap-3">
        <span className="font-display text-2xl text-ink">{formatDate(info.solar)}</span>
        <span className="text-sm text-muted">{WEEKDAYS[info.weekday]}</span>
      </p>
      <p className="text-sm text-gold-soft">Âm lịch {info.lunar.day}/{info.lunar.month}{info.lunar.isLeapMonth ? " nhuận" : ""} · ngày {nameOf(info.day)}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5 text-xs">
        <li className="rounded-full border border-gold/50 px-2 py-0.5 text-gold-soft">{THAN[info.than].name}</li>
        <li className="rounded-full border border-gold/50 px-2 py-0.5 text-gold-soft">Trực {TRUC[info.truc].name}</li>
        <li className={cn("rounded-full border px-2 py-0.5", xiuGood ? "border-gold/50 text-gold-soft" : "border-line text-muted")}>Sao {XIU[info.xiu].name}{xiuGood ? " (tốt)" : ""}</li>
      </ul>
      <p className="mt-3 text-xs text-muted">Giờ hoàng đạo: {info.hours.filter((h) => h.hoangDao).map((h) => BRANCHES[h.branch]).join(", ")}</p>
      {info.holidays.length > 0 && <p className="mt-1 text-xs text-hoa">{info.holidays.map((h) => h.name).join(", ")}</p>}
    </li>
  );
}

export function GoodDayFinder({ today }: { today: SolarDate }) {
  const [taskId, setTaskId] = useState(TASKS[0].id);
  const [start, setStart] = useState({ month: String(today.month), year: String(today.year) });
  const [months, setMonths] = useState(2);
  const pre = usePrefill();
  const [birth, setBirth] = useState(pre ? String(pre.lunarYear) : "");
  const [error, setError] = useState("");
  const [result, setResult] = useSessionResult<Result>("ngay-tot");
  const headingRef = useRef<HTMLHeadingElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const task = TASKS.find((t) => t.id === taskId)!;
    const year = Number(start.year), month = Number(start.month);
    if (start.year.length !== 4 || year < MIN_YEAR || year > MAX_YEAR) return setError(`Năm bắt đầu cần trong khoảng ${MIN_YEAR}–${MAX_YEAR}.`);
    let b: Result["birth"] = null;
    if (birth.trim()) {
      const by = Number(birth);
      if (birth.length !== 4 || by < 1900 || by > today.year) return setError(`Năm sinh cần là năm bốn chữ số, từ 1900 đến ${today.year}.`);
      b = { year: by, branch: yearStemBranch(by).branch };
    }
    // Tháng đang xem thì bắt đầu từ hôm nay, tránh gợi ý ngày đã qua.
    const first = { year, month, day: 1 };
    const from = year === today.year && month === today.month ? today : first;
    // Đếm đủ số tháng kể từ ngày bắt đầu (ví dụ 15/12 đến 15/02).
    const endIdx = from.year * 12 + from.month - 1 + months;
    const days = toJdn(Math.floor(endIdx / 12), (endIdx % 12) + 1, from.day) - toJdn(from.year, from.month, from.day);
    setError("");
    setResult({ list: findGoodDays(task, from, days, b?.branch ?? null), task, from, months, birth: b });
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  return (
    <div className="space-y-12">
      <form onSubmit={submit} noValidate className="space-y-6">
        <PrefillNote prefill={pre} />
        <fieldset>
          <legend className="mb-3 font-display text-2xl">Bạn định làm việc gì?</legend>
          <div className="flex flex-wrap gap-2">
            {TASKS.map((t) => (
              <label key={t.id} className="relative cursor-pointer">
                <input type="radio" name="nt-task" value={t.id} checked={taskId === t.id} onChange={() => setTaskId(t.id)} className="peer sr-only" />
                <span className="inline-flex h-9 items-center rounded-full border border-line px-4 text-sm text-soft peer-checked:border-gold peer-checked:bg-gold/15 peer-checked:text-gold-soft peer-focus-visible:outline-2 peer-focus-visible:outline-gold-soft">{t.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid max-w-3xl gap-5 sm:grid-cols-4">
          <div>
            <label htmlFor="nt-month" className="mb-2 block text-sm font-medium text-soft">Từ tháng</label>
            <select id="nt-month" value={start.month} onChange={(e) => setStart({ ...start, month: e.target.value })} className={field}>
              {Array.from({ length: 12 }, (_, i) => <option key={i} value={i + 1}>Tháng {i + 1}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="nt-year" className="mb-2 block text-sm font-medium text-soft">Năm</label>
            <input id="nt-year" type="text" inputMode="numeric" maxLength={4} value={start.year} onChange={(e) => setStart({ ...start, year: e.target.value.replace(/\D/g, "") })} className={field} />
          </div>
          <div>
            <label htmlFor="nt-range" className="mb-2 block text-sm font-medium text-soft">Trong vòng</label>
            <select id="nt-range" value={months} onChange={(e) => setMonths(Number(e.target.value))} className={field}>
              {RANGES.map((r) => <option key={r} value={r}>{r} tháng</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="nt-birth" className="mb-2 block text-sm font-medium text-soft">Năm sinh</label>
            <input id="nt-birth" type="text" inputMode="numeric" autoComplete="off" maxLength={4} placeholder="1990" value={birth} onChange={(e) => setBirth(e.target.value.replace(/\D/g, ""))} className={field} aria-describedby="nt-birth-hint" />
            <p id="nt-birth-hint" className="mt-1 text-xs text-muted">Không bắt buộc; để bỏ ngày xung tuổi.</p>
          </div>
        </div>
        {error && <p className="border-l-2 border-danger pl-4 text-danger">{error}</p>}
        <Button type="submit">Tìm ngày</Button>
      </form>

      {result && (
        <section aria-labelledby="nt-result">
          <h2 id="nt-result" ref={headingRef} tabIndex={-1} className="text-3xl focus:outline-none">{result.list.length} ngày hợp việc {result.task.name.toLowerCase()}</h2>
          <p className="mt-2 max-w-prose text-soft">
            Từ {formatDate(result.from)}, trong {result.months} tháng. Tiêu chí: ngày hoàng đạo; {result.task.note} Không rơi vào Tam nương, Nguyệt kỵ, Dương Công kỵ
            {result.birth ? `, không xung tuổi ${BRANCHES[result.birth.branch]} (sinh năm ${result.birth.year}, ${nameOf(yearStemBranch(result.birth.year))})` : ""}.
          </p>
          {result.birth && <p className="mt-1 text-xs text-muted">Sinh tháng Giêng, tháng Hai dương lịch thì có thể còn thuộc năm âm lịch trước; khi đó hãy nhập năm trước.</p>}
          {result.list.length === 0 ? (
            <p className="mt-6 text-soft">Chưa có ngày nào đủ cả các tiêu chí. Thử mở rộng thành 2–3 tháng.</p>
          ) : (
            <>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {result.list.slice(0, FREE_DAYS).map((d) => <DayCard key={d.info.jdn} {...d} />)}
            </ul>
            {result.list.length > FREE_DAYS && (
              <Paywall module="ngay-tot" data={{ task: result.task.id, days: result.list.map((d) => d.info.jdn) }} what={`${result.list.length - FREE_DAYS} ngày còn lại`}>
                <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {result.list.slice(FREE_DAYS).map((d) => <DayCard key={d.info.jdn} {...d} />)}
                </ul>
              </Paywall>
            )}
            </>
          )}
          <p className="mt-8 max-w-prose text-sm text-muted">Danh sách theo quy ước lịch vạn sự cổ, để tham khảo khi gia đình muốn chọn ngày. Thời tiết, sức khỏe và sự sắp xếp của mọi người mới là điều quyết định một ngày “đẹp”.</p>
        </section>
      )}
    </div>
  );
}
