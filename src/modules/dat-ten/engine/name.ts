import { napAmOf, nameOf, yearStemBranch, type Element } from "@/modules/lich/can-chi";
import { solarToLunar, type SolarDate } from "@/modules/lich/lunar";
import { GENERATED_BY } from "@/modules/phong-thuy/engine/bat-trach";
import { relationToMenh, type DigitRelation } from "@/modules/sim-so/engine/sim";
import { nameNumbers } from "@/modules/than-so-hoc/engine/compute";
import { NAME_WORDS, wordsFor, type Gender, type NameWord, type Tag } from "../data/names";

export const NAME_ENGINE_VERSION = "1.0.0";

export type Tone = "ngang" | "huyen" | "sac" | "hoi" | "nga" | "nang";
export const TONE_NAMES: Record<Tone, string> = { ngang: "ngang", huyen: "huyền", sac: "sắc", hoi: "hỏi", nga: "ngã", nang: "nặng" };
const TONE_MARKS: Record<string, Tone> = { "̀": "huyen", "́": "sac", "̉": "hoi", "̃": "nga", "̣": "nang" };

/** Thanh điệu của một âm tiết, dựa vào dấu thanh sau khi tách dấu (NFD). */
export function toneOf(syllable: string): Tone {
  for (const ch of syllable.normalize("NFD")) if (TONE_MARKS[ch]) return TONE_MARKS[ch];
  return "ngang";
}
/** Thanh bằng (ngang, huyền) hay thanh trắc (sắc, hỏi, ngã, nặng). */
export const isBang = (t: Tone) => t === "ngang" || t === "huyen";

/** Âm đầu (phụ âm đầu) của âm tiết; rỗng nếu bắt đầu bằng nguyên âm. */
export function initialOf(syllable: string): string {
  const s = syllable.toLowerCase().normalize("NFC");
  return /^(ngh|ng|nh|ch|gh|gi|kh|ph|th|tr|qu|[bcdđghklmnpqrstvx])/.exec(s)?.[1] ?? "";
}

const VI_WORD = /^[a-zA-ZÀ-ỹđĐ]+$/u;
const cap = (w: string) => w.charAt(0).toLocaleUpperCase("vi") + w.slice(1).toLocaleLowerCase("vi");

/** Tách họ tên thành các chữ, viết hoa chữ đầu. Trả null nếu có ký tự lạ hoặc số chữ ngoài 2–6. */
export function splitName(full: string): string[] | null {
  const words = full.normalize("NFC").trim().split(/\s+/).filter(Boolean);
  if (words.length < 2 || words.length > 6 || !words.every((w) => VI_WORD.test(w))) return null;
  return words.map(cap);
}

/** Bỏ dấu, dùng cho email, giấy tờ quốc tế. */
export const toAscii = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D");

export type Fit = "hop" | "trung-tinh" | "khac";
const fitOf = (r: DigitRelation): Fit => (r === "same" || r === "support" ? "hop" : r === "control" ? "khac" : "trung-tinh");

export interface WordInfo { word: string; part: "ho" | "dem" | "ten"; tone: Tone; entries: NameWord[]; fit: Fit | null }

export interface NameAnalysis {
  words: WordInfo[];
  /** Dãy B/T theo từng chữ. */
  tonePattern: ("B" | "T")[];
  toneMix: "xen-ke" | "co-ca-hai" | "toan-bang" | "toan-trac";
  sameInitial: boolean;
  ascii: string;
  initials: string;
  numbers: ReturnType<typeof nameNumbers>;
  menh: { canChi: string; napAm: { name: string; element: Element } } | null;
}

export function toneMixOf(p: ("B" | "T")[]): NameAnalysis["toneMix"] {
  if (p.every((x) => x === "B")) return "toan-bang";
  if (p.every((x) => x === "T")) return "toan-trac";
  return p.every((x, i) => i === 0 || x !== p[i - 1]) ? "xen-ke" : "co-ca-hai";
}

export function analyzeName(words: string[], birth?: SolarDate | null): NameAnalysis {
  const menh = birth ? (() => { const sb = yearStemBranch(solarToLunar(birth).year); return { canChi: nameOf(sb), napAm: napAmOf(sb) }; })() : null;
  const info: WordInfo[] = words.map((w, i) => {
    const part = i === 0 ? "ho" : i === words.length - 1 ? "ten" : "dem";
    const entries = part === "ho" ? [] : wordsFor(w);
    const els = [...new Set(entries.map((e) => e.element).filter((e): e is Element => e !== null))];
    const fit = menh && els.length === 1 ? fitOf(relationToMenh(menh.napAm.element, els[0])) : null;
    return { word: w, part, tone: toneOf(w), entries, fit };
  });
  const tonePattern = info.map((x) => (isBang(x.tone) ? "B" : "T") as "B" | "T");
  const inits = words.map(initialOf);
  return {
    words: info, tonePattern, toneMix: toneMixOf(tonePattern),
    sameInitial: words.length >= 3 && inits[0] !== "" && inits.every((x) => x === inits[0]),
    ascii: toAscii(words.join(" ")), initials: toAscii(words.map((w) => w[0]).join("")).toUpperCase(),
    numbers: nameNumbers(words.join(" ")), menh,
  };
}

