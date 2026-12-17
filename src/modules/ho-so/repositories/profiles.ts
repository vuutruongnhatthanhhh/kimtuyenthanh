import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { placeById } from "@/modules/chiem-tinh/engine/places";
import { PRIVACY_POLICY_VERSION } from "@/modules/tu-vi/repositories/charts";
import type { Database, Json } from "@/types/database.types";
import { solarOf, toProfile, type Profile } from "../domain/profile";
import { splitDmy, splitTime, type ProfileInput } from "../schemas/profile";

type Db = SupabaseClient<Database>;
const pad2 = (n: number) => String(n).padStart(2, "0");

/** Chuyển dữ liệu form (đã kiểm tra) thành các cột của birth_profiles. Quan hệ và nơi sinh nằm trong calculation_options. */
function toColumns(v: ProfileInput, previousOptions: Record<string, unknown> = {}) {
  const d = splitDmy(v.date)!;
  const t = splitTime(v.time);
  const solar = solarOf(v.calendar, { ...d, isLeapMonth: v.isLeapMonth });
  const place = v.placeId ? placeById(v.placeId) : undefined;
  return {
    display_name: v.name,
    calendar_type: v.calendar,
    input_year: d.year,
    input_month: d.month,
    input_day: d.day,
    is_leap_month: v.calendar === "lunar" && v.isLeapMonth,
    birth_date: `${solar.year}-${pad2(solar.month)}-${pad2(solar.day)}`,
    birth_time: t ? `${pad2(t.hour)}:${pad2(t.minute)}` : null,
    birth_place: place?.name ?? null,
    timezone: place?.tz ?? "Asia/Ho_Chi_Minh",
    gender_for_calculation: v.gender,
    calculation_options: {
      timeReference: "local", ziRule: "next-day", leapRule: "same-month",
      ...previousOptions,
      name: v.name, relationship: v.relationship, placeId: v.placeId ?? null, hourMode: t ? "clock" : "unknown",
    } as Json,
  };
}

export async function listProfiles(db: Db): Promise<Profile[]> {
  const { data, error } = await db.from("birth_profiles").select("*").order("created_at", { ascending: true }).limit(100);
  if (error) throw new Error("Không đọc được danh sách hồ sơ.");
  return data.map(toProfile);
}

export async function getProfile(db: Db, id: string): Promise<Profile | null> {
  const { data } = await db.from("birth_profiles").select("*").eq("id", id).maybeSingle();
  return data ? toProfile(data) : null;
}

/** Tạo hồ sơ mới, kèm ghi nhận đồng ý lưu ngày sinh. Trả về ID hoặc null. */
export async function insertProfile(db: Db, userId: string, v: ProfileInput): Promise<string | null> {
  const consent = await db.from("user_consents").insert({ user_id: userId, consent_type: "store_birth_data", policy_version: PRIVACY_POLICY_VERSION, granted: true });
  if (consent.error) return null;
  const { data, error } = await db.from("birth_profiles").insert({ user_id: userId, ...toColumns(v) }).select("id").single();
  return error ? null : data.id;
}

export async function updateProfile(db: Db, id: string, v: ProfileInput): Promise<boolean> {
  const current = await db.from("birth_profiles").select("calculation_options").eq("id", id).maybeSingle();
  if (!current.data) return false;
  const prev = current.data.calculation_options && typeof current.data.calculation_options === "object" ? (current.data.calculation_options as Record<string, unknown>) : {};
  const { error } = await db.from("birth_profiles").update(toColumns(v, prev)).eq("id", id);
  return !error;
}

/** Xóa hồ sơ cùng các lá số đã lưu của người đó (báo cáo đi theo lá số). */
export async function deleteProfile(db: Db, id: string) {
  await db.from("astrology_charts").delete().eq("birth_profile_id", id);
  await db.from("birth_profiles").delete().eq("id", id);
}

export async function listChartsOf(db: Db, profileId: string | null) {
  const q = db.from("astrology_charts").select("id, created_at, input_snapshot").order("created_at", { ascending: false }).limit(50);
  const { data, error } = await (profileId ? q.eq("birth_profile_id", profileId) : q.is("birth_profile_id", null));
  if (error) throw new Error("Không đọc được danh sách lá số.");
  return data;
}
