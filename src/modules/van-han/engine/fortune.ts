import type { BaziChart, PillarKey, TenGod } from "@/modules/bat-tu/domain/types";
import { annualPillar, solarTermJd } from "@/modules/bat-tu/engine/compute";
import {
  BREAKS, HARMS, PUNISH_TRIPLES, RUDE_PUNISH, SELF_PUNISH, SIX_COMBOS, STEM_CLASHES, STEM_COMBOS, TRIPLE_COMBOS, tenGod, branchGod,
} from "@/modules/bat-tu/engine/tables";
import { fromJdn, toJdn } from "@/modules/lich/astronomy";
import { BRANCHES, BRANCH_ELEMENTS, ELEMENT_NAMES, STEMS, STEM_ELEMENTS, mod, monthStemBranch, napAmOf, yearStemBranch, type Element } from "@/modules/lich/can-chi";
import { personalYear } from "@/modules/than-so-hoc/engine/compute";
import { AREA_IDS, type AreaId } from "../config";
import { GOD_YEAR } from "../knowledge/gods";
import { RELATION_TEXT, STEM_RELATION_TEXT, TAI_TUE_TEXT, type BranchRelation, type TaiTueKind } from "../knowledge/relations";

export const clamp = (n: number, lo = 1, hi = 5) => Math.min(hi, Math.max(lo, n));

/** Quan hệ của địa chi `year` (năm hoặc tháng đang xem) với địa chi `other` (một trụ trong lá số). */
export function branchRelations(year: number, other: number): BranchRelation[] {
  const out: BranchRelation[] = [];
  if (mod(year - other, 12) === 6) out.push("xung");
  if (SIX_COMBOS.some(([a, b]) => (a === year && b === other) || (a === other && b === year))) out.push("luc-hop");
  if (year !== other && TRIPLE_COMBOS.some(([set]) => set.includes(year) && set.includes(other))) out.push("tam-hop");
  const punished = year === other ? SELF_PUNISH.includes(year) : PUNISH_TRIPLES.some((t) => t.includes(year) && t.includes(other)) || (RUDE_PUNISH.includes(year) && RUDE_PUNISH.includes(other));
  if (punished) out.push("hinh");
  if (HARMS.some(([a, b]) => (a === year && b === other) || (a === other && b === year))) out.push("hai");
  if (BREAKS.some(([a, b]) => (a === year && b === other) || (a === other && b === year))) out.push("pha");
  return out;
}

/** Tuổi (chi năm sinh) so với năm xem, theo cách gọi dân gian “phạm Thái Tuế”. */
export function taiTueOf(yearBranch: number, birthBranch: number): TaiTueKind | null {
  if (yearBranch === birthBranch) return "tri";
  const r = branchRelations(yearBranch, birthBranch);
  for (const k of ["xung", "hinh", "hai", "pha"] as const) if (r.includes(k)) return k;
  return null;
}

/** Điểm hợp của các hành đối với lá số: +1 mỗi hành nằm trong nhóm giúp cân bằng, −1 mỗi hành nằm trong nhóm nên tiết chế. */
export function elementFit(chart: BaziChart, els: Element[]) {
  let fit = 0;
  for (const e of els) {
    if (chart.strength.supportive.includes(e)) fit++;
    if (chart.strength.draining.includes(e)) fit--;
  }
  return fit;
}

const NEGATIVE: BranchRelation[] = ["xung", "hinh", "hai", "pha"];
const POSITIVE: BranchRelation[] = ["luc-hop", "tam-hop"];

export interface PillarRelation { pillar: PillarKey; branch: number; kind: BranchRelation; text: string }
export interface AreaReading { id: AreaId; score: number; text: string; advice: string }
export interface MonthReading {
  index: number;
  name: string;
  stem: number;
  branch: number;
  /** Ngày dương lịch bắt đầu tháng (theo tiết). */
  start: { day: number; month: number; year: number };
  god: TenGod;
  score: number;
  tone: "thuan" | "binh" | "than-trong";
  note: string;
}
const TONE_NOTE: Record<MonthReading["tone"], string> = {
  thuan: "Khí tháng nâng đỡ lá số của bạn, hợp để triển khai việc quan trọng.",
  binh: "Khí tháng không lệch hẳn về bên nào, kết quả tùy cách bạn dùng sức.",
  "than-trong": "Khí tháng làm lá số thêm nặng, nên giữ nhịp và tránh quyết định lớn.",
};
export const TONE_LABEL: Record<MonthReading["tone"], string> = { thuan: "Thuận", binh: "Bình ổn", "than-trong": "Thận trọng" };

