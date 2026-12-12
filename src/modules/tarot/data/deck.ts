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
  icon: string;
  up: string;
  rev: string;
  upright: string;
  reversed: string;
  love: string;
  work: string;
  advice: string | null;
}

/** 78 lá theo thứ tự chuẩn: 22 Ẩn chính, rồi Gậy, Cốc, Kiếm, Tiền từ Át tới Vua. */
export const DECK: TarotCard[] = [
  ...MAJOR.map((m, i) => ({ id: i, slug: m.slug, name: m.name, en: m.en, arcana: "major" as const, label: ROMAN[i], suit: null, icon: m.icon, up: m.up, rev: m.rev, upright: m.upright, reversed: m.reversed, love: m.love, work: m.work, advice: m.advice })),
  ...SUITS.flatMap((s, si) => RANKS.map((r, ri) => {
    const [up, rev, upright, reversed] = MINOR[s.id][ri];
    return {
      id: 22 + si * 14 + ri, slug: `${r.id}-${s.id}`, name: `${r.name} ${s.name}`, en: `${r.en} of ${s.en}`, arcana: "minor" as const, label: r.name,
      suit: s.id, icon: s.icon, up, rev, upright, reversed, love: s.love, work: s.work, advice: null,
    };
  })),
];

export const cardBySlug = (slug: string) => DECK.find((c) => c.slug === slug);
