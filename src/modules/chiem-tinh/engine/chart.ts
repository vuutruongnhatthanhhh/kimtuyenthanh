/**
 * Lập bản đồ sao cá nhân (natal chart) theo hoàng đạo nhiệt đới (tropical), hệ nhà Whole Sign.
 */
import { toJdn } from "@/modules/lich/astronomy";
import { localOffsetMinutes } from "@/modules/lich/time-zone";
import { PLANET_IDS, angles, longitude, meanNode, norm360, speed, type PlanetId } from "./ephemeris";
import { placeById, type Place } from "./places";

export const ASTRO_ENGINE_VERSION = "1.0.0";

export interface AstroInput {
  name?: string;
  day: number;
  month: number;
  year: number;
  /** Bỏ trống nếu không biết giờ sinh. */
  hour?: number;
  minute?: number;
  /** id trong danh sách PLACES; bỏ trống nếu không rõ nơi sinh (khi đó tính theo giờ Việt Nam). */
  placeId?: string;
}

export type Element = "fire" | "earth" | "air" | "water";
export type Modality = "cardinal" | "fixed" | "mutable";
export const SIGN_ELEMENT: Element[] = ["fire", "earth", "air", "water", "fire", "earth", "air", "water", "fire", "earth", "air", "water"];
export const SIGN_MODALITY: Modality[] = ["cardinal", "fixed", "mutable", "cardinal", "fixed", "mutable", "cardinal", "fixed", "mutable", "cardinal", "fixed", "mutable"];
/** Chủ tinh cổ điển của từng cung (dùng xác định chủ tinh bản đồ). */
export const TRADITIONAL_RULER: PlanetId[] = ["mars", "venus", "mercury", "moon", "sun", "mercury", "venus", "mars", "jupiter", "saturn", "saturn", "jupiter"];
/** Chủ tinh hiện đại (Bọ Cạp, Bảo Bình, Song Ngư dùng ba hành tinh ngoài). */
export const MODERN_RULER: PlanetId[] = ["mars", "venus", "mercury", "moon", "sun", "mercury", "venus", "pluto", "jupiter", "saturn", "uranus", "neptune"];

export type Dignity = "domicile" | "exaltation" | "detriment" | "fall";
const DOMICILE: Partial<Record<PlanetId, number[]>> = { sun: [4], moon: [3], mercury: [2, 5], venus: [1, 6], mars: [0, 7], jupiter: [8, 11], saturn: [9, 10] };
const EXALTATION: Partial<Record<PlanetId, number>> = { sun: 0, moon: 1, mercury: 5, venus: 11, mars: 9, jupiter: 3, saturn: 6 };
export function dignity(p: PlanetId, sign: number): Dignity | null {
  const dom = DOMICILE[p], ex = EXALTATION[p];
  if (dom?.includes(sign)) return "domicile";
  if (ex === sign) return "exaltation";
  if (dom?.some((s) => (s + 6) % 12 === sign)) return "detriment";
  if (ex !== undefined && (ex + 6) % 12 === sign) return "fall";
  return null;
}

export type AspectType = "conjunction" | "sextile" | "square" | "trine" | "opposition";
export const ASPECT_ANGLE: Record<AspectType, number> = { conjunction: 0, sextile: 60, square: 90, trine: 120, opposition: 180 };
/** Biên độ (orb) cho phép; cộng thêm 2° nếu có Mặt Trời hoặc Mặt Trăng. */
const ORB: Record<AspectType, number> = { conjunction: 8, sextile: 4, square: 7, trine: 7, opposition: 8 };

export interface Body { id: PlanetId; lon: number; sign: number; deg: number; speed: number; retrograde: boolean; house: number | null; dignity: Dignity | null }
export interface Aspect { a: PlanetId; b: PlanetId; type: AspectType; orb: number }

export interface NatalChart {
  engineVersion: string;
  input: AstroInput;
  place: Place | null;
  timeKnown: boolean;
  /** Thời điểm sinh theo UTC, làm tròn phút. */
  utc: string;
  bodies: Body[];
  node: { lon: number; sign: number; deg: number; house: number | null };
  angles: { asc: number; mc: number; ascSign: number; mcSign: number; mcHouse: number } | null;
  aspects: Aspect[];
  elements: Record<Element, PlanetId[]>;
  modalities: Record<Modality, PlanetId[]>;
  /** Các cung có từ ba hành tinh trở lên. */
  stelliums: { sign: number; bodies: PlanetId[] }[];
  /** Không biết giờ sinh mà Mặt Trăng đổi cung trong ngày. */
  moonUncertain: { from: number; to: number } | null;
  /** Mặt Trời cách ranh giới cung dưới 1°. */
  sunCusp: boolean;
  warnings: string[];
}

const signOf = (lon: number) => Math.floor(norm360(lon) / 30);

