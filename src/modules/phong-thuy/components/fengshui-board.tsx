"use client";

import { useRef, useState } from "react";
import { useSessionResult } from "@/lib/session-result";
import { PrefillNote, usePrefill } from "@/modules/ho-so/components/prefill-context";
import { DateInput, parseDmy } from "@/components/shared/date-input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES } from "@/modules/lich/can-chi";
import { MAX_YEAR, MIN_YEAR } from "@/modules/lich/lunar";
import { DIRECTIONS, computeFengShui, type DirectionId, type FengShuiResult } from "../engine/bat-trach";
import { FengShuiView } from "./fengshui-view";

const field = "h-10 w-full rounded-sm border border-line bg-deep/50 px-3 text-ink focus:border-gold focus:outline-none";

export function FengShuiBoard() {
  const pre = usePrefill();
  const [gender, setGender] = useState<"nam" | "nu">(pre?.gender ?? "nam");
  const [date, setDate] = useState(pre?.date ?? "");
  const [facing, setFacing] = useState<DirectionId | "">("");
  const [useDegree, setUseDegree] = useState(false);
  const [degree, setDegree] = useState("");
  const [fromYear, setFromYear] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useSessionResult<FengShuiResult>("phong-thuy");
  const headingRef = useRef<HTMLHeadingElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date.trim()) return setError("Hãy nhập ngày sinh.");
    const birth = parseDmy(date);
    if (!birth) return setError("Ngày sinh chưa đúng. Nhập theo dạng ngày/tháng/năm, ví dụ 20/05/1990.");
    const { year: y, month: m, day: d } = birth;
    if (y < MIN_YEAR || y > MAX_YEAR - 1) return setError(`Năm sinh cần trong khoảng ${MIN_YEAR}–${MAX_YEAR - 1}.`);
    let deg: number | undefined;
    if (useDegree && degree.trim() !== "") {
      deg = Number(degree.replace(",", "."));
      if (!Number.isFinite(deg) || deg < 0 || deg >= 360) return setError("Số độ la bàn cần từ 0 đến dưới 360.");
    }
    const thisYear = new Date().getFullYear();
    const from = fromYear ? Number(fromYear) : thisYear;
    if (!Number.isInteger(from) || from < y || from > MAX_YEAR - 10) return setError("Năm dự định làm nhà chưa hợp lệ.");
    setError("");
    setResult(computeFengShui({ gender, date: { year: y, month: m, day: d }, facing: useDegree ? undefined : facing || undefined, degree: deg, fromYear: from }));
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  return (
    <div className="space-y-12">
      <form onSubmit={submit} noValidate className="max-w-2xl space-y-7">
        <PrefillNote prefill={pre} />
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-soft">Giới tính của gia chủ</legend>
          <div className="flex max-w-xs rounded-sm border border-line bg-deep/50 p-1">
            {(["nam", "nu"] as const).map((g) => (
              <label key={g} className="relative flex-1 cursor-pointer">
                <input type="radio" name="gender" value={g} checked={gender === g} onChange={() => setGender(g)} className="peer sr-only" />
                <span className="flex h-9 items-center justify-center rounded-sm text-sm text-soft peer-checked:bg-gold peer-checked:font-medium peer-checked:text-deep peer-focus-visible:outline-2 peer-focus-visible:outline-gold-soft">{g === "nam" ? "Nam" : "Nữ"}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="pt-date" className="mb-1 block text-sm font-medium text-soft">Ngày sinh (dương lịch)</label>
            <DateInput id="pt-date" value={date} onChange={setDate} className={field} aria-describedby="pt-date-hint" />
            <p id="pt-date-hint" className="mt-1 text-xs text-muted">Ngày/tháng/năm, ví dụ 20/05/1990. Dùng để đổi ra năm âm lịch: sinh trước Tết thì tính theo năm trước.</p>
          </div>
          <div>
            <label htmlFor="pt-year" className="mb-1 block text-sm font-medium text-soft">Năm dự định làm nhà (không bắt buộc)</label>
            <input id="pt-year" type="number" inputMode="numeric" min={MIN_YEAR} max={MAX_YEAR} placeholder="Mặc định: năm nay" value={fromYear} onChange={(e) => setFromYear(e.target.value)} className={field} />
            <p className="mt-1 text-xs text-muted">Xét 10 năm kể từ năm này.</p>
          </div>
        </div>

        <fieldset className="space-y-3">
          <legend className="mb-2 text-sm font-medium text-soft">Hướng nhà (không bắt buộc)</legend>
          {!useDegree ? (
            <div>
              <label htmlFor="pt-facing" className="sr-only">Hướng nhà</label>
              <select id="pt-facing" value={facing} onChange={(e) => setFacing(e.target.value as DirectionId | "")} className={cn(field, "max-w-xs")}>
                <option value="">Chưa có nhà hoặc chưa biết</option>
                {DIRECTIONS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
          ) : (
            <div className="max-w-xs">
              <label htmlFor="pt-degree" className="mb-1 block text-sm text-soft">Số độ la bàn</label>
              <input id="pt-degree" type="text" inputMode="decimal" placeholder="Ví dụ: 172,5" value={degree} onChange={(e) => setDegree(e.target.value)} className={field} />
            </div>
          )}
          <label className="flex items-center gap-3 text-sm text-soft">
            <input type="checkbox" checked={useDegree} onChange={(e) => setUseDegree(e.target.checked)} className="size-4 accent-[var(--color-gold)]" />
            Tôi đã đo bằng la bàn, nhập số độ
          </label>
          <p className="text-xs text-muted">Hướng nhà là hướng bạn nhìn ra khi đứng trong nhà, quay mặt ra cửa chính.</p>
        </fieldset>

        {error && <p role="alert" className="text-hoa">{error}</p>}
        <div className="space-y-2">
          <Button type="submit" size="lg">Xem hướng hợp tuổi</Button>
          <p className="text-sm text-muted">Mọi thứ được tính ngay trên máy bạn. Ngày sinh không được gửi đi; kết quả chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất.</p>
        </div>
      </form>

      {result && (
        <div className="border-t border-line/70 pt-10">
          <h2 ref={headingRef} tabIndex={-1} className="text-4xl focus:outline-none">Kết quả cho {result.person.gender === "nam" ? "nam" : "nữ"} tuổi {result.canChi}</h2>
          <p className="mt-2 text-soft">Năm âm lịch {result.lunarYear}, mệnh {result.napAm.name} ({ELEMENT_NAMES[result.napAm.element]}).</p>
          <FengShuiView r={result} />
        </div>
      )}
    </div>
  );
}
