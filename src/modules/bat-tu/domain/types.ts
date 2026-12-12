import type { Element, StemBranch } from "@/modules/lich/can-chi";
import type { SolarDate } from "@/modules/lich/lunar";
import type { BirthInput } from "@/modules/tu-vi/domain/chart";

/** Tăng khi đổi bất kỳ quy tắc tính nào. */
export const BAZI_ENGINE_VERSION = "1.0.0";
/** Tăng khi đổi nội dung diễn giải. */
export const BAZI_KNOWLEDGE_VERSION = "1.0.0";

export type PillarKey = "year" | "month" | "day" | "hour";
export const PILLAR_KEYS: PillarKey[] = ["year", "month", "day", "hour"];
export const PILLAR_NAMES: Record<PillarKey, string> = { year: "Năm", month: "Tháng", day: "Ngày", hour: "Giờ" };

export type TenGod =
  | "ty-kien" | "kiep-tai" | "thuc-than" | "thuong-quan" | "thien-tai" | "chinh-tai" | "that-sat" | "chinh-quan" | "thien-an" | "chinh-an";

export type LifeStage =
  | "truong-sinh" | "moc-duc" | "quan-doi" | "lam-quan" | "de-vuong" | "suy" | "benh" | "tu" | "mo" | "tuyet" | "thai" | "duong";

export interface HiddenStem { stem: number; tenGod: TenGod; /** khí chính, khí giữa, khí phụ */ weight: "chinh" | "trung" | "du" }

export interface Pillar extends StemBranch {
  key: PillarKey;
  /** Thập thần của thiên can so với Nhật chủ. Trụ ngày là chính Nhật chủ nên để null. */
  stemGod: TenGod | null;
  hidden: HiddenStem[];
  napAm: { name: string; element: Element };
  /** Trạng thái của Nhật chủ tại địa chi của trụ này. */
  stage: LifeStage;
  /** Trạng thái của chính thiên can trụ này tại địa chi của nó (tự tọa). */
  selfStage: LifeStage;
  /** Địa chi của trụ rơi vào Không vong của trụ ngày. */
  voidByDay: boolean;
}

export interface SolarTermMoment { name: string; longitude: number; /** ISO UTC, làm tròn tới phút */ utc: string }

export interface LuckPillar extends StemBranch {
  index: number;
  stemGod: TenGod;
  branchGod: TenGod;
  stage: LifeStage;
  /** Tuổi thực (năm tròn kể từ ngày sinh) lúc bắt đầu vận. */
  startAge: number;
  startYear: number;
}

export type RelationKind =
  | "can-hop" | "can-xung" | "luc-hop" | "tam-hop" | "ban-hop" | "tam-hoi" | "luc-xung" | "luc-hai" | "tuong-pha" | "tam-hinh" | "tu-hinh" | "vo-le-hinh";

export interface Relation { kind: RelationKind; pillars: PillarKey[]; /** chữ can hoặc chi liên quan */ chars: number[]; element?: Element }

export type ShenShaId = "thien-at" | "van-xuong" | "loc-than" | "duong-nhan" | "dich-ma" | "dao-hoa" | "hoa-cai" | "khong-vong";
export interface ShenSha { id: ShenShaId; pillars: PillarKey[]; /** căn cứ: can ngày, chi năm... */ basis: string }

export interface StrengthFactor { id: "dac-lenh" | "dac-dia" | "dac-the"; ok: boolean; detail: string }
/** Vượng, Tướng, Hưu, Tù, Tử của hành Nhật chủ theo mùa sinh. */
export type SeasonState = "vuong" | "tuong" | "huu" | "tu" | "tu-vong";
export type StrengthVerdict = "vuong" | "nhuoc" | "can-bang";

export interface BaziChart {
  engineVersion: string;
  input: BirthInput;
  solar: SolarDate;
  /** Ngày dùng cho trụ ngày (đã xét quy ước giờ Tý). */
  dayDate: SolarDate;
  clock?: { hour: number; minute: number };
  /** Năm Bát Tự, đổi tại Lập Xuân. */
  baziYear: number;
  pillars: Record<PillarKey, Pillar | null>;
  dayMaster: number;
  terms: { previous: SolarTermMoment; next: SolarTermMoment };
  elements: { visible: Record<Element, number>; withHidden: Record<Element, number> };
  season: SeasonState;
  strength: { factors: StrengthFactor[]; verdict: StrengthVerdict; supportive: Element[]; draining: Element[] };
  relations: Relation[];
  shenSha: ShenSha[];
  luck: { forward: boolean; start: { years: number; months: number; days: number }; startDate: SolarDate; pillars: LuckPillar[] } | null;
  warnings: string[];
}
