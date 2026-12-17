"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState, useTransition, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { SegmentField, SelectField, TextField } from "@/components/ui/field";
import { leapMonthOf } from "@/modules/lich/lunar";
import { birthInputSchema, type BirthInputForm } from "@/modules/tu-vi/schemas/birth-input";

/** Giá trị là giờ đồng hồ đại diện. Giờ Tý tách đôi vì nằm ở hai ngày khác nhau. */
const BRANCH_HOURS = [
  [0, "Tý, 00:00–00:59 (rạng sáng)"], [1, "Sửu, 01:00–02:59"], [3, "Dần, 03:00–04:59"], [5, "Mão, 05:00–06:59"], [7, "Thìn, 07:00–08:59"],
  [9, "Tỵ, 09:00–10:59"], [11, "Ngọ, 11:00–12:59"], [13, "Mùi, 13:00–14:59"], [15, "Thân, 15:00–16:59"], [17, "Dậu, 17:00–18:59"],
  [19, "Tuất, 19:00–20:59"], [21, "Hợi, 21:00–22:59"], [23, "Tý, 23:00–23:59 (cuối ngày)"],
] as const;

const TIMEZONES = [
  ["Asia/Ho_Chi_Minh", "Việt Nam"], ["Asia/Bangkok", "Thái Lan, Lào, Campuchia"], ["Asia/Shanghai", "Trung Quốc"], ["Asia/Taipei", "Đài Loan"],
  ["Asia/Singapore", "Singapore, Malaysia"], ["Asia/Seoul", "Hàn Quốc"], ["Asia/Tokyo", "Nhật Bản"], ["Australia/Sydney", "Úc (Sydney)"],
  ["Australia/Perth", "Úc (Perth)"], ["Asia/Dubai", "Dubai"], ["Europe/Moscow", "Nga (Moskva)"], ["Europe/Berlin", "Đức, Séc, Ba Lan"],
  ["Europe/Paris", "Pháp"], ["Europe/London", "Anh"], ["America/New_York", "Mỹ (miền Đông)"], ["America/Chicago", "Mỹ (miền Trung)"],
  ["America/Denver", "Mỹ (miền núi)"], ["America/Los_Angeles", "Mỹ, Canada (miền Tây)"], ["America/Toronto", "Canada (Toronto)"],
] as const;

const toNumber = (v: unknown) => (v === "" || v === null || v === undefined ? undefined : Number(v));

export type SubmitResult = { ok: true } | { ok: false; error: string; field?: string };

interface Props {
  /** Gửi dữ liệu đã kiểm tra; tự điều hướng khi thành công. */
  onValid: (input: BirthInputForm) => Promise<SubmitResult>;
  submitLabel: string;
  pendingLabel: string;
  personLegend: string;
  unknownHourNote: ReactNode;
  /** Quy ước tháng nhuận chỉ có ý nghĩa với Tử Vi. */
  showLeapRule?: boolean;
  ziNextDayLabel?: string;
  ziSameDayLabel?: string;
}