export interface FortuneResult {
  year: number;
  stem: number;
  branch: number;
  name: string;
  napAm: string;
  stemElement: Element;
  branchElement: Element;
  stemGod: TenGod;
  branchGod: TenGod;
  /** −2…2: hành của năm giúp hay làm nặng lá số. */
  fit: number;
  fitText: string;
  overall: number;
  theme: string;
  tagline: string;
  stemRelation: { kind: "hop" | "xung"; text: string } | null;
  taiTue: { kind: TaiTueKind; text: string } | null;
  relations: PillarRelation[];
  areas: AreaReading[];
  personalYear: number;
  dos: string[];
  donts: string[];
  months: MonthReading[];
  bestMonths: number[];
  cautiousMonths: number[];
}

export const OVERALL_LABEL: Record<number, string> = {
  5: "Thuận lợi rõ rệt",
  4: "Khá thuận, có đà đi lên",
  3: "Bình ổn, cần chọn lọc",
  2: "Nhiều thử thách, nên giữ nhịp",
  1: "Năm cần thận trọng",
};

function fitText(year: { stem: number; branch: number }, fit: number, chart: BaziChart) {
  const s = ELEMENT_NAMES[STEM_ELEMENTS[year.stem]], b = ELEMENT_NAMES[BRANCH_ELEMENTS[year.branch]];
  const els = s === b ? s : `${s} và ${b}`;
  if (chart.strength.supportive.length === 0 && chart.strength.draining.length === 0) return `Năm mang hành ${els}. Lá số của bạn khá cân bằng nên hành của năm không làm nghiêng hẳn về bên nào; tác động chủ yếu đến từ vai trò của năm đối với Nhật chủ.`;
  if (fit >= 2) return `Năm mang hành ${els}, đều nằm trong nhóm hành giúp cân bằng lá số của bạn. Đây là điểm cộng lớn: bạn có thêm sức nâng đỡ để đón điều năm này mang đến.`;
  if (fit === 1) return `Năm mang hành ${els}, trong đó có hành giúp cân bằng lá số của bạn. Sức nâng đỡ có, nhưng không phải trọn vẹn.`;
  if (fit === 0) return `Năm mang hành ${els}. Hành này không nằm hẳn vào nhóm hỗ trợ hay tiêu hao của lá số bạn, nên năm có thể thuận hoặc nặng tùy cách bạn dùng sức.`;
  if (fit === -1) return `Năm mang hành ${els}, trong đó có hành nên tiết chế với lá số của bạn. Áp lực có thể nhỉnh hơn bình thường; hãy giữ nhịp và đừng nhận quá nhiều.`;
  return `Năm mang hành ${els}, đều nằm trong nhóm hành nên tiết chế với lá số của bạn. Đây là năm cần giữ sức và chọn lọc việc, đừng ôm đồm.`;
}

const MONTH_NAMES = ["Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu"];

/** Ngày dương lịch (giờ Việt Nam) Mặt Trời tới kinh độ của tiết mở tháng thứ `m` (1 = tháng Dần, từ Lập Xuân). */
export function monthStart(year: number, m: number) {
  const lon = mod(315 + 30 * (m - 1), 360);
  const jd = solarTermJd(lon, toJdn(year, 2, 4) - 0.5 + 30.44 * (m - 1));
  return fromJdn(Math.floor(jd + 0.5 + 7 / 24));
}

function readMonths(chart: BaziChart, year: number, stemOfYear: number): MonthReading[] {
  const day = chart.pillars.day!;
  return Array.from({ length: 12 }, (_, i) => {
    const m = i + 1;
    const sb = monthStemBranch(stemOfYear, m);
    const god = tenGod(chart.dayMaster, sb.stem);
    const fit = elementFit(chart, [STEM_ELEMENTS[sb.stem], BRANCH_ELEMENTS[sb.branch]]);
    const rel = branchRelations(sb.branch, day.branch);
    let score = 3 + (fit >= 1 ? 1 : fit <= -1 ? -1 : 0);
    let relNote = "";
    if (rel.some((r) => NEGATIVE.includes(r))) { score -= 1; relNote = " Chi tháng va chạm với chi ngày của bạn, dễ xáo động nơi ở hoặc quan hệ gần gũi."; }
    else if (rel.some((r) => POSITIVE.includes(r))) { score += 1; relNote = " Chi tháng hợp với chi ngày của bạn, quan hệ gần gũi thêm ấm."; }
    score = clamp(score);
    return {
      index: m,
      name: `${STEMS[sb.stem]} ${BRANCHES[sb.branch]}`,
      stem: sb.stem,
      branch: sb.branch,
      start: monthStart(year, m),
      god,
      score,
      tone: score >= 4 ? "thuan" : score <= 2 ? "than-trong" : "binh",
      note: `Chủ đề tháng: ${GOD_YEAR[god].month}. ${TONE_NOTE[score >= 4 ? "thuan" : score <= 2 ? "than-trong" : "binh"]}${relNote}`,
    };
  });
}

