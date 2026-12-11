"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { readingFromProfile } from "../services/actions";
import { useReading } from "./reading-context";

export function OpenProfile({ id }: { id: string }) {
  const router = useRouter();
  const { setReading } = useReading();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string>();
  const open = () =>
    start(async () => {
      const r = await readingFromProfile(id).catch(() => ({ ok: false as const, error: "Không kết nối được máy chủ." }));
      if (!r.ok) return setError(r.error);
      setReading(r.reading);
      router.push("/tu-vi/ket-qua");
    });
  return <>{error && <span role="alert" className="text-sm text-danger">{error}</span>}<Button variant="outline" size="sm" onClick={open} disabled={pending}>{pending ? "Đang lập…" : "Lập lá số"}</Button></>;
}
