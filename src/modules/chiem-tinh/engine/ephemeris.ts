/**
 * Vị trí biểu kiến địa tâm của Mặt Trời, Mặt Trăng và các hành tinh, theo hoàng đạo của ngày (tropical).
 * - Hành tinh: phần tử quỹ đạo Kepler gần đúng của JPL (E. M. Standish, "Keplerian Elements for Approximate
 *   Positions of the Major Planets", bảng 1, hiệu lực 1800–2050; sai số cỡ vài phút cung). Có hiệu chỉnh thời gian ánh sáng,
 *   tuế sai (J2000 → ngày), chương động và quang sai.
 * - Mặt Trời: dùng VSOP87 rút gọn sẵn có trong module lịch.
 * - Mặt Trăng: các số hạng chính của Meeus, "Astronomical Algorithms" ch. 47 (sai số cỡ 0,01°).
 * Không dùng mã nguồn bên ngoài.
 */
import { deltaT, solarLongitude } from "@/modules/lich/astronomy";

const RAD = Math.PI / 180;
export const norm360 = (x: number) => ((x % 360) + 360) % 360;
const sin = (d: number) => Math.sin(d * RAD);
const cos = (d: number) => Math.cos(d * RAD);

export type PlanetId = "sun" | "moon" | "mercury" | "venus" | "mars" | "jupiter" | "saturn" | "uranus" | "neptune" | "pluto";
export const PLANET_IDS: PlanetId[] = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn", "uranus", "neptune", "pluto"];

type Elements = [a: number, aDot: number, e: number, eDot: number, i: number, iDot: number, L: number, LDot: number, peri: number, periDot: number, node: number, nodeDot: number];
/** a (AU), e, I, L, ϖ, Ω (độ) và tốc độ mỗi thế kỷ, hệ hoàng đạo và xuân phân J2000. */
const KEPLER: Record<Exclude<PlanetId, "sun" | "moon"> | "earth", Elements> = {
  mercury: [0.38709927, 0.00000037, 0.20563593, 0.00001906, 7.00497902, -0.00594749, 252.2503235, 149472.67411175, 77.45779628, 0.16047689, 48.33076593, -0.12534081],
  venus: [0.72333566, 0.0000039, 0.00677672, -0.00004107, 3.39467605, -0.0007889, 181.9790995, 58517.81538729, 131.60246718, 0.00268329, 76.67984255, -0.27769418],
  earth: [1.00000261, 0.00000562, 0.01671123, -0.00004392, -0.00001531, -0.01294668, 100.46457166, 35999.37244981, 102.93768193, 0.32327364, 0, 0],
  mars: [1.52371034, 0.00001847, 0.0933941, 0.00007882, 1.84969142, -0.00813131, -4.55343205, 19140.30268499, -23.94362959, 0.44441088, 49.55953891, -0.29257343],
  jupiter: [5.202887, -0.00011607, 0.04838624, -0.00013253, 1.30439695, -0.00183714, 34.39644051, 3034.74612775, 14.72847983, 0.21252668, 100.47390909, 0.20469106],
  saturn: [9.53667594, -0.0012506, 0.05386179, -0.00050991, 2.48599187, 0.00193609, 49.95424423, 1222.49362201, 92.59887831, -0.41897216, 113.66242448, -0.28867794],
  uranus: [19.18916464, -0.00196176, 0.04725744, -0.00004397, 0.77263783, -0.00242939, 313.23810451, 428.48202785, 170.9542763, 0.40805281, 74.01692503, 0.04240589],
  neptune: [30.06992276, 0.00026291, 0.00859048, 0.00005105, 1.77004347, 0.00035372, -55.12002969, 218.45945325, 44.96476227, -0.32241464, 131.78422574, -0.00508664],
  pluto: [39.48211675, -0.00031596, 0.2488273, 0.0000517, 17.14001206, 0.00004818, 238.92903833, 145.20780515, 224.06891629, -0.04062942, 110.30393684, -0.01183482],
};

