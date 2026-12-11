import type { BirthInput, Chart, DateInfo } from "../domain/chart";
import { PALACE_IDS, type PalaceId } from "../domain/palaces";
import { STARS, type StarGroup, type StarId } from "../domain/stars";
import { computeChart } from "../engine/compute-chart";
import { computeDateInfo } from "../engine/date-info";
import { interpretChart, palaceFindings } from "../interpretation/interpret";
import type { Finding, Report } from "../interpretation/types";
import { CATALOG, getEntry, isUsable, type KnowledgePolicy } from "../knowledge/catalog";
import type { ReviewStatus } from "../knowledge/types";

export interface StarInfo { name: string; group: StarGroup; text: string | null; status: ReviewStatus | null }
export interface PalaceDetail { meaning: string | null; findings: Finding[]; hidden: number }

/** Kết quả đầy đủ của một lần lập lá số; chính là snapshot được lưu vào Supabase. */
export interface Reading {
  kind: "chart";
  chart: Chart;
  report: Report;
  palaces: Record<PalaceId, PalaceDetail>;
  stars: Record<StarId, StarInfo>;
}
/** Khi chưa biết giờ sinh. */
export interface DateOnlyReading { kind: "date-only"; input: BirthInput; info: DateInfo }

export function buildReading(input: BirthInput, policy: KnowledgePolicy): Reading | DateOnlyReading {
  if (input.hourMode === "unknown") return { kind: "date-only", input, info: computeDateInfo(input) };

  const chart = computeChart(input);
  const starIds = new Set(chart.palaces.flatMap((p) => [...p.mainStars, ...p.minorStars, ...p.transforms.map((t) => t.id), ...Object.values(p.rings)]));
  const describe = (id: StarId): StarInfo => {
    const entry = CATALOG.get(`main.${id}`) ?? CATALOG.get(`minor.${id}`) ?? CATALOG.get(`transform.${id}`);
    const usable = entry && isUsable(entry.reviewStatus, policy);
    return { ...STARS[id], text: usable ? entry.interpretation : null, status: entry?.reviewStatus ?? null };
  };
  const detail = (id: PalaceId): PalaceDetail => {
    const all = palaceFindings(chart, id);
    const findings = all.filter((f) => isUsable(f.reviewStatus, policy));
    const about = getEntry(`palace.${id}`);
    return { meaning: isUsable(about.reviewStatus, policy) ? about.interpretation : null, findings, hidden: all.length - findings.length };
  };
  return {
    kind: "chart",
    chart,
    report: interpretChart(chart, policy),
    palaces: Object.fromEntries(PALACE_IDS.map((id) => [id, detail(id)])) as Record<PalaceId, PalaceDetail>,
    stars: Object.fromEntries([...starIds].map((id) => [id, describe(id)])),
  };
}

/** strict ở production trừ khi chủ dự án chủ động bật preview. */
export function knowledgePolicy(): KnowledgePolicy {
  const v = process.env.KNOWLEDGE_POLICY;
  if (v === "strict" || v === "preview") return v;
  return process.env.NODE_ENV === "production" ? "strict" : "preview";
}
