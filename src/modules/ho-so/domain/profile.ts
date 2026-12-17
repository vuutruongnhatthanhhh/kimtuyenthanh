import { placeById, PLACES } from "@/modules/chiem-tinh/engine/places";
import { BRANCHES, STEMS, napAmOf, yearStemBranch } from "@/modules/lich/can-chi";
import { lunarToSolar, solarToLunar, type SolarDate } from "@/modules/lich/lunar";
import { KUA_NAMES, kuaNumber } from "@/modules/phong-thuy/engine/bat-trach";
import { computeNumerology } from "@/modules/than-so-hoc/engine/compute";
import type { BirthInput } from "@/modules/tu-vi/domain/chart";

export const RELATIONSHIPS = [
  { id: "ban-than", label: "Bản thân" },
  { id: "vo-chong", label: "Vợ / Chồng" },
  { id: "con", label: "Con" },
  { id: "bo-me", label: "Bố / Mẹ" },
  { id: "anh-chi-em", label: "Anh chị em" },
  { id: "khac", label: "Người thân khác" },
] as const;
export type Relationship = (typeof RELATIONSHIPS)[number]["id"];
export const relationshipLabel = (id: string | undefined) => RELATIONSHIPS.find((r) => r.id === id)?.label;

/** Một người trong Hồ sơ của tôi. Chỉ dựng ở máy chủ từ dòng đã qua RLS hoặc ở trang của chính chủ hồ sơ. */
export interface Profile {
  id: string;
  name: string;
  relationship?: Relationship;
  gender: "nam" | "nu";
  calendar: "solar" | "lunar";
  input: { day: number; month: number; year: number; isLeapMonth: boolean };
  solar: SolarDate;
  hour?: number;
  minute?: number;
  placeId?: string;
  placeName?: string;
  timezone: string;
  /** Tùy chọn lập lá số Tử Vi đã lưu cùng hồ sơ (nếu có). */
  tuViOptions: Pick<BirthInput, "timeReference" | "ziRule" | "leapRule">;
}

interface Row {
  id: string; display_name: string; calendar_type: "solar" | "lunar"; input_year: number; input_month: number; input_day: number; is_leap_month: boolean;
  birth_date: string; birth_time: string | null; birth_place: string | null; timezone: string; gender_for_calculation: "nam" | "nu"; calculation_options: unknown;
}

const REL_IDS = new Set<string>(RELATIONSHIPS.map((r) => r.id));
const pick = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T => (allowed.includes(v as T) ? (v as T) : fallback);

export function toProfile(row: Row): Profile {
  const o = (row.calculation_options && typeof row.calculation_options === "object") ? (row.calculation_options as Record<string, unknown>) : {};
  const [y, m, d] = row.birth_date.split("-").map(Number);
  const [hour, minute] = row.birth_time ? row.birth_time.split(":").map(Number) : [];
  const unknownHour = o.hourMode === "unknown" || hour === undefined;
  const placeId = typeof o.placeId === "string" && placeById(o.placeId) ? o.placeId : PLACES.find((p) => p.name === row.birth_place)?.id;
  return {
    id: row.id,
    name: row.display_name,
    relationship: typeof o.relationship === "string" && REL_IDS.has(o.relationship) ? (o.relationship as Relationship) : undefined,
    gender: row.gender_for_calculation,
    calendar: row.calendar_type,
    input: { day: row.input_day, month: row.input_month, year: row.input_year, isLeapMonth: row.is_leap_month },
    solar: { year: y, month: m, day: d },
    hour: unknownHour ? undefined : hour,
    minute: unknownHour ? undefined : minute,
    placeId,
    placeName: row.birth_place ?? undefined,
    timezone: row.timezone,
    tuViOptions: {
      timeReference: pick(o.timeReference, ["local", "utc7"] as const, "local"),
      ziRule: pick(o.ziRule, ["next-day", "same-day"] as const, "next-day"),
      leapRule: pick(o.leapRule, ["same-month", "split-15"] as const, "same-month"),
    },
  };
}

/** Dữ liệu đầu vào chuẩn của Tử Vi và Bát Tự. */
export function toBirthInput(p: Profile): BirthInput {
  return {
    name: p.name,
    calendar: p.calendar,
    ...p.input,
    hourMode: p.hour === undefined ? "unknown" : "clock",
    hour: p.hour,
    minute: p.hour === undefined ? undefined : (p.minute ?? 0),
    gender: p.gender,
    birthPlace: p.placeName,
    timezone: p.timezone,
    ...p.tuViOptions,
  };
}

/** Ngày dương lịch của một ngày sinh nhập theo âm hoặc dương lịch. */
export const solarOf = (calendar: "solar" | "lunar", d: { day: number; month: number; year: number; isLeapMonth: boolean }): SolarDate =>
  calendar === "solar" ? { day: d.day, month: d.month, year: d.year } : lunarToSolar(d);

export interface ProfileSummary { lunarYear: number; canChi: string; napAm: string; kua: string; lifePath: number }

/** Vài thông tin tra nhanh, tính trực tiếp từ ngày sinh (không lưu). */
export function summaryOf(p: Pick<Profile, "solar" | "gender">): ProfileSummary {
  const lunar = solarToLunar(p.solar);
  const sb = yearStemBranch(lunar.year);
  return {
    lunarYear: lunar.year,
    canChi: `${STEMS[sb.stem]} ${BRANCHES[sb.branch]}`,
    napAm: napAmOf(sb).name,
    kua: KUA_NAMES[kuaNumber(lunar.year, p.gender)],
    lifePath: computeNumerology(p.solar).lifePath.value,
  };
}

export const dmy = (d: { day: number; month: number; year: number }) => `${String(d.day).padStart(2, "0")}/${String(d.month).padStart(2, "0")}/${d.year}`;
export const timeText = (p: Pick<Profile, "hour" | "minute">) => (p.hour === undefined ? null : `${String(p.hour).padStart(2, "0")}:${String(p.minute ?? 0).padStart(2, "0")}`);
