import { MAJOR_ASTRO, minorAstro } from "./correspondences";
import { MAJOR, ROMAN } from "./major";
import { MINOR, RANKS, SUITS, type SuitId } from "./minor";

export interface TarotCard {
  id: number;
  slug: string;
  name: string;
  en: string;
  arcana: "major" | "minor";
  /** Số La Mã (Ẩn chính) hoặc tên bậc (Ẩn phụ). */
  label: string;
  suit: SuitId | null;
  /** Bậc của lá Ẩn phụ: 0 = Át … 9 = 10, 10–13 = lá hoàng gia. Ẩn chính: null. */
  rank: number | null;
  icon: string;
  up: string;
  rev: string;
  upright: string;
  reversed: string;
  love: string;
  work: string;
  advice: string | null;
  /** Tương ứng chiêm tinh (hệ Golden Dawn); Át và lá hoàng gia không có. */
  astro: string | null;
}

/**
 * 78 lá theo thứ tự chuẩn (22 Ẩn chính, rồi Gậy, Cốc, Kiếm, Tiền từ Át tới Vua). Bản gọn dùng được ở mọi trang (kể cả thanh điều hướng);
 * nội dung chi tiết từng lá nằm ở ./details, chỉ trang cần mới tải.
 */
export const DECK: TarotCard[] = [
  ...MAJOR.map((m, i) => ({ id: i, slug: m.slug, name: m.name, en: m.en, arcana: "major" as const, label: ROMAN[i], suit: null, rank: null, icon: m.icon, up: m.up, rev: m.rev, upright: m.upright, reversed: m.reversed, love: m.love, work: m.work, advice: m.advice, astro: MAJOR_ASTRO[i] })),
  ...SUITS.flatMap((s, si) => RANKS.map((r, ri) => {
    const id = 22 + si * 14 + ri;
    const [up, rev, upright, reversed] = MINOR[s.id][ri];
    return {
      id, slug: `${r.id}-${s.id}`, name: `${r.name} ${s.name}`, en: `${r.en} of ${s.en}`, arcana: "minor" as const, label: r.name,
      suit: s.id, rank: ri, icon: s.icon, up, rev, upright, reversed, love: s.love, work: s.work, advice: null, astro: minorAstro(s.id, ri),
    };
  })),
];

export const cardBySlug = (slug: string) => DECK.find((c) => c.slug === slug);
