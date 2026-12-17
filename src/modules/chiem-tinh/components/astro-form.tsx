"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { SelectField, TextField } from "@/components/ui/field";
import { computeNatal } from "../engine/chart";
import { VN_PLACES, WORLD_PLACES } from "../engine/places";
import { astroInputSchema, type AstroForm as FormValues } from "../schemas/input";
import { useAstro } from "./astro-context";

const toNumber = (v: unknown) => (v === "" || v === null || v === undefined ? undefined : Number(v));

export function AstroForm() {
  const router = useRouter();
  const { setChart } = useAstro();
  const [error, setError] = useState<string>();
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(astroInputSchema), defaultValues: { placeId: "ha-noi" } });

  const submit = handleSubmit((values) => {
    setError(undefined);
    try {
      // Tính ngay trên trình duyệt: ngày giờ và nơi sinh không rời khỏi máy của bạn.
      setChart(computeNatal(values));
      router.push("/chiem-tinh/ket-qua");
    } catch {
      setError("Chưa lập được bản đồ từ dữ liệu này. Hãy kiểm tra lại ngày giờ sinh.");
    }
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-9">
      <fieldset className="space-y-5">
        <legend className="mb-4 font-display text-2xl">Người được lập bản đồ</legend>
        <TextField label="Tên gọi (không bắt buộc)" autoComplete="off" maxLength={60} className="sm:max-w-sm" error={errors.name?.message} {...register("name", { setValueAs: (v) => v || undefined })} />
      </fieldset>
      <fieldset className="space-y-5">
        <legend className="mb-4 font-display text-2xl">Ngày giờ sinh dương lịch</legend>
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          <TextField label="Ngày" type="number" inputMode="numeric" min={1} max={31} placeholder="20" error={errors.day?.message} {...register("day", { setValueAs: toNumber })} />
          <TextField label="Tháng" type="number" inputMode="numeric" min={1} max={12} placeholder="5" error={errors.month?.message} {...register("month", { setValueAs: toNumber })} />
          <TextField label="Năm" type="number" inputMode="numeric" min={1900} max={2100} placeholder="1990" error={errors.year?.message} {...register("year", { setValueAs: toNumber })} />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:max-w-sm sm:gap-5">
          <TextField label="Giờ (0–23)" type="number" inputMode="numeric" min={0} max={23} placeholder="9" error={errors.hour?.message} {...register("hour", { setValueAs: toNumber })} />
          <TextField label="Phút" type="number" inputMode="numeric" min={0} max={59} placeholder="30" error={errors.minute?.message} {...register("minute", { setValueAs: toNumber })} />
        </div>
        <p className="text-sm text-muted">Bỏ trống giờ nếu không biết. Khi đó vẫn xem được Mặt Trời và các hành tinh, nhưng không có cung mọc và các nhà. Nếu chỉ nhớ ngày âm, đổi ở trang <Link href="/tra-cuu#doi-lich" className="underline underline-offset-2 hover:text-ink">Tra cứu nhanh</Link>.</p>
      </fieldset>
      <fieldset className="space-y-5">
        <legend className="mb-4 font-display text-2xl">Nơi sinh</legend>
        <SelectField label="Thành phố gần nơi sinh nhất" hint="Nơi sinh dùng để tính cung mọc và múi giờ. Chọn thành phố gần nhất là đủ." className="sm:max-w-sm" error={errors.placeId?.message} {...register("placeId", { setValueAs: (v) => v || undefined })}>
          <optgroup label="Việt Nam">{VN_PLACES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</optgroup>
          <optgroup label="Nước ngoài">{WORLD_PLACES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</optgroup>
          <option value="">Không rõ nơi sinh</option>
        </SelectField>
      </fieldset>
      <div>
        {error && <p role="alert" className="mb-4 text-hoa">{error}</p>}
        <Button type="submit" size="lg" className="w-full sm:w-auto">Lập bản đồ sao</Button>
        <p className="mt-4 max-w-prose text-sm text-muted">Phép tính chạy ngay trên trình duyệt của bạn. Ngày giờ và nơi sinh không được gửi lên máy chủ và không đưa vào đường dẫn; kết quả chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất.</p>
      </div>
    </form>
  );
}
