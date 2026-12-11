"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "./button";

/** Nút xóa hai bước để tránh bấm nhầm. */
export function ConfirmDelete({ id, label, action }: { id: string; label: string; action: (form: FormData) => Promise<void> }) {
  const [asking, setAsking] = useState(false);
  if (!asking) return <Button variant="ghost" size="icon" aria-label={label} onClick={() => setAsking(true)}><Trash2 className="size-4" aria-hidden="true" /></Button>;
  return (
    <form action={action} className="flex items-center gap-1">
      <input type="hidden" name="id" value={id} />
      <Button variant="danger" size="sm">Xóa hẳn</Button>
      <Button variant="ghost" size="sm" type="button" onClick={() => setAsking(false)}>Giữ lại</Button>
    </form>
  );
}