/** Form ngày giờ sinh dùng chung cho các module lập lá số. */
export function BirthForm({ onValid, submitLabel, pendingLabel, personLegend, unknownHourNote, showLeapRule = true, ziNextDayLabel = "Tính sang ngày hôm sau", ziSameDayLabel = "Giữ ngày cũ" }: Props) {
  const [pending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string>();
  const { register, handleSubmit, control, setValue, setError, formState: { errors } } = useForm<BirthInputForm>({
    resolver: zodResolver(birthInputSchema),
    defaultValues: { calendar: "solar", isLeapMonth: false, hourMode: "clock", timezone: "Asia/Ho_Chi_Minh", timeReference: "local", ziRule: "next-day", leapRule: "same-month" },
  });
  const [calendar, hourMode, year, month, isLeapMonth, timezone] = useWatch({ control, name: ["calendar", "hourMode", "year", "month", "isLeapMonth", "timezone"] });
  const leapMonth = calendar === "lunar" && Number.isInteger(year) && year >= 1900 && year <= 2100 ? leapMonthOf(year) : null;
  const canBeLeap = leapMonth !== null && leapMonth === month;

  const submit = handleSubmit((values) => {
    setServerError(undefined);
    startTransition(async () => {
      const input: BirthInputForm = {
        ...values,
        isLeapMonth: canBeLeap && values.isLeapMonth,
        minute: values.hourMode === "branch" ? 30 : values.minute,
        ...(values.hourMode === "unknown" ? { hour: undefined, minute: undefined } : {}),
      };
      try {
        const result = await onValid(input);
        if (result.ok) return;
        if (result.field) setError(result.field as keyof BirthInputForm, { message: result.error });
        else setServerError(result.error);
      } catch {
        setServerError("Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.");
      }
    });
  });

  return (
    <form onSubmit={submit} noValidate className="space-y-9">
      <fieldset className="space-y-5">
        <legend className="mb-4 font-display text-2xl">{personLegend}</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Tên gọi (không bắt buộc)" autoComplete="off" maxLength={60} placeholder="Ví dụ: An" error={errors.name?.message} {...register("name", { setValueAs: (v) => v || undefined })} />
          <SegmentField legend="Giới tính theo lệ lập lá số" options={[{ value: "nam", label: "Nam" }, { value: "nu", label: "Nữ" }]} error={errors.gender?.message} {...register("gender")} />
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-4 font-display text-2xl">Ngày sinh</legend>
        <SegmentField legend="Loại lịch" className="sm:max-w-sm" options={[{ value: "solar", label: "Dương lịch" }, { value: "lunar", label: "Âm lịch" }]} {...register("calendar")} />
        <div className="grid grid-cols-3 gap-3 sm:gap-5">
          <TextField label="Ngày" type="number" inputMode="numeric" min={1} max={31} placeholder="20" error={errors.day?.message} {...register("day", { setValueAs: toNumber })} />
          <TextField label="Tháng" type="number" inputMode="numeric" min={1} max={12} placeholder="5" error={errors.month?.message} {...register("month", { setValueAs: toNumber })} />
          <TextField label="Năm" type="number" inputMode="numeric" min={1900} max={2100} placeholder="1990" error={errors.year?.message} {...register("year", { setValueAs: toNumber })} />
        </div>
        {canBeLeap && (
          <label className="flex items-center gap-3 text-soft">
            <input type="checkbox" className="size-5 accent-gold" {...register("isLeapMonth")} />
            Sinh trong tháng {leapMonth} nhuận của năm {year}
          </label>
        )}
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-4 font-display text-2xl">Giờ sinh</legend>
        <SegmentField
          legend="Cách nhập"
          options={[{ value: "clock", label: "Giờ đồng hồ" }, { value: "branch", label: "Giờ địa chi" }, { value: "unknown", label: "Không biết" }]}
          {...register("hourMode", { onChange: () => { setValue("hour", undefined); setValue("minute", undefined); } })}
        />
        {hourMode === "clock" && (
          <div className="grid grid-cols-2 gap-3 sm:max-w-sm sm:gap-5">
            <TextField key="clock-hour" label="Giờ (0–23)" type="number" inputMode="numeric" min={0} max={23} placeholder="9" error={errors.hour?.message} {...register("hour", { setValueAs: toNumber })} />
            <TextField label="Phút (nếu có)" type="number" inputMode="numeric" min={0} max={59} placeholder="30" error={errors.minute?.message} {...register("minute", { setValueAs: toNumber })} />
          </div>
        )}
        {hourMode === "branch" && (
          <SelectField key="branch-hour" label="Giờ sinh" className="sm:max-w-sm" error={errors.hour?.message} {...register("hour", { setValueAs: toNumber })}>
            <option value="">Chọn giờ sinh</option>
            {BRANCH_HOURS.map(([h, label]) => <option key={h} value={h}>{label}</option>)}
          </SelectField>
        )}
        {hourMode === "unknown" && (
          <p className="border-l-2 border-gold/60 pl-4 text-soft">{unknownHourNote}</p>
        )}
        <TextField label="Nơi sinh (không bắt buộc)" autoComplete="off" maxLength={120} placeholder="Ví dụ: Huế" error={errors.birthPlace?.message} {...register("birthPlace", { setValueAs: (v) => v || undefined })} />
      </fieldset>

      <details className="group border-y border-line py-1">
        <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-medium text-soft hover:text-ink">
          Múi giờ và quy ước tính
          <span className="text-sm text-muted group-open:hidden">Mặc định: Việt Nam</span>
        </summary>
        <div className="grid gap-5 pt-2 pb-6 sm:grid-cols-2">
          <SelectField label="Múi giờ nơi sinh" error={errors.timezone?.message} {...register("timezone")}>
            {TIMEZONES.map(([tz, label]) => <option key={tz} value={tz}>{label}</option>)}
          </SelectField>
          <SelectField label="Giờ dùng để lập lá số" hint={timezone === "Asia/Ho_Chi_Minh" ? "Chỉ khác nhau ở các giai đoạn lịch sử Việt Nam dùng giờ khác UTC+7." : "Đa số người dùng giữ giờ nơi sinh."} {...register("timeReference")}>
            <option value="local">Giữ giờ đồng hồ nơi sinh</option>
            <option value="utc7">Đổi về giờ Việt Nam (UTC+7)</option>
          </SelectField>
          <SelectField label="Sinh từ 23:00 đến 23:59" {...register("ziRule")}>
            <option value="next-day">{ziNextDayLabel}</option>
            <option value="same-day">{ziSameDayLabel}</option>
          </SelectField>
          {showLeapRule && (
            <SelectField label="Sinh trong tháng nhuận" hint={isLeapMonth ? "Có ảnh hưởng tới lá số này." : undefined} {...register("leapRule")}>
              <option value="same-month">An theo chính tháng đó</option>
              <option value="split-15">Từ ngày 16 tính sang tháng sau</option>
            </SelectField>
          )}
        </div>
      </details>

      {serverError && <p role="alert" className="rounded-sm border border-danger/50 bg-danger/10 px-4 py-3 text-danger">{serverError}</p>}
      <div>
        <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={pending}>{pending ? pendingLabel : submitLabel}</Button>
        <p className="mt-4 max-w-prose text-sm text-muted">
          Ngày giờ sinh chỉ dùng để tính lá số, không lưu trên máy chủ và không đưa vào đường dẫn; kết quả chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất. Nếu lập cho người khác, hãy hỏi ý họ trước. <Link href="/chinh-sach-bao-mat" className="underline underline-offset-2 hover:text-ink">Chính sách bảo mật</Link>
        </p>
      </div>
    </form>
  );
}
