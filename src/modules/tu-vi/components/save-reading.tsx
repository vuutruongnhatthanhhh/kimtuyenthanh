"use client";

import Link from "next/link";
import { Dialog } from "radix-ui";
import { useState, useTransition } from "react";
import { useUser } from "@/components/layout/use-user";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Reading } from "../services/reading";
import { saveReading } from "../services/actions";

export function SaveReading({ reading }: { reading: Reading }) {
  const user = useUser();
  const [label, setLabel] = useState(reading.chart.input.name ?? "");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string>();
  const [savedId, setSavedId] = useState<string>();
  const [pending, start] = useTransition();

  if (savedId) return <Button asChild><Link href={`/bao-cao-cua-toi/${savedId}`}>Đã lưu, xem báo cáo</Link></Button>;
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(undefined);
    start(async () => {
      const r = await saveReading(reading.chart.input, label, consent).catch(() => ({ ok: false as const, error: "Không kết nối được máy chủ. Vui lòng thử lại." }));
      if (r.ok) setSavedId(r.chartId);
      else setError(r.error);
    });
  };
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild><Button>Lưu lá số</Button></Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-deep/80" />
        <Dialog.Content aria-describedby={undefined} className="fixed top-1/2 left-1/2 z-50 w-[min(28rem,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-sm border border-line bg-umber p-7 shadow-lift">
          <Dialog.Title className="font-display text-2xl">Lưu lá số</Dialog.Title>
          {!isSupabaseConfigured() ? (
            <p className="mt-3 text-soft">Chức năng lưu trữ chưa được cấu hình trên website này. Bạn có thể in lá số để giữ lại.</p>
          ) : !user ? (
            <>
              <p className="mt-3 text-soft">Cần đăng nhập để lưu. Lá số đang xem chỉ nằm trong trang này, sau khi đăng nhập bạn sẽ nhập lại ngày sinh.</p>
              <Button asChild className="mt-5"><Link href="/dang-nhap?tiep=/tu-vi/lap-la-so">Đăng nhập</Link></Button>
            </>
          ) : (
            <form onSubmit={submit} className="mt-5 space-y-5">
              <TextField label="Tên hồ sơ" value={label} maxLength={60} placeholder="Ví dụ: Bản thân, Mẹ" onChange={(e) => setLabel(e.target.value)} error={error} />
              <label className="flex gap-3 text-sm text-soft">
                <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-gold" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
                <span>Tôi đồng ý để Kim Tuyền Thanh lưu ngày giờ sinh và lá số này. Nếu là thông tin của người khác, tôi đã được họ cho phép. Tôi có thể xóa bất cứ lúc nào. <Link href="/chinh-sach-bao-mat" className="underline underline-offset-2">Chính sách bảo mật</Link></span>
              </label>
              <Button type="submit" disabled={pending || !consent}>{pending ? "Đang lưu…" : "Lưu lá số"}</Button>
            </form>
          )}
          <Dialog.Close className="mt-5 block text-sm text-muted hover:text-ink">Đóng</Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
