"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ELEMENT_NAMES, nameOf } from "@/modules/lich/can-chi";
import { formatDate } from "@/lib/utils";
import type { DateOnlyReading } from "../services/reading";
import { useReading } from "./reading-context";
import { ReadingView } from "./reading-view";
import { EmptyResult, ResultLoading } from "@/components/shared/result-states";
import { toDmy } from "@/components/shared/date-input";
import type { Prefill } from "@/modules/ho-so/components/prefill-context";
import { runs, useProfileRestore } from "@/modules/ho-so/components/profile-runs";
import { SaveToProfile } from "@/modules/ho-so/components/save-to-profile";

function DateOnly({ reading }: { reading: DateOnlyReading }) {
  const { info } = reading;
  const rows = [
    ["Dương lịch", formatDate(info.solar)],
    ["Âm lịch", `Ngày ${info.lunar.day} tháng ${info.lunar.month}${info.lunar.isLeapMonth ? " nhuận" : ""} năm ${nameOf(info.pillars.year)}`],
    ["Can chi năm", nameOf(info.pillars.year)], ["Can chi tháng", nameOf(info.pillars.month)], ["Can chi ngày", nameOf(info.pillars.day)],
    ["Nạp âm", `${info.napAm.name}, hành ${ELEMENT_NAMES[info.napAm.element]}`], ["Âm dương", info.polarity === "duong" ? "Dương" : "Âm"],
  ];
  return (
    <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl">Những gì biết được từ ngày sinh</h1>
      <ul className="mt-4 space-y-2 text-soft">{info.warnings.map((w) => <li key={w}>{w}</li>)}</ul>
      <dl className="parchment old-frame mt-8 divide-y divide-[#8b6535]/30 rounded-sm px-7 py-4">
        {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-6 py-3"><dt className="text-[#6b4d2b]">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}
      </dl>
      <p className="mt-6 text-sm text-muted">Nếu sinh từ 23:00 trở đi, can chi ngày có thể được tính sang ngày hôm sau.</p>
      <Button asChild className="mt-6"><Link href="/tu-vi/lap-la-so">Nhập thêm giờ sinh</Link></Button>
    </div>
  );
}

export function ResultPage() {
  const { reading, setReading, ready } = useReading();
  const restoring = useProfileRestore(ready, !!reading, async ([p]) => {
    const r = await runs.tuVi(p.id);
    if (r.ok) setReading(r.reading);
    return r.ok;
  });
  if (!ready || restoring === "loading") return <ResultLoading />;
  if (!reading) return <EmptyResult title="Chưa có lá số để xem" href="/tu-vi/lap-la-so" label="Lập lá số" failed={restoring === "failed"} />;
  if (reading.kind === "date-only") return <DateOnly reading={reading} />;
  const { input, solar } = reading.chart;
  const prefill: Prefill = {
    name: input.name ?? "", gender: input.gender, date: toDmy(solar), lunarYear: 0, surname: "",
    time: input.hourMode === "clock" && input.hour !== undefined ? `${String(input.hour).padStart(2, "0")}:${String(input.minute ?? 0).padStart(2, "0")}` : undefined,
  };
  return <ReadingView reading={reading} actions={<SaveToProfile prefill={prefill} />} />;
}
