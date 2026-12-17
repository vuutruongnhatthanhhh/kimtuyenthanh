"use client";

import { toDmy } from "@/components/shared/date-input";
import { EmptyResult, ResultLoading } from "@/components/shared/result-states";
import { runs, useProfileRestore } from "@/modules/ho-so/components/profile-runs";
import { SaveToProfile } from "@/modules/ho-so/components/save-to-profile";
import { useBazi } from "./bazi-context";
import { BaziView } from "./bazi-view";

const hhmm = (h?: number, m?: number) => (h === undefined ? undefined : `${String(h).padStart(2, "0")}:${String(m ?? 0).padStart(2, "0")}`);

export function BaziResultPage() {
  const { chart, setChart, ready } = useBazi();
  const restoring = useProfileRestore(ready, !!chart, async ([p]) => {
    const r = await runs.bazi(p);
    if (r.ok) setChart(r.chart);
    return r.ok;
  });
  if (!ready || restoring === "loading") return <ResultLoading />;
  if (!chart) return <EmptyResult title="Chưa có lá số để xem" href="/bat-tu/lap-la-so" label="Lập Bát Tự" failed={restoring === "failed"} />;
  const { input } = chart;
  const time = input.hourMode === "clock" ? hhmm(input.hour, input.minute) : undefined;
  return <BaziView chart={chart} actions={<SaveToProfile prefill={{ name: input.name ?? "", gender: input.gender, date: toDmy(chart.solar), lunarYear: 0, surname: "", time }} />} />;
}
