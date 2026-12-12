import type { Element, StemBranch } from "@/modules/lich/can-chi";
import type { LunarDate, SolarDate } from "@/modules/lich/lunar";
import type { PalaceId } from "./palaces";
import type { MainStarId, StarId } from "./stars";

export const SCHOOL = "vn-nam-phai";
export const SCHOOL_NAME = "Tử Vi Việt Nam, Nam phái (lệ Dương Nam – Âm Nữ)";
/** Tăng khi thay đổi bất kỳ quy tắc an sao hay lịch pháp nào. */
export const ENGINE_VERSION = "1.0.1";
/** Tăng khi thay đổi nội dung luận giải. */
export const KNOWLEDGE_VERSION = "1.0.0";
export const REPORT_VERSION = "1.0.0";

export interface BirthInput {
  name?: string;
  calendar: "solar" | "lunar";
  year: number;
  month: number;
  day: number;
  isLeapMonth: boolean;
  /** "unknown": không biết giờ sinh, chỉ trả về thông tin lịch pháp. */
  hourMode: "clock" | "branch" | "unknown";
  hour?: number;
  minute?: number;
  gender: "nam" | "nu";
  birthPlace?: string;
  timezone: string;
  /** local: giữ giờ đồng hồ nơi sinh; utc7: quy đổi về giờ Việt Nam UTC+7. */
  timeReference: "local" | "utc7";
  /** 23:00–23:59 thuộc ngày mới hay ngày cũ. */
  ziRule: "next-day" | "same-day";
  /** Tháng nhuận: an theo chính tháng đó, hay từ ngày 16 tính sang tháng sau. */
  leapRule: "same-month" | "split-15";
}

export type TransformId = "hoa-loc" | "hoa-quyen" | "hoa-khoa" | "hoa-ky";

export interface Palace {
  id: PalaceId;
  name: string;
  branch: number;
  stem: number;
  element: Element;
  isBody: boolean;
  mainStars: MainStarId[];
  minorStars: StarId[];
  transforms: { id: TransformId; star: StarId }[];
  rings: { thaiTue: StarId; bacSi: StarId; trangSinh: StarId };
  tuan: boolean;
  triet: boolean;
  /** Khoảng tuổi đại vận (tuổi ta). Chỉ là cấu trúc, chưa luận giải. */
  decade: [number, number];
  relations: { tamHop: PalaceId[]; xungChieu: PalaceId; nhiHop: PalaceId; giap: [PalaceId, PalaceId] };
}

export interface TraceStep { ruleId: string; result: string }

export interface DateInfo {
  solar: SolarDate;
  lunar: LunarDate;
  /** Ngày dương lịch thực dùng để an sao, sau khi xử lý giờ Tý và múi giờ. */
  effectiveSolar: SolarDate;
  pillars: { year: StemBranch; month: StemBranch; day: StemBranch; hour?: StemBranch };
  napAm: { name: string; element: Element };
  polarity: "duong" | "am";
  warnings: string[];
}

export interface Chart extends DateInfo {
  input: BirthInput;
  hourBranch: number;
  clock: { hour: number; minute: number };
  /** Tháng âm dùng để an sao sau khi xử lý tháng nhuận. */
  calcMonth: number;
  yinYangGender: string;
  /** Dương Nam, Âm Nữ đi thuận. */
  forward: boolean;
  cuc: { number: number; name: string; element: Element };
  menhBranch: number;
  thanBranch: number;
  thanPalace: PalaceId;
  /** Theo thứ tự PALACE_IDS, bắt đầu từ Mệnh. */
  palaces: Palace[];
  trace: TraceStep[];
  /** Những điểm các trường phái chưa thống nhất có ảnh hưởng tới lá số này. */
  variants: string[];
  school: string;
  engineVersion: string;
}

export const palaceOf = (chart: Chart, id: PalaceId): Palace => chart.palaces.find((p) => p.id === id)!;
