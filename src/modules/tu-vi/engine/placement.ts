/** Các hàm an sao thuần túy. Cung được đánh số 0 = Tý … 11 = Hợi. Nguồn: xem rules/registry.ts. */
import { mod, napAmOf, type Element } from "@/modules/lich/can-chi";
import type { MainStarId, StarId } from "../domain/stars";

export const menhPosition = (month: number, hour: number) => mod(1 + month - hour, 12);
export const thanPosition = (month: number, hour: number) => mod(1 + month + hour, 12);
/** Can của cung theo ngũ hổ độn: cung Dần mang can tháng Giêng. */
export const palaceStem = (yearStem: number, branch: number) => mod(yearStem * 2 + 2 + mod(branch - 2, 12), 10);

const CUC: Record<Element, { number: number; name: string }> = {
  thuy: { number: 2, name: "Thủy nhị cục" },
  moc: { number: 3, name: "Mộc tam cục" },
  kim: { number: 4, name: "Kim tứ cục" },
  tho: { number: 5, name: "Thổ ngũ cục" },
  hoa: { number: 6, name: "Hỏa lục cục" },
};
export function cucOf(yearStem: number, menhBranch: number) {
  const { element } = napAmOf({ stem: palaceStem(yearStem, menhBranch), branch: menhBranch });
  return { ...CUC[element], element };
}

export function tuViPosition(cuc: number, day: number): number {
  const q = Math.ceil(day / cuc);
  const r = q * cuc - day;
  return mod(1 + q + (r % 2 === 0 ? r : -r), 12);
}

export function mainStars(cuc: number, day: number): Record<MainStarId, number> {
  const tv = tuViPosition(cuc, day);
  const tp = mod(4 - tv, 12);
  const at = (base: number, n: number) => mod(base + n, 12);
  return {
    "tu-vi": tv, "thien-co": at(tv, -1), "thai-duong": at(tv, -3), "vu-khuc": at(tv, -4), "thien-dong": at(tv, -5), "liem-trinh": at(tv, -8),
    "thien-phu": tp, "thai-am": at(tp, 1), "tham-lang": at(tp, 2), "cu-mon": at(tp, 3), "thien-tuong": at(tp, 4), "thien-luong": at(tp, 5),
    "that-sat": at(tp, 6), "pha-quan": at(tp, 10),
  };
}

// Tra theo can năm (Giáp … Quý)
const LOC_TON = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
const KHOI = [1, 0, 11, 11, 1, 0, 6, 6, 3, 3];
const VIET = [7, 8, 9, 9, 7, 8, 2, 2, 5, 5];
// Tra theo nhóm tam hợp của chi năm: Thân Tý Thìn, Tỵ Dậu Sửu, Dần Ngọ Tuất, Hợi Mão Mùi
const trine = (branch: number) => branch % 4;
const HOA_START = [2, 3, 1, 9];
const LINH_START = [10, 10, 3, 10];
const THIEN_MA = [2, 11, 8, 5];
const DAO_HOA = [9, 6, 3, 0];
const HOA_CAI = [4, 1, 10, 7];
// Tra theo chi năm
const CO_THAN = [2, 2, 5, 5, 5, 8, 8, 8, 11, 11, 11, 2];

export interface PlacementArgs {
  yearStem: number;
  yearBranch: number;
  month: number;
  day: number;
  hour: number;
  forward: boolean;
  menh: number;
  than: number;
}

