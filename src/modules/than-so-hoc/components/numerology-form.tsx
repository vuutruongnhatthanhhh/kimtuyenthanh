"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/field";
import { computeNumerology } from "../engine/compute";
import { numerologyInputSchema, type NumerologyForm as FormValues } from "../schemas/input";
import { useNumerology } from "./numerology-context";

const toNumber = (v: unknown) => (v === "" || v === null || v === undefined ? undefined : Number(v));

export function NumerologyForm() {
  const router = useRouter();
  const { setChart } = useNumerology();
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(numerologyInputSchema) });

  const submit = handleSubmit((values) => {
    // Tính ngay trên trình duyệt: họ tên và ngày sinh không rời khỏi máy của bạn.
    setChart(computeNumerology(values));
    router.push("/than-so-hoc/ket-qua");
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-9">
      <fieldset className="space-y-5">
        <legend className="mb-4 font-display text-2xl">Họ và tên</legend>
        <TextField
          label="Họ tên đầy đủ (không bắt buộc)"
          hint="Ghi đúng như trong giấy khai sinh, có dấu hay không đều được. Có họ tên mới tính được Sứ mệnh, Linh hồn, Nhân cách."
          autoComplete="off"
          maxLength={80}
          placeholder="Ví dụ: Nguyễn Thị An"
          error={errors.fullName?.message}
          {...register("fullName", { setValueAs: (v) => v || undefined })}
        />
      </fieldset>
      <fieldset className="space-y-5">
        <legend className="mb-4 font-display text-2xl">Ngày sinh dương lịch</legend>
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          <TextField label="Ngày" type="number" inputMode="numeric" min={1} max={31} placeholder="20" error={errors.day?.message} {...register("day", { setValueAs: toNumber })} />
          <TextField label="Tháng" type="number" inputMode="numeric" min={1} max={12} placeholder="5" error={errors.month?.message} {...register("month", { setValueAs: toNumber })} />
          <TextField label="Năm" type="number" inputMode="numeric" min={1900} max={2100} placeholder="1990" error={errors.year?.message} {...register("year", { setValueAs: toNumber })} />
        </div>
        <p className="text-sm text-muted">Nếu chỉ nhớ ngày âm lịch, hãy đổi sang dương lịch ở trang <Link href="/tra-cuu#doi-lich" className="underline underline-offset-2 hover:text-ink">Tra cứu nhanh</Link>.</p>
      </fieldset>
      <div>
        <Button type="submit" size="lg" className="w-full sm:w-auto">Xem các con số</Button>
        <p className="mt-4 max-w-prose text-sm text-muted">Phép tính chạy ngay trên trình duyệt của bạn. Họ tên và ngày sinh không được gửi lên máy chủ và không đưa vào đường dẫn; kết quả chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất.</p>
      </div>
    </form>
  );
}
