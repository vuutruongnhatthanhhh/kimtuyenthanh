import { BRANCHES, NAP_AM, STEMS, mod, napAmOf, yearStemBranch, type Element } from "@/modules/lich/can-chi";
import { solarToLunar, type SolarDate } from "@/modules/lich/lunar";
import { EAST_GROUP, KUA_ELEMENT, KUA_NAMES, isKimLau, kuaNumber, kuaStar, tamTaiBranches, type KuaStar } from "@/modules/tinh-duyen/engine/compute";

export const FENGSHUI_ENGINE_VERSION = "1.0.0";
export type Gender = "nam" | "nu";
export type DirectionId = "bac" | "dong-bac" | "dong" | "dong-nam" | "nam" | "tay-nam" | "tay" | "tay-bac";

/** Tám hướng theo Hậu Thiên bát quái; `kua` là số quẻ (Lạc Thư) của cung ấy, `angle` là độ ở giữa cung. */
export const DIRECTIONS: { id: DirectionId; name: string; short: string; kua: number; angle: number }[] = [
  { id: "bac", name: "Bắc", short: "B", kua: 1, angle: 0 },
  { id: "dong-bac", name: "Đông Bắc", short: "ĐB", kua: 8, angle: 45 },
  { id: "dong", name: "Đông", short: "Đ", kua: 3, angle: 90 },
  { id: "dong-nam", name: "Đông Nam", short: "ĐN", kua: 4, angle: 135 },
  { id: "nam", name: "Nam", short: "N", kua: 9, angle: 180 },
  { id: "tay-nam", name: "Tây Nam", short: "TN", kua: 2, angle: 225 },
  { id: "tay", name: "Tây", short: "T", kua: 7, angle: 270 },
  { id: "tay-bac", name: "Tây Bắc", short: "TB", kua: 6, angle: 315 },
];
export const directionById = (id: DirectionId) => DIRECTIONS.find((d) => d.id === id)!;
export const opposite = (id: DirectionId) => DIRECTIONS[(DIRECTIONS.findIndex((d) => d.id === id) + 4) % 8];

/** 24 sơn, bắt đầu từ Nhâm (337,5°), mỗi sơn 15°. */
export const MOUNTAINS = ["Nhâm", "Tý", "Quý", "Sửu", "Cấn", "Dần", "Giáp", "Mão", "Ất", "Thìn", "Tốn", "Tỵ", "Bính", "Ngọ", "Đinh", "Mùi", "Khôn", "Thân", "Canh", "Dậu", "Tân", "Tuất", "Càn", "Hợi"];

export interface DegreeReading { degree: number; direction: (typeof DIRECTIONS)[number]; mountain: string; mountainRange: [number, number]; nearBoundary: boolean }

/** Đổi số độ la bàn ra hướng và sơn. Cảnh báo khi cách ranh giới hai cung dưới 3°. */
export function readDegree(raw: number): DegreeReading {
  const degree = mod(raw, 360);
  const direction = DIRECTIONS[Math.floor(mod(degree + 22.5, 360) / 45)];
  const m = Math.floor(mod(degree - 337.5, 360) / 15);
  const start = mod(337.5 + m * 15, 360);
  const offset = mod(degree + 22.5, 45);
  return { degree, direction, mountain: MOUNTAINS[m], mountainRange: [start, mod(start + 15, 360)], nearBoundary: offset < 3 || offset > 42 };
}

export interface StarInfo { id: KuaStar; name: string; han: string; good: boolean; rank: number; meaning: string; suits: string }
export const STARS: StarInfo[] = [
  { id: "sinh-khi", name: "Sinh Khí", han: "生氣", good: true, rank: 1, meaning: "Hướng được coi là tốt nhất: sinh lực, sự hanh thông, thuận lợi cho việc làm ăn và phát triển.", suits: "Cửa chính, nơi làm việc, hướng ngồi khi làm việc." },
  { id: "thien-y", name: "Thiên Y", han: "天醫", good: true, rank: 2, meaning: "Gắn với sự an lành, nghỉ ngơi và quý nhân giúp đỡ.", suits: "Phòng ngủ, hướng đầu giường, bàn thờ." },
  { id: "dien-nien", name: "Diên Niên", han: "延年", good: true, rank: 3, meaning: "Gắn với sự hòa thuận và các mối quan hệ bền lâu trong gia đình.", suits: "Phòng ngủ vợ chồng, phòng khách, bàn ăn." },
  { id: "phuc-vi", name: "Phục Vị", han: "伏位", good: true, rank: 4, meaning: "Sự ổn định, bình yên, giúp tĩnh tâm và tập trung.", suits: "Bàn học, góc đọc sách, phòng thờ." },
  { id: "hoa-hai", name: "Họa Hại", han: "禍害", good: false, rank: 5, meaning: "Theo quan niệm gắn với những trục trặc nhỏ, lời qua tiếng lại.", suits: "Nhà vệ sinh, kho, chỗ đặt bếp." },
  { id: "luc-sat", name: "Lục Sát", han: "六煞", good: false, rank: 6, meaning: "Theo quan niệm gắn với sự xáo trộn, bất đồng trong quan hệ.", suits: "Nhà tắm, kho, chỗ đặt bếp." },
  { id: "ngu-quy", name: "Ngũ Quỷ", han: "五鬼", good: false, rank: 7, meaning: "Theo quan niệm gắn với hao tổn và những việc không suôn sẻ.", suits: "Chỗ đặt bếp, nhà vệ sinh, kho." },
  { id: "tuyet-menh", name: "Tuyệt Mệnh", han: "絕命", good: false, rank: 8, meaning: "Hướng được coi là kém nhất trong tám hướng; nên tránh cho cửa chính và giường ngủ.", suits: "Nhà vệ sinh, kho, chỗ đặt bếp." },
];
export const starById = (id: KuaStar) => STARS.find((s) => s.id === id)!;