/** Vận hạn một năm dương lịch cho một lá số Bát Tự. Chỉ cần ngày sinh; có giờ sinh thì xét thêm trụ giờ. */
export function computeFortune(chart: BaziChart, year: number): FortuneResult {
  const sb = yearStemBranch(year);
  const annual = annualPillar(chart, year);
  const god = GOD_YEAR[annual.stemGod];
  const stemEl = STEM_ELEMENTS[sb.stem], branchEl = BRANCH_ELEMENTS[sb.branch];
  const fit = elementFit(chart, [stemEl, branchEl]);

  const relations: PillarRelation[] = [];
  for (const key of ["year", "month", "day", "hour"] as const) {
    const p = chart.pillars[key];
    if (!p) continue;
    for (const kind of branchRelations(sb.branch, p.branch)) relations.push({ pillar: key, branch: p.branch, kind, text: RELATION_TEXT[key][kind] });
  }

  const adj: Record<AreaId, number> = { "su-nghiep": 0, "tien-bac": 0, "tinh-cam": 0, "suc-khoe": 0 };
  const fitAdj = fit >= 1 ? 1 : fit <= -1 ? -1 : 0;
  for (const a of AREA_IDS) adj[a] += fitAdj;
  for (const r of relations) {
    const sign = NEGATIVE.includes(r.kind) ? -1 : 1;
    if (r.pillar === "month") adj["su-nghiep"] += sign;
    if (r.pillar === "day") { adj["tinh-cam"] += sign; if (sign < 0) adj["suc-khoe"] -= 1; }
    if (r.pillar === "year" && r.kind !== "luc-hop" && r.kind !== "tam-hop") adj["tien-bac"] += sign;
  }

  const day = chart.pillars.day!;
  let stemRelation: FortuneResult["stemRelation"] = null;
  if (STEM_COMBOS.some(([a, b]) => (a === day.stem && b === sb.stem) || (a === sb.stem && b === day.stem))) stemRelation = { kind: "hop", text: STEM_RELATION_TEXT.hop };
  else if (STEM_CLASHES.some(([a, b]) => (a === day.stem && b === sb.stem) || (a === sb.stem && b === day.stem))) { stemRelation = { kind: "xung", text: STEM_RELATION_TEXT.xung }; adj["suc-khoe"] -= 1; }

  const areas: AreaReading[] = AREA_IDS.map((id) => ({ id, score: clamp(god.areas[id].base + clamp(adj[id], -2, 2)), text: god.areas[id].text, advice: god.areas[id].advice }));
  const overall = clamp(Math.round(areas.reduce((s, a) => s + a.score, 0) / areas.length));

  const yearPillar = chart.pillars.year;
  const tt = yearPillar ? taiTueOf(sb.branch, yearPillar.branch) : null;

  const months = readMonths(chart, year, sb.stem);
  const ranked = [...months].sort((a, b) => b.score - a.score || a.index - b.index);
  const bestMonths = ranked.filter((m) => m.score >= 4).slice(0, 3).map((m) => m.index).sort((a, b) => a - b);
  const cautiousMonths = [...months].sort((a, b) => a.score - b.score || a.index - b.index).filter((m) => m.score <= 2).slice(0, 3).map((m) => m.index).sort((a, b) => a - b);

  const donts = [...god.donts];
  if (fit <= -1) donts.push("Nhận quá nhiều việc cùng lúc khi lịch đã đầy");
  const dos = [...god.dos];
  if (fit >= 1) dos.push("Tận dụng năm có sức nâng đỡ để bắt đầu việc bạn đã trì hoãn");

  return {
    year,
    stem: sb.stem,
    branch: sb.branch,
    name: `${STEMS[sb.stem]} ${BRANCHES[sb.branch]}`,
    napAm: napAmOf(sb).name,
    stemElement: stemEl,
    branchElement: branchEl,
    stemGod: annual.stemGod,
    branchGod: branchGod(chart.dayMaster, sb.branch),
    fit,
    fitText: fitText(sb, fit, chart),
    overall,
    theme: god.theme,
    tagline: god.tagline,
    stemRelation,
    taiTue: tt ? { kind: tt, text: TAI_TUE_TEXT[tt] } : null,
    relations,
    areas,
    personalYear: personalYear({ day: chart.solar.day, month: chart.solar.month, year: chart.solar.year }, year).value,
    dos: dos.slice(0, 4),
    donts: donts.slice(0, 4),
    months,
    bestMonths,
    cautiousMonths,
  };
}

export { MONTH_NAMES };
