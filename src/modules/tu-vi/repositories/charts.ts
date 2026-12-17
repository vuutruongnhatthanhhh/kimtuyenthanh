import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { pad2 } from "@/lib/utils";
import type { Database, Json } from "@/types/database.types";
import type { BirthInput } from "../domain/chart";
import { birthInputSchema } from "../schemas/birth-input";
import type { Reading } from "../services/reading";

type Db = SupabaseClient<Database>;
export const PRIVACY_POLICY_VERSION = "2026-12";
const toJson = (v: unknown) => JSON.parse(JSON.stringify(v)) as Json;

/** Lưu hồ sơ ngày sinh, lá số và báo cáo. Trả về ID lá số, hoặc null nếu thất bại. */
export async function saveChart(db: Db, userId: string, label: string, reading: Reading, inputHash: string): Promise<string | null> {
  const existing = await db.from("astrology_charts").select("id").eq("input_hash", inputHash).maybeSingle();
  if (existing.data) return existing.data.id;

  const { input, solar } = reading.chart;
  const consent = await db.from("user_consents").insert({ user_id: userId, consent_type: "store_birth_data", policy_version: PRIVACY_POLICY_VERSION, granted: true });
  if (consent.error) return null;

  // Hồ sơ cùng ngày giờ sinh và giới tính đã có thì gắn lá số vào đó, không tạo người trùng.
  const birthTime = input.hour === undefined ? null : `${pad2(input.hour)}:${pad2(input.minute ?? 0)}`;
  const match = db
    .from("birth_profiles")
    .select("id")
    .eq("calendar_type", input.calendar)
    .eq("input_year", input.year)
    .eq("input_month", input.month)
    .eq("input_day", input.day)
    .eq("is_leap_month", input.isLeapMonth)
    .eq("gender_for_calculation", input.gender);
  const found = await (birthTime ? match.eq("birth_time", birthTime) : match.is("birth_time", null)).limit(1).maybeSingle();
  const reused = found.data?.id ?? null;

  const profile = reused ? { data: { id: reused }, error: null } : await db
    .from("birth_profiles")
    .insert({
      user_id: userId,
      display_name: label,
      calendar_type: input.calendar,
      input_year: input.year,
      input_month: input.month,
      input_day: input.day,
      is_leap_month: input.isLeapMonth,
      birth_date: `${solar.year}-${pad2(solar.month)}-${pad2(solar.day)}`,
      birth_time: birthTime,
      birth_place: input.birthPlace || null,
      timezone: input.timezone,
      gender_for_calculation: input.gender,
      calculation_options: toJson({ name: input.name, hourMode: input.hourMode, timeReference: input.timeReference, ziRule: input.ziRule, leapRule: input.leapRule }),
    })
    .select("id")
    .single();
  if (profile.error) return null;

  const { report } = reading;
  const chart = await db
    .from("astrology_charts")
    .insert({
      user_id: userId,
      birth_profile_id: profile.data.id,
      chart_type: "tu-vi",
      input_snapshot: toJson(input),
      calculation_result: toJson(reading.chart),
      calculation_version: reading.chart.engineVersion,
      knowledge_version: report.knowledgeVersion,
      school: reading.chart.school,
      input_hash: inputHash,
    })
    .select("id")
    .single();
  if (chart.error) {
    if (!reused) await deleteBirthProfile(db, profile.data.id);
    return null;
  }

  const saved = await db.from("interpretation_reports").insert({
    user_id: userId,
    chart_id: chart.data.id,
    report_type: "tu-vi-co-ban",
    report_content: toJson({ report, palaces: reading.palaces, stars: reading.stars }),
    report_version: report.reportVersion,
    knowledge_version: report.knowledgeVersion,
    status: "completed",
  });
  if (saved.error) {
    // Gỡ phần dở dang để không còn dữ liệu mồ côi.
    await deleteChart(db, chart.data.id);
    if (!reused) await deleteBirthProfile(db, profile.data.id);
    return null;
  }
  return chart.data.id;
}

export async function listCharts(db: Db) {
  const { data, error } = await db
    .from("astrology_charts")
    .select("id, created_at, calculation_version, input_snapshot")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) throw new Error("Không đọc được danh sách lá số.");
  return data;
}

/** Dựng lại nguyên vẹn snapshot đã lưu, không tính lại bằng thuật toán mới. */
export async function getSavedReading(db: Db, chartId: string): Promise<Reading | null> {
  const chart = await db.from("astrology_charts").select("calculation_result").eq("id", chartId).maybeSingle();
  const report = await db.from("interpretation_reports").select("report_content").eq("chart_id", chartId).maybeSingle();
  if (!chart.data || !report.data) return null;
  const content = report.data.report_content as unknown as Pick<Reading, "report" | "palaces" | "stars">;
  return { kind: "chart", chart: chart.data.calculation_result as unknown as Reading["chart"], ...content };
}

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

export async function deleteChart(db: Db, id: string) {
  await db.from("astrology_charts").delete().eq("id", id);
}

export async function deleteBirthProfile(db: Db, id: string) {
  await db.from("birth_profiles").delete().eq("id", id);
}