/** Toạ độ nhật tâm (AU), hoàng đạo J2000, tại T thế kỷ Julius kể từ J2000 (TT). */
function heliocentric(body: keyof typeof KEPLER, T: number): [number, number, number] {
  const k = KEPLER[body];
  const a = k[0] + k[1] * T, e = k[2] + k[3] * T, I = k[4] + k[5] * T, L = k[6] + k[7] * T, peri = k[8] + k[9] * T, node = k[10] + k[11] * T;
  const w = peri - node;
  const M = norm360(L - peri + 180) - 180;
  // Phương trình Kepler, lặp Newton (độ)
  const eDeg = e / RAD;
  let E = M + eDeg * sin(M);
  for (let n = 0; n < 8; n++) {
    const dM = M - (E - eDeg * sin(E));
    const dE = dM / (1 - e * cos(E));
    E += dE;
    if (Math.abs(dE) < 1e-9) break;
  }
  const xp = a * (cos(E) - e), yp = a * Math.sqrt(1 - e * e) * sin(E);
  const cw = cos(w), sw = sin(w), cO = cos(node), sO = sin(node), cI = cos(I), sI = sin(I);
  return [
    (cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp,
    (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp,
    sw * sI * xp + cw * sI * yp,
  ];
}

/** Chương động theo kinh độ và độ nghiêng (độ), dạng rút gọn Meeus ch. 22. */
export function nutation(T: number): { dPsi: number; dEps: number } {
  const omega = 125.04452 - 1934.136261 * T, Ls = 280.4665 + 36000.7698 * T, Lm = 218.3165 + 481267.8813 * T;
  return {
    dPsi: (-17.2 * sin(omega) - 1.32 * sin(2 * Ls) - 0.23 * sin(2 * Lm) + 0.21 * sin(2 * omega)) / 3600,
    dEps: (9.2 * cos(omega) + 0.57 * cos(2 * Ls) + 0.1 * cos(2 * Lm) - 0.09 * cos(2 * omega)) / 3600,
  };
}
/** Độ nghiêng hoàng đạo thật (độ). */
export function obliquity(T: number): number {
  return 23.43929111 - (46.815 * T + 0.00059 * T * T - 0.001813 * T ** 3) / 3600 + nutation(T).dEps;
}
/** Tuế sai tổng quát theo kinh độ từ J2000 tới ngày (độ). */
const precession = (T: number) => (5029.0966 * T + 1.11113 * T * T) / 3600;

const jdTT = (jdUt: number) => jdUt + deltaT(2000 + (jdUt - 2451545) / 365.25) / 86400;

function planetLongitude(body: Exclude<PlanetId, "sun" | "moon">, jdUt: number): number {
  const T0 = (jdTT(jdUt) - 2451545) / 36525;
  const earth = heliocentric("earth", T0);
  let tau = 0, g: [number, number, number] = [0, 0, 0];
  for (let n = 0; n < 3; n++) {
    const p = heliocentric(body, T0 - tau / 36525);
    g = [p[0] - earth[0], p[1] - earth[1], p[2] - earth[2]];
    tau = Math.hypot(...g) * 0.0057755183; // ngày ánh sáng đi 1 AU
  }
  const lonJ2000 = Math.atan2(g[1], g[0]) / RAD;
  // Quang sai hằng năm (Meeus 23.2, phần kinh độ, bỏ qua vĩ độ)
  const sunLon = norm360(Math.atan2(-earth[1], -earth[0]) / RAD);
  const aberr = (-20.49552 * cos(sunLon - lonJ2000)) / 3600;
  return norm360(lonJ2000 + precession(T0) + nutation(T0).dPsi + aberr);
}

/** Kinh độ biểu kiến của Mặt Trăng (độ), Meeus ch. 47, các số hạng có biên độ từ 0,002° trở lên. */
const MOON_TERMS: [number, number, number, number, number][] = [
  [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618], [0, 1, 0, 0, -185116], [0, 0, 0, 2, -114332],
  [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066], [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758], [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720],
  [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528], [0, 0, 1, -2, 10980], [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034],
  [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888], [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036],
  [2, 0, 2, 0, 3994], [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689], [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390],
  [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236], [0, 1, 2, 0, -2120], [0, 2, 0, 0, -2069],
];
export function moonLongitude(jdUt: number): number {
  const T = (jdTT(jdUt) - 2451545) / 36525;
  const Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T ** 3 / 538841;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T ** 3 / 545868;
  const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T * T;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T + T ** 3 / 69699;
  const F = 93.272095 + 483202.0175233 * T - 0.0036539 * T * T;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  let sum = 0;
  for (const [d, m, mp, f, c] of MOON_TERMS) sum += c * (Math.abs(m) === 2 ? E * E : m !== 0 ? E : 1) * sin(d * D + m * M + mp * Mp + f * F);
  sum += 3958 * sin(119.75 + 131.849 * T) + 1962 * sin(Lp - F) + 318 * sin(53.09 + 479264.29 * T);
  return norm360(Lp + sum / 1e6 + nutation(T).dPsi);
}

/** Nút Bắc trung bình của quỹ đạo Mặt Trăng (độ). */
export function meanNode(jdUt: number): number {
  const T = (jdTT(jdUt) - 2451545) / 36525;
  return norm360(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + T ** 3 / 467441);
}

export function longitude(body: PlanetId, jdUt: number): number {
  if (body === "sun") return solarLongitude(jdUt);
  if (body === "moon") return moonLongitude(jdUt);
  return planetLongitude(body, jdUt);
}

/** Tốc độ biểu kiến (độ/ngày); âm là nghịch hành. */
export function speed(body: PlanetId, jdUt: number): number {
  const d = norm360(longitude(body, jdUt + 0.5) - longitude(body, jdUt - 0.5) + 180) - 180;
  return d;
}

/** Giờ sao địa phương (độ). Meeus 12.4, cộng phương trình xuân phân. */
export function localSiderealTime(jdUt: number, lonEast: number): number {
  const T = (jdUt - 2451545) / 36525;
  const gmst = 280.46061837 + 360.98564736629 * (jdUt - 2451545) + 0.000387933 * T * T - T ** 3 / 38710000;
  const { dPsi } = nutation(T);
  return norm360(gmst + dPsi * cos(obliquity(T)) + lonEast);
}

/** Thiên đỉnh (MC) và cung mọc (ASC) theo hoàng kinh (độ). */
export function angles(jdUt: number, lat: number, lonEast: number): { asc: number; mc: number } {
  const T = (jdUt - 2451545) / 36525;
  const eps = obliquity(T);
  const th = localSiderealTime(jdUt, lonEast);
  const mc = norm360(Math.atan2(sin(th), cos(th) * cos(eps)) / RAD);
  const asc = norm360(Math.atan2(cos(th), -(sin(th) * cos(eps) + Math.tan(lat * RAD) * sin(eps))) / RAD);
  return { asc, mc };
}
