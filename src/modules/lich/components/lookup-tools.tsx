"use client";

import { useState, type ReactNode } from "react";
import { PrefillNote, usePrefill } from "@/modules/ho-so/components/prefill-context";
import { SegmentField, TextField } from "@/components/ui/field";
import { formatDate, pad2 } from "@/lib/utils";
import { ELEMENT_NAMES, dayStemBranch, monthStemBranch, nameOf, napAmOf, polarityOf, yearStemBranch } from "../can-chi";
import { MAX_YEAR, MIN_YEAR, leapMonthOf, lunarToSolar, solarToLunar, type SolarDate } from "../lunar";

const todayVn = () => {
  const [year, month, day] = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date()).split("-").map(Number);
  return { year, month, day };
};

function Result({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="parchment old-frame rounded-sm px-6 py-3" aria-live="polite">
      {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-6 border-[#8b6535]/30 py-2.5 not-last:border-b"><dt className="text-[#6b4d2b]">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}
    </dl>
  );
}

function Tool({ id, title, lead, form, result }: { id: string; title: string; lead: string; form: ReactNode; result: ReactNode }) {
  return (
    <section id={id} className="grid gap-x-12 gap-y-6 border-t border-line/70 py-12 md:grid-cols-2">
      <div><h2 className="text-3xl">{title}</h2><p className="mt-2 mb-6 text-soft">{lead}</p>{form}</div>
      <div className="md:pt-4">{result}</div>
    </section>
  );
}

const ErrorNote = ({ message }: { message: string }) => <p role="alert" className="border-l-2 border-danger pl-5 text-danger">{message}</p>;

export function LookupTools() {
  const [cal, setCal] = useState<"solar" | "lunar">("solar");
  const pre = usePrefill();
  const [date, setDate] = useState(() => {
    const [day = "", month = "", year = ""] = pre?.date.split("/") ?? [];
    return { day, month, year };
  });
  const [leap, setLeap] = useState(false);
  const [year, setYear] = useState(pre ? String(pre.lunarYear) : "");

  const given = date.day !== "" || date.month !== "" || date.year !== "";
  const d: SolarDate = given ? { day: Number(date.day), month: Number(date.month), year: Number(date.year) } : todayVn();
  const complete = !given || (date.day !== "" && date.month !== "" && date.year.length === 4);
  const inRange = d.year >= MIN_YEAR && d.year <= MAX_YEAR;
  const leapMonth = cal === "lunar" && given && complete && inRange ? leapMonthOf(d.year) : null;
  const isLeapMonth = leap && leapMonth === d.month;

  let outcome: { converted: [string, string][]; pillars: [string, string][] } | { error: string } | null = null;
  if (complete) {
    try {
      if (!inRange) throw new RangeError(`Năm cần nằm trong khoảng ${MIN_YEAR} đến ${MAX_YEAR}.`);
      const solar = cal === "lunar" && given ? lunarToSolar({ ...d, isLeapMonth }) : d;
      const lunar = solarToLunar(solar);
      const y = yearStemBranch(lunar.year);
      outcome = {
        converted: [["Dương lịch", formatDate(solar)], ["Âm lịch", `${lunar.day} tháng ${lunar.month}${lunar.isLeapMonth ? " nhuận" : ""} năm ${nameOf(y)}`], ["Tháng âm", `${lunar.monthLength} ngày`]],
        pillars: [["Năm", nameOf(y)], ["Tháng", nameOf(monthStemBranch(y.stem, lunar.month))], ["Ngày", nameOf(dayStemBranch(solar))]],
      };
    } catch (e) {
      outcome = { error: e instanceof RangeError ? e.message : "Không đổi được ngày này." };
    }
  }
  const converted = !outcome ? <p className="text-muted">Nhập đủ ngày, tháng và năm bốn chữ số.</p> : "error" in outcome ? <ErrorNote message={outcome.error} /> : <Result rows={outcome.converted} />;
  const pillars = outcome && "pillars" in outcome ? <Result rows={outcome.pillars} /> : null;

  const yearNumber = year ? Number(year) : todayVn().year;
  const yearOk = Number.isInteger(yearNumber) && yearNumber >= 1 && yearNumber <= 9999;
  const sb = yearOk ? yearStemBranch(yearNumber) : null;
  const num = (v: string, n: number) => v.replace(/\D/g, "").slice(0, n);

  return (
    <div>
      {pre && <div className="mb-8"><PrefillNote prefill={pre} /></div>}
      <Tool
        id="doi-lich"
        title="Đổi ngày âm dương"
        lead="Lịch âm Việt Nam, tính theo múi giờ UTC+7. Để trống sẽ hiện ngày hôm nay."
        form={
          <div className="space-y-5">
            <SegmentField legend="Ngày bạn nhập là" name="cal" options={[{ value: "solar", label: "Dương lịch" }, { value: "lunar", label: "Âm lịch" }]} current={cal} onChange={(e) => setCal(e.target.value as typeof cal)} />
            <div className="grid grid-cols-3 gap-3">
              <TextField label="Ngày" inputMode="numeric" placeholder={pad2(1)} value={date.day} onChange={(e) => setDate({ ...date, day: num(e.target.value, 2) })} />
              <TextField label="Tháng" inputMode="numeric" placeholder={pad2(1)} value={date.month} onChange={(e) => setDate({ ...date, month: num(e.target.value, 2) })} />
              <TextField label="Năm" inputMode="numeric" placeholder="2026" value={date.year} onChange={(e) => setDate({ ...date, year: num(e.target.value, 4) })} />
            </div>
            {leapMonth === d.month && <label className="flex items-center gap-3 text-soft"><input type="checkbox" className="size-5 accent-gold" checked={leap} onChange={(e) => setLeap(e.target.checked)} />Tháng {leapMonth} nhuận</label>}
          </div>
        }
        result={converted}
      />
      <Tool id="can-chi" title="Can chi của ngày đó" lead="Tính theo quy ước Tử Vi: năm đổi vào mồng một Tết. Bát Tự đổi năm vào Lập xuân, nên có thể khác." form={null} result={pillars ?? <p className="text-muted">Chưa có ngày hợp lệ.</p>} />
      <Tool
        id="nap-am"
        title="Ngũ hành nạp âm theo năm"
        lead="Dùng năm sinh âm lịch. Nếu sinh tháng 1 hoặc tháng 2 dương, hãy đổi lịch ở trên trước."
        form={<TextField label="Năm âm lịch" inputMode="numeric" placeholder="1990" value={year} onChange={(e) => setYear(num(e.target.value, 4))} className="max-w-40" />}
        result={sb ? <Result rows={[["Năm", nameOf(sb)], ["Nạp âm", napAmOf(sb).name], ["Hành bản mệnh", ELEMENT_NAMES[napAmOf(sb).element]], ["Âm dương", polarityOf(sb.stem) === "duong" ? "Dương" : "Âm"]]} /> : <ErrorNote message="Nhập năm hợp lệ." />}
      />
    </div>
  );
}