export function minorStars(a: PlacementArgs): Record<StarId, number> {
  const { yearStem: s, yearBranch: b, month: m, day: d, hour: h } = a;
  const dir = a.forward ? 1 : -1;
  const loc = LOC_TON[s];
  const ta = 3 + m;
  const huu = 11 - m;
  const raw: Record<StarId, number> = {
    "ta-phu": ta, "huu-bat": huu, "van-xuong": 10 - h, "van-khuc": 4 + h,
    "thien-khoi": KHOI[s], "thien-viet": VIET[s], "loc-ton": loc, "thien-ma": THIEN_MA[trine(b)],
    "kinh-duong": loc + 1, "da-la": loc - 1,
    "hoa-tinh": HOA_START[trine(b)] + dir * h, "linh-tinh": LINH_START[trine(b)] - dir * h,
    "dia-kiep": 11 + h, "dia-khong": 11 - h,
    "dao-hoa": DAO_HOA[trine(b)], "hong-loan": 3 - b, "thien-hy": 9 - b,
    "thien-hinh": 8 + m, "thien-rieu": m, "thien-khong": b + 1,
    "co-than": CO_THAN[b], "qua-tu": CO_THAN[b] - 4,
    "long-tri": 4 + b, "phuong-cac": 10 - b, "thien-khoc": 6 - b, "thien-hu": 6 + b,
    "hoa-cai": HOA_CAI[trine(b)], "thien-duc": 9 + b, "nguyet-duc": 5 + b,
    "tam-thai": ta + d - 1, "bat-toa": huu - d + 1,
    "thai-phu": 6 + h, "phong-cao": 2 + h, "quoc-an": loc + 8, "duong-phu": loc + 5,
    "thien-tai": a.menh + b, "thien-tho": a.than + b,
  };
  return Object.fromEntries(Object.entries(raw).map(([id, v]) => [id, mod(v, 12)]));
}

const THAI_TUE_RING = ["thai-tue", "thieu-duong", "tang-mon", "thieu-am", "quan-phu", "tu-phu", "tue-pha", "long-duc", "bach-ho", "phuc-duc-tinh", "dieu-khach", "truc-phu"];
const BAC_SI_RING = ["bac-si", "luc-si", "thanh-long", "tieu-hao", "tuong-quan", "tau-thu", "phi-liem", "hy-than", "benh-phu", "dai-hao", "phuc-binh", "quan-phu-bs"];
const TRANG_SINH_RING = ["ts-trang-sinh", "ts-moc-duc", "ts-quan-doi", "ts-lam-quan", "ts-de-vuong", "ts-suy", "ts-benh", "ts-tu", "ts-mo", "ts-tuyet", "ts-thai", "ts-duong"];
const TRANG_SINH_START: Record<number, number> = { 2: 8, 3: 11, 4: 5, 5: 8, 6: 2 };

export function ringsAt(yearStem: number, yearBranch: number, cuc: number, forward: boolean, branch: number) {
  const dir = forward ? 1 : -1;
  return {
    thaiTue: THAI_TUE_RING[mod(branch - yearBranch, 12)],
    bacSi: BAC_SI_RING[mod((branch - LOC_TON[yearStem]) * dir, 12)],
    trangSinh: TRANG_SINH_RING[mod((branch - TRANG_SINH_START[cuc]) * dir, 12)],
  };
}

/** [Lộc, Quyền, Khoa, Kỵ] theo can năm. */
export const TU_HOA: StarId[][] = [
  ["liem-trinh", "pha-quan", "vu-khuc", "thai-duong"],
  ["thien-co", "thien-luong", "tu-vi", "thai-am"],
  ["thien-dong", "thien-co", "van-xuong", "liem-trinh"],
  ["thai-am", "thien-dong", "thien-co", "cu-mon"],
  ["tham-lang", "thai-am", "huu-bat", "thien-co"],
  ["vu-khuc", "tham-lang", "thien-luong", "van-khuc"],
  ["thai-duong", "vu-khuc", "thai-am", "thien-dong"],
  ["cu-mon", "thai-duong", "van-khuc", "van-xuong"],
  ["thien-luong", "tu-vi", "ta-phu", "vu-khuc"],
  ["pha-quan", "cu-mon", "thai-am", "tham-lang"],
];

export const tuanPositions = (stem: number, branch: number) => [mod(branch - stem + 10, 12), mod(branch - stem + 11, 12)];
export const trietPositions = (stem: number) => [[8, 9], [6, 7], [4, 5], [2, 3], [0, 1]][stem % 5];
