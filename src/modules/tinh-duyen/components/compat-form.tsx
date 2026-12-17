"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { SegmentField, SelectField, TextField } from "@/components/ui/field";
import { pairInputSchema, type PairInput } from "../schemas/input";
import { createCompatibility } from "../services/actions";
import { useCompat } from "./compat-context";

const HOURS = [
  [0, "Tý (23:00–00:59)"], [2, "Sửu (01:00–02:59)"], [4, "Dần (03:00–04:59)"], [6, "Mão (05:00–06:59)"], [8, "Thìn (07:00–08:59)"], [10, "Tỵ (09:00–10:59)"],
  [12, "Ngọ (11:00–12:59)"], [14, "Mùi (13:00–14:59)"], [16, "Thân (15:00–16:59)"], [18, "Dậu (17:00–18:59)"], [20, "Tuất (19:00–20:59)"], [22, "Hợi (21:00–22:59)"],
] as const;
const toNumber = (v: unknown) => (v === "" || v === null || v === undefined ? undefined : Number(v));

export function CompatForm() {
  const router = useRouter();
  const { setResult } = useCompat();
  const [pending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string>();
  const { register, handleSubmit, formState: { errors } } = useForm<PairInput>({ resolver: zodResolver(pairInputSchema) });

  const submit = handleSubmit((values) => {
    setServerError(undefined);
    startTransition(async () => {
      try {
        const res = await createCompatibility(values);
        if (!res.ok) return setServerError(res.error);
        setResult(res.result);
        router.push("/tinh-duyen/ket-qua");
      } catch {
        setServerError("Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.");
      }
    });
  });

  const person = (key: "a" | "b", legend: string, e: FieldErrors<PairInput["a"]> | undefined) => (
    <fieldset className="space-y-5 rounded-sm border border-line/70 bg-umber/40 p-5 sm:p-6">
      <legend className="px-1 font-display text-2xl">{legend}</legend>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Tên gọi (không bắt buộc)" autoComplete="off" maxLength={40} error={e?.name?.message} {...register(`${key}.name`, { setValueAs: (v) => v || undefined })} />
        <SegmentField legend="Giới tính" options={[{ value: "nam", label: "Nam" }, { value: "nu", label: "Nữ" }]} error={e?.gender?.message} {...register(`${key}.gender`)} />
      </div>
      <div className="grid grid-cols-3 gap-3 sm:gap-5">
        <TextField label="Ngày" type="number" inputMode="numeric" min={1} max={31} error={e?.day?.message} {...register(`${key}.day`, { setValueAs: toNumber })} />
        <TextField label="Tháng" type="number" inputMode="numeric" min={1} max={12} error={e?.month?.message} {...register(`${key}.month`, { setValueAs: toNumber })} />
        <TextField label="Năm" type="number" inputMode="numeric" min={1900} max={2100} error={e?.year?.message} {...register(`${key}.year`, { setValueAs: toNumber })} />
      </div>
      <SelectField label="Giờ sinh (không bắt buộc)" hint="Có giờ sinh thì phần Bát Tự đầy đủ hơn." className="sm:max-w-sm" {...register(`${key}.hour`, { setValueAs: toNumber })}>
        <option value="">Không biết giờ sinh</option>
        {HOURS.map(([h, l]) => <option key={h} value={h}>{l}</option>)}
      </SelectField>
    </fieldset>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-8">
      <p className="text-sm text-muted">Ngày sinh theo dương lịch. Nếu chỉ nhớ ngày âm, hãy đổi ở trang <Link href="/tra-cuu#doi-lich" className="underline underline-offset-2 hover:text-ink">Tra cứu nhanh</Link>.</p>
      {person("a", "Người thứ nhất", errors.a)}
      {person("b", "Người thứ hai", errors.b)}
      <div>
        {serverError && <p role="alert" className="mb-4 text-hoa">{serverError}</p>}
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={pending}>{pending ? "Đang so…" : "Xem tình duyên"}</Button>
        <p className="mt-4 max-w-prose text-sm text-muted">Kim Tuyền Thanh không lưu ngày sinh trên máy chủ, không ghi log và không đưa vào đường dẫn. Kết quả chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất.</p>
      </div>
    </form>
  );
}
