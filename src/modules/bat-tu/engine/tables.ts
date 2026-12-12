import { BRANCH_ELEMENTS, STEM_ELEMENTS, mod, relate, type Element } from "@/modules/lich/can-chi";
import type { LifeStage, SeasonState, TenGod } from "../domain/types";

export const SEASON_NAMES: Record<SeasonState, string> = { vuong: "Vượng", tuong: "Tướng", huu: "Hưu", tu: "Tù", "tu-vong": "Tử" };

/** Tàng can trong mười hai địa chi: khí chính, khí giữa, khí phụ. */
export const HIDDEN_STEMS: number[][] = [
  [9], // Tý: Quý
  [5, 9, 7], // Sửu: Kỷ Quý Tân
  [0, 2, 4], // Dần: Giáp Bính Mậu
  [1], // Mão: Ất
  [4, 1, 9], // Thìn: Mậu Ất Quý
  [2, 6, 4], // Tỵ: Bính Canh Mậu (có sách xếp Mậu trước Canh)
  [3, 5], // Ngọ: Đinh Kỷ
  [5, 3, 1], // Mùi: Kỷ Đinh Ất
  [6, 8, 4], // Thân: Canh Nhâm Mậu
  [7], // Dậu: Tân
  [4, 7, 3], // Tuất: Mậu Tân Đinh
  [8, 0], // Hợi: Nhâm Giáp
];

export const TEN_GOD_NAMES: Record<TenGod, string> = {
  "ty-kien": "Tỷ Kiên", "kiep-tai": "Kiếp Tài", "thuc-than": "Thực Thần", "thuong-quan": "Thương Quan", "thien-tai": "Thiên Tài",
  "chinh-tai": "Chính Tài", "that-sat": "Thất Sát", "chinh-quan": "Chính Quan", "thien-an": "Thiên Ấn", "chinh-an": "Chính Ấn",
};
export const TEN_GOD_SHORT: Record<TenGod, string> = {
  "ty-kien": "Tỷ", "kiep-tai": "Kiếp", "thuc-than": "Thực", "thuong-quan": "Thương", "thien-tai": "T.Tài",
  "chinh-tai": "C.Tài", "that-sat": "Sát", "chinh-quan": "Quan", "thien-an": "Kiêu", "chinh-an": "Ấn",
};

/** Thập thần của can `other` khi lấy can `dayMaster` làm gốc. */
export function tenGod(dayMaster: number, other: number): TenGod {
  const same = dayMaster % 2 === other % 2;
  switch (relate(STEM_ELEMENTS[dayMaster], STEM_ELEMENTS[other])) {
    case "same": return same ? "ty-kien" : "kiep-tai";
    case "generates": return same ? "thuc-than" : "thuong-quan";
    case "controls": return same ? "thien-tai" : "chinh-tai";
    case "controlled-by": return same ? "that-sat" : "chinh-quan";
    case "generated-by": return same ? "thien-an" : "chinh-an";
  }
}
/** Thập thần của địa chi lấy theo khí chính. */
export const branchGod = (dayMaster: number, branch: number) => tenGod(dayMaster, HIDDEN_STEMS[branch][0]);

/** Nhóm thập thần theo quan hệ ngũ hành với Nhật chủ. */
export const GOD_GROUP: Record<TenGod, "ty-kiep" | "thuc-thuong" | "tai" | "quan-sat" | "an"> = {
  "ty-kien": "ty-kiep", "kiep-tai": "ty-kiep", "thuc-than": "thuc-thuong", "thuong-quan": "thuc-thuong", "thien-tai": "tai", "chinh-tai": "tai",
  "that-sat": "quan-sat", "chinh-quan": "quan-sat", "thien-an": "an", "chinh-an": "an",
};

export const LIFE_STAGES: LifeStage[] = ["truong-sinh", "moc-duc", "quan-doi", "lam-quan", "de-vuong", "suy", "benh", "tu", "mo", "tuyet", "thai", "duong"];
export const LIFE_STAGE_NAMES: Record<LifeStage, string> = {
  "truong-sinh": "Trường Sinh", "moc-duc": "Mộc Dục", "quan-doi": "Quan Đới", "lam-quan": "Lâm Quan", "de-vuong": "Đế Vượng", suy: "Suy",
  benh: "Bệnh", tu: "Tử", mo: "Mộ", tuyet: "Tuyệt", thai: "Thai", duong: "Dưỡng",
};
/** Nơi Trường Sinh của mười can (Mậu theo Bính, Kỷ theo Đinh). Can dương đi thuận, can âm đi nghịch. */
const BIRTH_BRANCH = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];
export function lifeStage(stem: number, branch: number): LifeStage {
  const steps = stem % 2 === 0 ? branch - BIRTH_BRANCH[stem] : BIRTH_BRANCH[stem] - branch;
  return LIFE_STAGES[mod(steps, 12)];
}