/** Sao của từng hướng đối với một quái số. */
export const starsFor = (kua: number) => DIRECTIONS.map((d) => ({ direction: d, star: starById(kuaStar(kua, d.kua)) }));

export const isEastGroup = (kua: number) => EAST_GROUP.includes(kua);

export interface Person { gender: Gender; date: SolarDate }
export interface ElementColors { element: Element; own: string; support: string; avoid: string }

const COLOR: Record<Element, string> = { kim: "trắng, xám, ghi, bạc", moc: "xanh lá", thuy: "đen, xanh dương, xanh nước biển", hoa: "đỏ, hồng, cam, tím", tho: "vàng, nâu đất, be" };
export const GENERATED_BY: Record<Element, Element> = { kim: "tho", moc: "thuy", thuy: "kim", hoa: "moc", tho: "hoa" };
export const CONTROLLED_BY: Record<Element, Element> = { kim: "hoa", moc: "kim", thuy: "tho", hoa: "thuy", tho: "moc" };
export const elementColors = (e: Element): ElementColors => ({ element: e, own: COLOR[e], support: COLOR[GENERATED_BY[e]], avoid: COLOR[CONTROLLED_BY[e]] });

export const HOANG_OC = ["Nhất Cát", "Nhì Nghi", "Tam Địa Sát", "Tứ Tấn Tài", "Ngũ Thọ Tử", "Lục Hoang Ốc"];
export const HOANG_OC_GOOD = [true, true, false, true, false, false];
/** Cung Hoang Ốc theo tuổi mụ: tuổi chẵn chục đặt ở cung thứ (chục − 1), rồi đếm tiếp số lẻ. Dưới 10 tuổi không xét. */
export const hoangOcIndex = (tuoiMu: number) => (tuoiMu < 10 ? -1 : mod(Math.floor(tuoiMu / 10) - 1 + (tuoiMu % 10), 6));

export interface YearNote { year: number; canChi: string; tuoiMu: number; kimLau: boolean; hoangOc: number; tamTai: boolean }

/** Xét các năm làm nhà theo tục lệ Kim Lâu, Hoang Ốc, Tam Tai (năm âm lịch, tuổi mụ). */
export function buildYears(birthLunarYear: number, from: number, count: number): YearNote[] {
  const branch = yearStemBranch(birthLunarYear).branch;
  const tt = tamTaiBranches(branch);
  return Array.from({ length: count }, (_, i) => {
    const year = from + i;
    const sb = yearStemBranch(year);
    const tuoiMu = year - birthLunarYear + 1;
    return { year, canChi: `${STEMS[sb.stem]} ${BRANCHES[sb.branch]}`, tuoiMu, kimLau: isKimLau(tuoiMu), hoangOc: hoangOcIndex(tuoiMu), tamTai: tt.includes(sb.branch) };
  });
}

export interface FengShuiResult {
  person: Person;
  lunarYear: number;
  canChi: string;
  napAm: { name: string; element: Element };
  kua: number;
  kuaName: string;
  kuaElement: Element;
  east: boolean;
  stars: ReturnType<typeof starsFor>;
  colors: ElementColors;
  house: null | {
    facing: (typeof DIRECTIONS)[number];
    sitting: (typeof DIRECTIONS)[number];
    degree: DegreeReading | null;
    facingStar: StarInfo;
    houseKua: number;
    houseEast: boolean;
    groupMatch: boolean;
    houseStars: ReturnType<typeof starsFor>;
  };
  years: YearNote[];
}

export interface FengShuiInput { gender: Gender; date: SolarDate; facing?: DirectionId; degree?: number; fromYear: number }

export function computeFengShui(input: FengShuiInput): FengShuiResult {
  const lunar = solarToLunar(input.date);
  const sb = yearStemBranch(lunar.year);
  const kua = kuaNumber(lunar.year, input.gender);
  const napAm = napAmOf(sb);
  const degree = input.degree !== undefined ? readDegree(input.degree) : null;
  const facing = degree ? degree.direction : input.facing ? directionById(input.facing) : null;
  let house: FengShuiResult["house"] = null;
  if (facing) {
    const sitting = opposite(facing.id);
    house = {
      facing, sitting, degree, facingStar: starById(kuaStar(kua, facing.kua)),
      houseKua: sitting.kua, houseEast: isEastGroup(sitting.kua), groupMatch: isEastGroup(sitting.kua) === isEastGroup(kua),
      houseStars: starsFor(sitting.kua),
    };
  }
  return {
    person: { gender: input.gender, date: input.date }, lunarYear: lunar.year, canChi: `${STEMS[sb.stem]} ${BRANCHES[sb.branch]}`,
    napAm, kua, kuaName: KUA_NAMES[kua], kuaElement: KUA_ELEMENT[kua], east: isEastGroup(kua),
    stars: starsFor(kua), colors: elementColors(napAm.element), house, years: buildYears(lunar.year, input.fromYear, 10),
  };
}

export { KUA_NAMES, NAP_AM, kuaNumber };
