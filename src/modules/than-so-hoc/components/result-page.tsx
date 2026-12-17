"use client";

import { EmptyResult, ResultLoading } from "@/components/shared/result-states";
import { runs, useProfileRestore } from "@/modules/ho-so/components/profile-runs";
import { useNumerology } from "./numerology-context";
import { NumerologyView } from "./numerology-view";

/** Thần số học không cần giới tính nên không mời lưu vào Hồ sơ từ đây; mở từ Hồ sơ thì vẫn lập lại được. */
export function NumerologyResultPage() {
  const { chart, setChart, ready } = useNumerology();
  const restoring = useProfileRestore(ready, !!chart, async ([p]) => {
    setChart(runs.numerology(p));
    return true;
  });
  if (!ready || restoring === "loading") return <ResultLoading />;
  if (!chart) return <EmptyResult title="Chưa có kết quả để xem" href="/than-so-hoc/tinh" label="Tính thần số học" failed={restoring === "failed"} />;
  return <NumerologyView chart={chart} />;
}
