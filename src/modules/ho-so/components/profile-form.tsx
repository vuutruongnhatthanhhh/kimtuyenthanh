"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState, useTransition } from "react";
import { formatDmy } from "@/components/shared/date-input";
import { Button } from "@/components/ui/button";
import { SegmentField, SelectField, TextField } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { VN_PLACES, WORLD_PLACES } from "@/modules/chiem-tinh/engine/places";
import { leapMonthOf } from "@/modules/lich/lunar";
import { RELATIONSHIPS, type Relationship } from "../domain/profile";
import { profileInputSchema, splitDmy, type ProfileInput } from "../schemas/profile";
import { saveProfile } from "../services/actions";
import { usePrefill } from "./prefill-context";

const control = "h-12 w-full rounded-sm border border-line bg-deep/50 px-3.5 text-ink placeholder:text-muted transition-colors hover:border-gold/50 focus:border-gold aria-invalid:border-danger";

/** Gõ liền "0930" thành "09:30". */
function formatTime(raw: string) {
  const d = raw.replace(/\D/g, "").slice(0, 4);
  return d.length <= 2 ? d : `${d.slice(0, 2)}:${d.slice(2)}`;
}

export interface ProfileFormValues { name: string; relationship: Relationship | ""; gender: "nam" | "nu" | ""; calendar: "solar" | "lunar"; date: string; isLeapMonth: boolean; time: string; placeId: string }

const EMPTY: ProfileFormValues = { name: "", relationship: "", gender: "", calendar: "solar", date: "", isLeapMonth: false, time: "", placeId: "" };