/** Hai địa chi Không vong của tuần chứa can chi này. */
export const voidBranches = (stem: number, branch: number) => [mod(branch - stem + 10, 12), mod(branch - stem + 11, 12)];

// ---------------------------------------------------------------- Hợp, xung, hình, hại
/** Thiên can ngũ hợp và hành mà cặp hợp hướng tới. */
export const STEM_COMBOS: [number, number, Element][] = [[0, 5, "tho"], [1, 6, "kim"], [2, 7, "thuy"], [3, 8, "moc"], [4, 9, "hoa"]];
/** Thiên can tương xung (cách nhau sáu ngôi, cùng âm dương, khắc nhau). */
export const STEM_CLASHES: [number, number][] = [[0, 6], [1, 7], [2, 8], [3, 9]];
/** Lục hợp. Ngọ Mùi có sách nói hợp Hỏa, có sách nói hợp Thổ nên không gán hành. */
export const SIX_COMBOS: [number, number, Element | null][] = [[0, 1, "tho"], [2, 11, "moc"], [3, 10, "hoa"], [4, 9, "kim"], [5, 8, "thuy"], [6, 7, null]];
/** Tam hợp cục: [sinh, vượng, mộ]. */
export const TRIPLE_COMBOS: [number[], Element][] = [[[8, 0, 4], "thuy"], [[11, 3, 7], "moc"], [[2, 6, 10], "hoa"], [[5, 9, 1], "kim"]];
/** Tam hội phương. */
export const DIRECTIONAL: [number[], Element][] = [[[2, 3, 4], "moc"], [[5, 6, 7], "hoa"], [[8, 9, 10], "kim"], [[11, 0, 1], "thuy"]];
export const HARMS: [number, number][] = [[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]];
export const BREAKS: [number, number][] = [[0, 9], [6, 3], [8, 5], [2, 11], [4, 1], [10, 7]];
/** Dần Tỵ Thân: vô ân chi hình; Sửu Tuất Mùi: trì thế chi hình. */
export const PUNISH_TRIPLES: number[][] = [[2, 5, 8], [1, 10, 7]];
/** Tý Mão: vô lễ chi hình. */
export const RUDE_PUNISH: [number, number] = [0, 3];
export const SELF_PUNISH = [4, 6, 9, 11];

// ---------------------------------------------------------------- Thần sát
/** Thiên Ất quý nhân theo can: Giáp Mậu Canh ở Sửu Mùi, Ất Kỷ ở Tý Thân, Bính Đinh ở Hợi Dậu, Nhâm Quý ở Mão Tỵ, Tân ở Dần Ngọ. */
export const NOBLE: number[][] = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [2, 6], [3, 5], [3, 5]];
export const SCHOLAR = [5, 6, 8, 9, 8, 9, 11, 0, 2, 3];
/** Lộc thần: nơi Lâm Quan của can. */
export const PROSPERITY = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0];
/** Dương Nhận: chỉ tính cho can dương, nơi Đế Vượng. */
export const BLADE: (number | null)[] = [3, null, 6, null, 6, null, 9, null, 0, null];
/** Theo nhóm tam hợp của chi gốc: [Dịch Mã, Đào Hoa, Hoa Cái]. */
export function trineStars(branch: number): { horse: number; peach: number; canopy: number } {
  const group = branch % 4; // 0: Thân Tý Thìn, 1: Tỵ Dậu Sửu, 2: Dần Ngọ Tuất, 3: Hợi Mão Mùi
  return [
    { horse: 2, peach: 9, canopy: 4 },
    { horse: 11, peach: 6, canopy: 1 },
    { horse: 8, peach: 3, canopy: 10 },
    { horse: 5, peach: 0, canopy: 7 },
  ][group];
}

/** Ngũ hành của khí chính trong địa chi. */
export const branchElement = (b: number) => BRANCH_ELEMENTS[b];

/** Mười hai tiết (khởi đầu tháng Bát Tự), theo kinh độ Mặt Trời. Tháng Dần bắt đầu tại Lập Xuân 315°. */
export const JIE_NAMES: Record<number, string> = {
  315: "Lập Xuân", 345: "Kinh Trập", 15: "Thanh Minh", 45: "Lập Hạ", 75: "Mang Chủng", 105: "Tiểu Thử",
  135: "Lập Thu", 165: "Bạch Lộ", 195: "Hàn Lộ", 225: "Lập Đông", 255: "Đại Tuyết", 285: "Tiểu Hàn",
};