/** JD (UT) của giờ đồng hồ tại múi giờ `tz`. */
function jdOf(y: number, m: number, d: number, h: number, min: number, tz: string): number {
  const offset = localOffsetMinutes({ year: y, month: m, day: d, hour: h, minute: min }, tz);
  return toJdn(y, m, d) - 0.5 + (h * 60 + min - offset) / 1440;
}

export function computeNatal(input: AstroInput): NatalChart {
  const warnings: string[] = [];
  const place = input.placeId ? placeById(input.placeId) ?? null : null;
  const tz = place?.tz ?? "Asia/Ho_Chi_Minh";
  const timeKnown = input.hour !== undefined;
  const h = input.hour ?? 12, min = timeKnown ? (input.minute ?? 0) : 0;
  const jd = jdOf(input.year, input.month, input.day, h, min, tz);

  const ang = timeKnown && place ? angles(jd, place.lat, place.lon) : null;
  const ascSign = ang ? signOf(ang.asc) : null;
  const houseOf = (lon: number) => (ascSign === null ? null : ((signOf(lon) - ascSign + 12) % 12) + 1);

  const bodies: Body[] = PLANET_IDS.map((id) => {
    const lon = longitude(id, jd), v = speed(id, jd);
    return { id, lon, sign: signOf(lon), deg: lon % 30, speed: v, retrograde: v < 0, house: houseOf(lon), dignity: dignity(id, signOf(lon)) };
  });
  const nodeLon = meanNode(jd);

  const aspects: Aspect[] = [];
  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) {
      const sep = Math.abs(norm360(bodies[i].lon - bodies[j].lon + 180) - 180);
      const lum = ["sun", "moon"].includes(bodies[i].id) || ["sun", "moon"].includes(bodies[j].id) ? 2 : 0;
      for (const type of Object.keys(ASPECT_ANGLE) as AspectType[]) {
        const orb = Math.abs(sep - ASPECT_ANGLE[type]);
        if (orb <= ORB[type] + lum) aspects.push({ a: bodies[i].id, b: bodies[j].id, type, orb });
      }
    }
  }
  aspects.sort((x, y) => x.orb - y.orb);

  const elements: NatalChart["elements"] = { fire: [], earth: [], air: [], water: [] };
  const modalities: NatalChart["modalities"] = { cardinal: [], fixed: [], mutable: [] };
  for (const b of bodies) {
    elements[SIGN_ELEMENT[b.sign]].push(b.id);
    modalities[SIGN_MODALITY[b.sign]].push(b.id);
  }
  const stelliums = Array.from({ length: 12 }, (_, s) => ({ sign: s, bodies: bodies.filter((b) => b.sign === s).map((b) => b.id) })).filter((x) => x.bodies.length >= 3);

  let moonUncertain: NatalChart["moonUncertain"] = null;
  if (!timeKnown) {
    const from = signOf(longitude("moon", jdOf(input.year, input.month, input.day, 0, 0, tz)));
    const to = signOf(longitude("moon", jdOf(input.year, input.month, input.day, 23, 59, tz)));
    if (from !== to) moonUncertain = { from, to };
  }
  const sun = bodies[0];
  const sunCusp = sun.deg < 1 || sun.deg > 29;
  if (!timeKnown) warnings.push("Không có giờ sinh nên vị trí được tính lúc 12 giờ trưa. Mặt Trăng có thể lệch tới khoảng 6–7°; không tính được cung mọc và các nhà.");
  else if (!place) warnings.push("Không rõ nơi sinh nên chưa tính được cung mọc và các nhà; giờ sinh được hiểu theo giờ Việt Nam.");
  const offset = localOffsetMinutes({ year: input.year, month: input.month, day: input.day, hour: h, minute: min }, tz);
  if (tz === "Asia/Ho_Chi_Minh" && offset !== 420 && timeKnown) {
    warnings.push(`Theo dữ liệu múi giờ lịch sử, đồng hồ ở Việt Nam (theo miền Nam) khi đó chạy theo UTC+${offset / 60}, Kim Tuyền Thanh đã quy đổi theo mốc này. Nếu sinh ở miền Bắc trước năm 1975, giờ đồng hồ có thể là UTC+7 và cung mọc sẽ lệch khoảng 15°.`);
  }

  const iso = new Date(Math.round((jd - 2440587.5) * 1440) * 60000).toISOString().slice(0, 16).replace("T", " ");
  return {
    engineVersion: ASTRO_ENGINE_VERSION, input, place, timeKnown, utc: iso, bodies,
    node: { lon: nodeLon, sign: signOf(nodeLon), deg: nodeLon % 30, house: houseOf(nodeLon) },
    angles: ang && ascSign !== null ? { ...ang, ascSign, mcSign: signOf(ang.mc), mcHouse: houseOf(ang.mc)! } : null,
    aspects, elements, modalities, stelliums, moonUncertain, sunCusp, warnings,
  };
}
