"use client";

import { EmptyResult, ResultLoading } from "@/components/shared/result-states";
import { runs, useProfileRestore } from "@/modules/ho-so/components/profile-runs";
import { useAstro } from "./astro-context";
import { AstroView } from "./astro-view";

/** Chiêm tinh không hỏi giới tính nên không mời lưu vào Hồ sơ từ đây; mở từ Hồ sơ thì vẫn lập lại được. */
export function AstroResultPage() {
  const { chart, setChart, ready } = useAstro();
  const restoring = useProfileRestore(ready, !!chart, async ([p]) => {
    setChart(runs.astro(p));
    return true;
  });
  if (!ready || restoring === "loading") return <ResultLoading />;
  if (!chart) return <EmptyResult title="Chưa có bản đồ sao để xem" href="/chiem-tinh/lap-ban-do" label="Lập bản đồ sao" failed={restoring === "failed"} />;
  return <AstroView chart={chart} />;
}