export function ProfileForm({ id = null, initial }: { id?: string | null; initial?: ProfileFormValues }) {
  const router = useRouter();
  const uid = useId();
  const pre = usePrefill();
  const [v, setV] = useState<ProfileFormValues>(
    initial ?? (pre ? { ...EMPTY, name: pre.name, gender: pre.gender, date: pre.date, time: pre.time ?? "", placeId: pre.placeId ?? "" } : EMPTY),
  );
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string>();
  const [pending, start] = useTransition();
  const set = <K extends keyof ProfileFormValues>(k: K, value: ProfileFormValues[K]) => setV((p) => ({ ...p, [k]: value }));

  const d = splitDmy(v.date);
  const leap = v.calendar === "lunar" && d && d.year >= 1900 && d.year <= 2100 ? leapMonthOf(d.year) : null;
  const canBeLeap = leap !== null && d !== null && leap === d.month;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(undefined);
    const raw: Partial<ProfileInput> = {
      name: v.name,
      relationship: (v.relationship || undefined) as Relationship,
      gender: (v.gender || undefined) as "nam" | "nu",
      calendar: v.calendar,
      date: v.date,
      isLeapMonth: canBeLeap && v.isLeapMonth,
      time: v.time.trim() || undefined,
      placeId: v.placeId || undefined,
    };
    const parsed = profileInputSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    start(async () => {
      const r = await saveProfile(parsed.data, id, consent).catch(() => ({ ok: false as const, error: "Không kết nối được máy chủ. Vui lòng thử lại.", field: undefined }));
      if (!r.ok) {
        if (r.field && r.field !== "consent") setErrors({ [r.field]: r.error });
        else setServerError(r.error);
        return;
      }
      router.push(`/ho-so-cua-toi/${r.id}`);
      router.refresh();
    });
  };

  return (
    <form onSubmit={submit} noValidate className="max-w-2xl space-y-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Họ và tên" hint="Ghi đầy đủ, có dấu. Thần số học dùng họ tên này." autoComplete="off" maxLength={60} value={v.name} onChange={(e) => set("name", e.target.value)} error={errors.name} />
        <SelectField label="Quan hệ với bạn" value={v.relationship} onChange={(e) => set("relationship", e.target.value as Relationship)} error={errors.relationship}>
          <option value="">Chọn quan hệ</option>
          {RELATIONSHIPS.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
        </SelectField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <SegmentField legend="Giới tính" name={`${uid}-gender`} current={v.gender} options={[{ value: "nam", label: "Nam" }, { value: "nu", label: "Nữ" }]} onChange={(e) => set("gender", e.target.value as "nam" | "nu")} error={errors.gender} />
        <SegmentField legend="Ngày sinh theo" name={`${uid}-calendar`} current={v.calendar} options={[{ value: "solar", label: "Dương lịch" }, { value: "lunar", label: "Âm lịch" }]} onChange={(e) => set("calendar", e.target.value as "solar" | "lunar")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-date`} className="mb-1.5 block text-sm font-medium text-soft">Ngày sinh ({v.calendar === "solar" ? "dương lịch" : "âm lịch"})</label>
          <input id={`${uid}-date`} type="text" inputMode="numeric" autoComplete="off" placeholder="dd/mm/yyyy" maxLength={10} value={v.date} onChange={(e) => set("date", formatDmy(e.target.value))} aria-invalid={!!errors.date} aria-describedby={`${uid}-date-note`} className={control} />
          {errors.date ? <p id={`${uid}-date-note`} role="alert" className="mt-1.5 text-sm text-danger">{errors.date}</p> : <p id={`${uid}-date-note`} className="mt-1.5 text-sm text-muted">Ngày/tháng/năm, ví dụ 20/05/1990.</p>}
          {canBeLeap && (
            <label className="mt-3 flex items-center gap-3 text-sm text-soft">
              <input type="checkbox" className="size-5 accent-gold" checked={v.isLeapMonth} onChange={(e) => set("isLeapMonth", e.target.checked)} />
              Tháng {leap} nhuận
            </label>
          )}
          {errors.isLeapMonth && <p role="alert" className="mt-1.5 text-sm text-danger">{errors.isLeapMonth}</p>}
        </div>
        <div>
          <label htmlFor={`${uid}-time`} className="mb-1.5 block text-sm font-medium text-soft">Giờ sinh (không bắt buộc)</label>
          <input id={`${uid}-time`} type="text" inputMode="numeric" autoComplete="off" placeholder="hh:mm" maxLength={5} value={v.time} onChange={(e) => set("time", formatTime(e.target.value))} aria-invalid={!!errors.time} aria-describedby={`${uid}-time-note`} className={control} />
          {errors.time ? <p id={`${uid}-time-note`} role="alert" className="mt-1.5 text-sm text-danger">{errors.time}</p> : <p id={`${uid}-time-note`} className="mt-1.5 text-sm text-muted">Giờ đồng hồ 24 giờ, ví dụ 09:30. Bỏ trống nếu không biết.</p>}
        </div>
      </div>

      <SelectField label="Nơi sinh (không bắt buộc)" hint="Chọn thành phố gần nhất. Dùng cho múi giờ và cung mọc trong Chiêm tinh." className="sm:max-w-sm" value={v.placeId} onChange={(e) => set("placeId", e.target.value)} error={errors.placeId}>
        <option value="">Không rõ nơi sinh</option>
        <optgroup label="Việt Nam">{VN_PLACES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</optgroup>
        <optgroup label="Nước ngoài">{WORLD_PLACES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</optgroup>
      </SelectField>

      {id === null && (
        <label className="flex gap-3 text-sm text-soft">
          <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-gold" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>Tôi đồng ý để Kim Tuyền Thanh lưu họ tên và ngày giờ sinh này. Nếu là thông tin của người khác, tôi đã được họ cho phép. Tôi có thể sửa hoặc xóa bất cứ lúc nào. <Link href="/chinh-sach-bao-mat" className="underline underline-offset-2">Chính sách bảo mật</Link></span>
        </label>
      )}

      <div>
        {serverError && <p role="alert" className="mb-4 text-danger">{serverError}</p>}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" size="lg" disabled={pending || (id === null && !consent)} className={cn(id === null && "w-full sm:w-auto")}>{pending ? "Đang lưu…" : id === null ? "Lưu hồ sơ" : "Lưu thay đổi"}</Button>
          <Button asChild variant="ghost" size="lg"><Link href={id ? `/ho-so-cua-toi/${id}` : "/ho-so-cua-toi"}>Hủy</Link></Button>
        </div>
      </div>
    </form>
  );
}
