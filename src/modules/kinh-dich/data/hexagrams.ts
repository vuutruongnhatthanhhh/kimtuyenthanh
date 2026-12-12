import { TEXTS_1 } from "./texts-1";
import { TEXTS_2 } from "./texts-2";
import { trigramById, type TrigramId } from "./trigrams";
import type { HexText } from "./types";

/** 64 quẻ theo thứ tự Văn Vương: [chữ Hán, tên quẻ, thượng quái, hạ quái]. */
const KING_WEN: [string, string, TrigramId, TrigramId][] = [
  ["乾", "Càn", "qian", "qian"], ["坤", "Khôn", "kun", "kun"], ["屯", "Truân", "kan", "zhen"], ["蒙", "Mông", "gen", "kan"],
  ["需", "Nhu", "kan", "qian"], ["訟", "Tụng", "qian", "kan"], ["師", "Sư", "kun", "kan"], ["比", "Tỷ", "kan", "kun"],
  ["小畜", "Tiểu Súc", "xun", "qian"], ["履", "Lý", "qian", "dui"], ["泰", "Thái", "kun", "qian"], ["否", "Bĩ", "qian", "kun"],
  ["同人", "Đồng Nhân", "qian", "li"], ["大有", "Đại Hữu", "li", "qian"], ["謙", "Khiêm", "kun", "gen"], ["豫", "Dự", "zhen", "kun"],
  ["隨", "Tùy", "dui", "zhen"], ["蠱", "Cổ", "gen", "xun"], ["臨", "Lâm", "kun", "dui"], ["觀", "Quan", "xun", "kun"],
  ["噬嗑", "Phệ Hạp", "li", "zhen"], ["賁", "Bí", "gen", "li"], ["剝", "Bác", "gen", "kun"], ["復", "Phục", "kun", "zhen"],
  ["無妄", "Vô Vọng", "qian", "zhen"], ["大畜", "Đại Súc", "gen", "qian"], ["頤", "Di", "gen", "zhen"], ["大過", "Đại Quá", "dui", "xun"],
  ["坎", "Khảm", "kan", "kan"], ["離", "Ly", "li", "li"], ["咸", "Hàm", "dui", "gen"], ["恆", "Hằng", "zhen", "xun"],
  ["遯", "Độn", "qian", "gen"], ["大壯", "Đại Tráng", "zhen", "qian"], ["晉", "Tấn", "li", "kun"], ["明夷", "Minh Di", "kun", "li"],
  ["家人", "Gia Nhân", "xun", "li"], ["睽", "Khuê", "li", "dui"], ["蹇", "Kiển", "kan", "gen"], ["解", "Giải", "zhen", "kan"],
  ["損", "Tổn", "gen", "dui"], ["益", "Ích", "xun", "zhen"], ["夬", "Quải", "dui", "qian"], ["姤", "Cấu", "qian", "xun"],
  ["萃", "Tụy", "dui", "kun"], ["升", "Thăng", "kun", "xun"], ["困", "Khốn", "dui", "kan"], ["井", "Tỉnh", "kan", "xun"],
  ["革", "Cách", "dui", "li"], ["鼎", "Đỉnh", "li", "xun"], ["震", "Chấn", "zhen", "zhen"], ["艮", "Cấn", "gen", "gen"],
  ["漸", "Tiệm", "xun", "gen"], ["歸妹", "Quy Muội", "zhen", "dui"], ["豐", "Phong", "zhen", "li"], ["旅", "Lữ", "li", "gen"],
  ["巽", "Tốn", "xun", "xun"], ["兌", "Đoài", "dui", "dui"], ["渙", "Hoán", "xun", "kan"], ["節", "Tiết", "kan", "dui"],
  ["中孚", "Trung Phu", "xun", "dui"], ["小過", "Tiểu Quá", "zhen", "gen"], ["既濟", "Ký Tế", "kan", "li"], ["未濟", "Vị Tế", "li", "kan"],
];

/** Tên ghép theo tượng: quẻ thuần gọi "Thuần X", quẻ khác gọi "<tượng trên> <tượng dưới> <tên>". */
const IMAGE_WORD: Record<TrigramId, string> = { qian: "Thiên", dui: "Trạch", li: "Hỏa", zhen: "Lôi", xun: "Phong", kan: "Thủy", gen: "Sơn", kun: "Địa" };

export interface Hexagram extends HexText {
  /** Số thứ tự Văn Vương, 1–64. */
  n: number;
  slug: string;
  name: string;
  fullName: string;
  han: string;
  upper: TrigramId;
  lower: TrigramId;
  /** Sáu hào, bit 0 là hào Sơ (dưới cùng); 1 là dương. */
  bits: number;
}

const slugify = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const TEXTS = [...TEXTS_1, ...TEXTS_2];

export const HEXAGRAMS: Hexagram[] = KING_WEN.map(([han, name, upper, lower], i) => {
  const fullName = upper === lower ? `Thuần ${name}` : `${IMAGE_WORD[upper]} ${IMAGE_WORD[lower]} ${name}`;
  return {
    n: i + 1, slug: `${i + 1}-${slugify(fullName)}`, name, fullName, han, upper, lower,
    bits: (trigramById(upper).bits << 3) | trigramById(lower).bits,
    ...TEXTS[i],
  };
});

const BY_BITS = new Map(HEXAGRAMS.map((h) => [h.bits, h]));
export const hexagramByBits = (bits: number) => BY_BITS.get(bits & 63)!;
export const hexagramBySlug = (slug: string) => HEXAGRAMS.find((h) => h.slug === slug);

/** Tên hào theo truyền thống: Sơ Cửu, Lục Nhị, ..., Thượng Lục. pos 0–5 từ dưới lên. */
export function lineName(pos: number, yang: boolean): string {
  const kind = yang ? "Cửu" : "Lục";
  if (pos === 0) return `Sơ ${kind}`;
  if (pos === 5) return `Thượng ${kind}`;
  return `${kind} ${["", "Nhị", "Tam", "Tứ", "Ngũ"][pos]}`;
}

export const isYang = (bits: number, pos: number) => ((bits >> pos) & 1) === 1;

/** Hỗ quẻ: hạ quái lấy hào 2–4, thượng quái lấy hào 3–5. */
export const nuclearBits = (bits: number) => (((bits >> 2) & 7) << 3) | ((bits >> 1) & 7);
/** Thác quẻ (quẻ đối): đảo âm dương cả sáu hào. */
export const complementBits = (bits: number) => ~bits & 63;
/** Tổng quẻ (quẻ ngược): lật quẻ từ trên xuống dưới. */
export function inverseBits(bits: number): number {
  let r = 0;
  for (let i = 0; i < 6; i++) if ((bits >> i) & 1) r |= 1 << (5 - i);
  return r;
}