export interface SuggestInput {
  surname: string;
  gender: "nam" | "nu";
  tags: Tag[];
  /** Hành mong muốn (thường là hành bản mệnh và hành sinh mệnh). Rỗng là không xét. */
  elements: Element[];
  /** Chữ đệm cố định; rỗng để Kim Tuyền Thanh gợi ý. */
  middle?: string;
}

export interface Suggestion {
  middle: NameWord | { word: string; han: null; meaning: null; element: null };
  given: NameWord;
  full: string;
  reasons: string[];
  toneMix: NameAnalysis["toneMix"];
}

const genderOk = (w: NameWord, g: "nam" | "nu") => w.gender === "ca-hai" || w.gender === g;

/** Hành gợi ý theo mệnh: bản mệnh và hành sinh ra mệnh. */
export const preferredElements = (menh: Element): Element[] => [menh, GENERATED_BY[menh]];

/**
 * Gợi ý tên, xếp theo: số ý nghĩa khớp, hành khớp, thanh điệu có cả bằng và trắc; cùng hạng thì theo bảng chữ cái.
 * Không ngẫu nhiên: cùng đầu vào luôn ra cùng danh sách. Mỗi tên chính xuất hiện tối đa hai lần, mỗi chữ đệm tối đa ba lần, để danh sách đa dạng.
 */
export function suggestNames(input: SuggestInput, limit = 60): Suggestion[] {
  const surname = input.surname.trim().split(/\s+/).map(cap).join(" ");
  const givens = NAME_WORDS.filter((w) => w.role !== "dem" && genderOk(w, input.gender));
  const fixedMiddle = input.middle?.trim() ? cap(input.middle.trim()) : null;
  const middles: Suggestion["middle"][] = fixedMiddle
    ? [wordsFor(fixedMiddle)[0] ?? { word: fixedMiddle, han: null, meaning: null, element: null }]
    : NAME_WORDS.filter((w) => w.role !== "ten" && genderOk(w, input.gender));
  const scored: (Suggestion & { rank: number[] })[] = [];
  for (const g of givens) {
    for (const m of middles) {
      if (m.word === g.word) continue;
      const words = [...surname.split(" "), m.word, g.word];
      const pattern = words.map((w) => (isBang(toneOf(w)) ? "B" : "T") as "B" | "T");
      const mix = toneMixOf(pattern);
      const inits = words.map(initialOf);
      if (inits[0] && inits.every((x) => x === inits[0])) continue;
      const tagHits = input.tags.filter((t) => g.tags.includes(t) || ("tags" in m && m.tags.includes(t)));
      const elHits = input.elements.length ? [g, m].filter((x) => x.element && input.elements.includes(x.element)).length : 0;
      if (input.tags.length && tagHits.length === 0) continue;
      const reasons: string[] = [];
      if (tagHits.length) reasons.push(`Ý nghĩa: ${g.meaning.toLowerCase()}${m.meaning ? `; ${m.meaning.toLowerCase()}` : ""}`);
      if (elHits) reasons.push(elHits === 2 ? "Cả chữ đệm và tên mang hành hợp mệnh" : `${g.element && input.elements.includes(g.element) ? "Tên" : "Chữ đệm"} mang hành hợp mệnh`);
      if (mix === "xen-ke" || mix === "co-ca-hai") reasons.push("Có cả thanh bằng và thanh trắc, đọc có nhịp");
      scored.push({ middle: m, given: g, full: words.join(" "), reasons, toneMix: mix, rank: [tagHits.length, elHits, mix === "xen-ke" ? 2 : mix === "co-ca-hai" ? 1 : 0] });
    }
  }
  scored.sort((a, b) => b.rank[0] - a.rank[0] || b.rank[1] - a.rank[1] || b.rank[2] - a.rank[2] || a.given.word.localeCompare(b.given.word, "vi") || a.middle.word.localeCompare(b.middle.word, "vi"));
  const perGiven = new Map<string, number>();
  const perMiddle = new Map<string, number>();
  const out: Suggestion[] = [];
  for (const s of scored) {
    const k = `${s.given.word}|${s.given.han}`;
    const mk = s.middle.word;
    if ((perGiven.get(k) ?? 0) >= 2 || (!fixedMiddle && (perMiddle.get(mk) ?? 0) >= 3)) continue;
    perGiven.set(k, (perGiven.get(k) ?? 0) + 1);
    perMiddle.set(mk, (perMiddle.get(mk) ?? 0) + 1);
    out.push({ middle: s.middle, given: s.given, full: s.full, reasons: s.reasons, toneMix: s.toneMix });
    if (out.length >= limit) break;
  }
  return out;
}

export type { Gender };
