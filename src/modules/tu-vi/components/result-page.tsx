"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ELEMENT_NAMES, nameOf } from "@/modules/lich/can-chi";
import { formatDate } from "@/lib/utils";
import type { DateOnlyReading } from "../services/reading";
import { useReading } from "./reading-context";
import { ReadingView } from "./reading-view";
import { SaveReading } from "./save-reading";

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
  const { reading } = useReading();
  if (!reading) {
    return (
      <div className="mx-auto max-w-2xl px-4 pt-20 text-center sm:px-6">
        <h1 className="text-4xl">Chưa có lá số để xem</h1>
        <p className="mt-4 text-soft">Để giữ riêng tư, lá số chỉ tồn tại khi trang còn mở và mất khi tải lại. Nhập ngày giờ sinh để lập lại.</p>
        <Button asChild size="lg" className="mt-8"><Link href="/tu-vi/lap-la-so">Lập lá số</Link></Button>
      </div>
    );
  }
  if (reading.kind === "date-only") return <DateOnly reading={reading} />;
  return <ReadingView reading={reading} actions={<SaveReading reading={reading} />} />;
}
