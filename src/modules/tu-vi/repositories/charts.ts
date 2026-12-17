import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";
import type { BirthInput } from "../domain/chart";
import { birthInputSchema } from "../schemas/birth-input";

type Db = SupabaseClient<Database>;

/** Đọc hồ sơ đã lưu thành dữ liệu lập lá số (RLS bảo đảm chỉ đọc được hồ sơ của mình). */
export async function getBirthProfileInput(db: Db, id: string): Promise<BirthInput | null> {
  const { data } = await db.from("birth_profiles").select("*").eq("id", id).maybeSingle();
  if (!data) return null;
  const [hour, minute] = data.birth_time?.split(":").map(Number) ?? [];
  const options = data.calculation_options as Record<string, unknown>;
  const parsed = birthInputSchema.safeParse({
    ...options,
    calendar: data.calendar_type,
    year: data.input_year,
    month: data.input_month,
    day: data.input_day,
    isLeapMonth: data.is_leap_month,
    hour,
    minute,
    gender: data.gender_for_calculation,
    birthPlace: data.birth_place ?? undefined,
    timezone: data.timezone,
  });
  return parsed.success ? parsed.data : null;
}
