"use client";

import { EmptyResult, ResultLoading } from "@/components/shared/result-states";
import { runs, useProfileRestore } from "@/modules/ho-so/components/profile-runs";
import { useCompat } from "./compat-context";
import { CompatView } from "./compat-view";

export function CompatResultPage() {
  const { result, setResult, ready } = useCompat();
  const restoring = useProfileRestore(ready, !!result, async ([a, b]) => {
    if (!b) return false;
    const r = await runs.compat(a, b);
    if (r.ok) setResult(r.result);
    return r.ok;
  });
  if (!ready || restoring === "loading") return <ResultLoading />;
  if (!result) return <EmptyResult title="Chưa có kết quả để xem" href="/tinh-duyen/xem" label="Xem tình duyên" failed={restoring === "failed"} />;
  return <CompatView result={result} />;
}
