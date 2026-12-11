import { KNOWLEDGE_VERSION, SCHOOL } from "../domain/chart";
import { PALACE_IDS, PALACE_NAMES, type PalaceId } from "../domain/palaces";
import { MAIN_STARS, starName } from "../domain/stars";
import { MAIN_STAR_KNOWLEDGE } from "./main-stars";
import { FORMATIONS, MINOR_KNOWLEDGE, PAIRS, PALACE_KNOWLEDGE, THAN_CU, TRANSFORM_KNOWLEDGE, VOID_KNOWLEDGE } from "./others";
import type { KnowledgeEntry, ReviewStatus } from "./types";

/**
 * Kết quả thẩm định của chuyên gia, theo ID mục kiến thức.
 * Mặc định mọi nội dung luận giải là `pending_review`. Khi một mục đã được người có
 * chuyên môn đối chiếu với sách gốc, thêm vào đây, ví dụ "main.tu-vi@menh": "verified".
 */
export const REVIEWS: Record<string, ReviewStatus> = {};

const UPDATED_AT = "2026-12-11";

function entry(
  id: string, title: string, category: KnowledgeEntry["category"], interpretation: string, conditions: string,
  relatedStars: string[] = [], relatedPalaces: PalaceId[] = [],
): KnowledgeEntry {
  return {
    id, title, category, interpretation, conditions, relatedStars, relatedPalaces,
    school: SCHOOL, version: KNOWLEDGE_VERSION, sources: ["bien-soan"], reviewStatus: REVIEWS[id] ?? "pending_review", updatedAt: UPDATED_AT,
  };
}

const entries: KnowledgeEntry[] = [
  ...MAIN_STARS.flatMap((s) => [
    entry(`main.${s}`, starName(s), "main-star", MAIN_STAR_KNOWLEDGE[s].overview, `${starName(s)} có mặt trong cung đang xét`, [s]),
    ...PALACE_IDS.map((p) =>
      entry(`main.${s}@${p}`, `${starName(s)} tại cung ${PALACE_NAMES[p]}`, "main-star-in-palace", MAIN_STAR_KNOWLEDGE[s].inPalace[p], `${starName(s)} tọa thủ cung ${PALACE_NAMES[p]}`, [s], [p]),
    ),
  ]),
  ...Object.entries(PAIRS).map(([id, text]) => {
    const stars = id.split("+");
    return entry(`pair.${id}`, stars.map(starName).join(" – "), "combination", text, "Hai chính tinh đồng cung", stars);
  }),
  ...FORMATIONS.map((f) => entry(`formation.${f.id}`, f.name, "combination", f.text, `Ít nhất ${f.min} sao của nhóm hội trong tam phương tứ chính`, f.stars)),
  ...Object.entries(MINOR_KNOWLEDGE).map(([id, k]) => entry(`minor.${id}`, starName(id), "minor-star", k.text, `${starName(id)} có mặt trong cung đang xét`, [id])),
  ...Object.entries(TRANSFORM_KNOWLEDGE).map(([id, k]) => entry(`transform.${id}`, starName(id), "transform", k.text, "Theo can năm sinh", [id])),
  ...PALACE_IDS.map((p) => entry(`palace.${p}`, `Cung ${PALACE_NAMES[p]}`, "palace", PALACE_KNOWLEDGE[p].meaning, "Luôn áp dụng", [], [p])),
  ...Object.entries(THAN_CU).map(([p, text]) => entry(`than.${p}`, `Thân cư ${PALACE_NAMES[p as PalaceId]}`, "relation", text, "Vị trí cung Thân", [], [p as PalaceId])),
  entry("void.tuan", "Tuần", "void", VOID_KNOWLEDGE.tuan, "Cung có Tuần"),
  entry("void.triet", "Triệt", "void", VOID_KNOWLEDGE.triet, "Cung có Triệt"),
];

export const CATALOG: ReadonlyMap<string, KnowledgeEntry> = new Map(entries.map((e) => [e.id, e]));

export function getEntry(id: string): KnowledgeEntry {
  const e = CATALOG.get(id);
  if (!e) throw new Error(`Thiếu mục kiến thức: ${id}`);
  return e;
}

/** strict: chỉ dùng nội dung đã thẩm định. preview: dùng cả nội dung chờ thẩm định, có gắn nhãn. */
export type KnowledgePolicy = "strict" | "preview";
export const isUsable = (status: ReviewStatus, policy: KnowledgePolicy) =>
  status === "verified" || (policy === "preview" && status === "pending_review");
