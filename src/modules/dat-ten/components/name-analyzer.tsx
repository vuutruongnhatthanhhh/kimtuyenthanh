"use client";

import { useRef, useState } from "react";
import { useSessionResult } from "@/lib/session-result";
import { PrefillNote, usePrefill } from "@/modules/ho-so/components/prefill-context";
import { DateInput, parseDmy } from "@/components/shared/date-input";
import { Button } from "@/components/ui/button";
import { MAX_YEAR, MIN_YEAR } from "@/modules/lich/lunar";
import { analyzeName, splitName, type NameAnalysis } from "../engine/name";
import { NameAnalysisView } from "./name-analysis";

const field = "h-10 w-full rounded-sm border border-line bg-deep/50 px-3 text-ink focus:border-gold focus:outline-none";

export function NameAnalyzer() {
  const pre = usePrefill();
  const [name, setName] = useState(pre?.name ?? "");
  const [date, setDate] = useState(pre?.date ?? "");
  const [error, setError] = useState("");
  const [saved, setSaved] = useSessionResult<{ a: NameAnalysis; birth: string }>("dat-ten-phan-tich");
  const result = saved?.a ?? null;
  const headingRef = useRef<HTMLHeadingElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Hãy nhập họ và tên.");
    const words = splitName(name);
    if (!words) return setError("Họ tên cần từ 2 đến 6 chữ, chỉ gồm chữ cái tiếng Việt, ví dụ Nguyễn Minh Anh.");
    let birth = null;
    if (date.trim()) {
      birth = parseDmy(date);
      if (!birth) return setError("Ngày sinh chưa đúng. Nhập theo dạng ngày/tháng/năm, ví dụ 20/05/2024.");
      if (birth.year < MIN_YEAR || birth.year > MAX_YEAR - 1) return setError(`Năm sinh cần trong khoảng ${MIN_YEAR}–${MAX_YEAR - 1}.`);
    }
    setError("");
    setSaved({ a: analyzeName(words, birth), birth: birth ? `${birth.day}/${birth.month}/${birth.year}` : "" });
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  return (
    <div className="space-y-12">
      <form onSubmit={submit} noValidate className="max-w-2xl space-y-7">
        <PrefillNote prefill={pre} />
        <div className="grid gap-5 sm:grid-cols-[1fr_12rem]">
          <div>
            <label htmlFor="ten-full" className="mb-2 block text-sm font-medium text-soft">Họ và tên</label>
            <input id="ten-full" type="text" autoComplete="off" spellCheck={false} placeholder="Nguyễn Minh Anh" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} className={field} />
          </div>
          <div>
            <label htmlFor="ten-date" className="mb-2 block text-sm font-medium text-soft">Ngày sinh (không bắt buộc)</label>
            <DateInput id="ten-date" value={date} onChange={setDate} className={field} aria-describedby="ten-date-hint" />
          </div>
        </div>
        <p id="ten-date-hint" className="-mt-4 text-xs text-muted">Ngày sinh dương lịch dd/mm/yyyy, để so hành của tên với mệnh.</p>
        {error && <p role="alert" className="text-hoa">{error}</p>}
        <div className="space-y-2">
          <Button type="submit" size="lg">Phân tích tên</Button>
          <p className="text-sm text-muted">Mọi thứ được tính ngay trên máy bạn. Họ tên và ngày sinh không được gửi đi; kết quả chỉ giữ trong thẻ trình duyệt này đến khi bạn đóng thẻ.</p>
        </div>
      </form>

      {result && (
        <section aria-labelledby="ten-kq" className="space-y-10 border-t border-gold/40 pt-10">
          <h2 id="ten-kq" ref={headingRef} tabIndex={-1} className="text-4xl focus:outline-none">Phân tích tên</h2>
          <NameAnalysisView a={result} birth={saved?.birth} />
        </section>
      )}
    </div>
  );
}
