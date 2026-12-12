import {
  BRANCHES, BRANCH_ELEMENTS, ELEMENT_NAMES, STEMS, STEM_ELEMENTS, dayStemBranch, hourStemBranch, hourToBranch, mod, monthStemBranch, napAmOf, relate,
  yearStemBranch, type Element, type StemBranch,
} from "@/modules/lich/can-chi";
import { fromJdn, solarLongitude, toJdn } from "@/modules/lich/astronomy";
import { addDays, lunarToSolar, type SolarDate } from "@/modules/lich/lunar";
import { localOffsetMinutes, toUtc7 } from "@/modules/lich/time-zone";
import type { BirthInput } from "@/modules/tu-vi/domain/chart";
import {
  BAZI_ENGINE_VERSION, PILLAR_KEYS, PILLAR_NAMES, type BaziChart, type LuckPillar, type Pillar, type PillarKey, type Relation, type SeasonState,
  type ShenSha, type SolarTermMoment, type StrengthFactor, type StrengthVerdict,
} from "../domain/types";
import {
  BLADE, BREAKS, DIRECTIONAL, HARMS, HIDDEN_STEMS, JIE_NAMES, NOBLE, PROSPERITY, PUNISH_TRIPLES, RUDE_PUNISH, SCHOLAR, SELF_PUNISH, SIX_COMBOS,
  SEASON_NAMES, STEM_CLASHES, STEM_COMBOS, TRIPLE_COMBOS, branchGod, lifeStage, tenGod, trineStars, voidBranches,
} from "./tables";

const TROPICAL_YEAR = 365.2422;
const ELEMENTS: Element[] = ["moc", "hoa", "tho", "kim", "thuy"];
const zero = (): Record<Element, number> => ({ moc: 0, hoa: 0, tho: 0, kim: 0, thuy: 0 });

/** Thời điểm (JD, UT) Mặt Trời tới kinh độ `target`, tìm quanh `guess`. */
export function solarTermJd(target: number, guess: number): number {
  let jd = guess;
  for (let i = 0; i < 10; i++) {
    const diff = mod(target - solarLongitude(jd) + 180, 360) - 180;
    jd += (diff * TROPICAL_YEAR) / 360;
    if (Math.abs(diff) < 1e-7) break;
  }
  return jd;
}

/** Tiết (khởi đầu tháng) ngay trước và ngay sau thời điểm `jd`. */
export function surroundingJie(jd: number): { prev: { jd: number; lon: number }; next: { jd: number; lon: number } } {
  const lon = solarLongitude(jd);
  const target = mod(15 + 30 * Math.floor(mod(lon - 15, 360) / 30), 360);
  let prev = solarTermJd(target, jd - (mod(lon - target, 360) * TROPICAL_YEAR) / 360);
  if (prev > jd) prev = solarTermJd(mod(target - 30, 360), prev - 30.4);
  const prevLon = Math.round(solarLongitude(prev)) % 360;
  const nextLon = mod(prevLon + 30, 360);
  return { prev: { jd: prev, lon: prevLon }, next: { jd: solarTermJd(nextLon, prev + 30.4), lon: nextLon } };
}

const jdToIso = (jd: number) => new Date(Math.round((jd - 2440587.5) * 1440) * 60000).toISOString();
const term = (t: { jd: number; lon: number }): SolarTermMoment => ({ name: JIE_NAMES[t.lon], longitude: t.lon, utc: jdToIso(t.jd) });

function addMonths(d: SolarDate, months: number): SolarDate {
  const total = d.year * 12 + d.month - 1 + months;
  const year = Math.floor(total / 12), month = (total % 12) + 1;
  return { year, month, day: Math.min(d.day, new Date(Date.UTC(year, month, 0)).getUTCDate()) };
}

function seasonState(dm: Element, month: Element): SeasonState {
  switch (relate(month, dm)) {
    case "same": return "vuong";
    case "generates": return "tuong";
    case "generated-by": return "huu";
    case "controlled-by": return "tu";
    case "controls": return "tu-vong";
  }
}

export function computeBazi(input: BirthInput): BaziChart {
  const warnings: string[] = [];
  const solar =
    input.calendar === "solar" ? { year: input.year, month: input.month, day: input.day } : lunarToSolar({ year: input.year, month: input.month, day: input.day, isLeapMonth: input.isLeapMonth });
  const known = input.hourMode !== "unknown" && input.hour !== undefined;

  // ---- Thời điểm sinh
  let wall = { ...solar, hour: known ? input.hour! : 12, minute: known ? (input.minute ?? 0) : 0 };
  let offset: number;
  if (input.timeReference === "utc7") {
    wall = toUtc7(wall, input.timezone);
    offset = 420;
  } else {
    offset = localOffsetMinutes(wall, input.timezone);
    if (input.timezone === "Asia/Ho_Chi_Minh" && offset !== 420) {
      warnings.push(`Theo dữ liệu múi giờ lịch sử, đồng hồ nơi sinh khi đó chạy theo UTC${offset >= 0 ? "+" : ""}${offset / 60}. Thời điểm tiết khí đã được quy đổi đúng; trụ ngày và trụ giờ vẫn theo giờ đồng hồ bạn nhập.`);
    }
  }
  const jd = toJdn(wall.year, wall.month, wall.day) - 0.5 + (wall.hour * 60 + wall.minute - offset) / 1440;

  // ---- Năm và tháng theo tiết khí
  const { prev, next } = surroundingJie(jd);
  const monthIndex = mod(prev.lon - 315, 360) / 30; // 0 = tháng Dần
  const utc7Date = fromJdn(Math.floor(jd + 0.5 + 7 / 24));
  const baziYear = monthIndex >= 10 && utc7Date.month <= 2 ? utc7Date.year - 1 : utc7Date.year;
  const yearSB = yearStemBranch(baziYear);
  const monthSB = monthStemBranch(yearSB.stem, monthIndex + 1);

  const nearest = Math.min(jd - prev.jd, next.jd - jd) * 24;
  if (known && nearest < 2) {
    const t = jd - prev.jd < next.jd - jd ? prev : next;
    warnings.push(`Giờ sinh cách thời điểm ${JIE_NAMES[t.lon]} chưa tới ${nearest < 1 ? "một giờ" : "hai giờ"}. Nếu giờ ghi nhận lệch vài chục phút, trụ tháng${t.lon === 315 ? " và trụ năm" : ""} có thể đổi. Hãy đối chiếu giờ sinh thật kỹ.`);
  }
  if (!known) {
    const dayStart = jd - 0.5, dayEnd = jd + 0.5;
    if ((prev.jd > dayStart && prev.jd < dayEnd) || (next.jd > dayStart && next.jd < dayEnd)) {
      warnings.push("Ngày sinh trùng ngày giao tiết. Không có giờ sinh nên chưa chắc trụ tháng là trụ nào; hệ thống tạm tính theo 12 giờ trưa.");
    }
  }

  // ---- Ngày và giờ
  let dayDate: SolarDate = { year: wall.year, month: wall.month, day: wall.day };
  let hourSB: StemBranch | null = null;
  let clock: BaziChart["clock"];
  if (known) {
    clock = { hour: wall.hour, minute: wall.minute };
    const lateZi = wall.hour === 23;
    if (lateZi && input.ziRule === "next-day") dayDate = addDays(dayDate, 1);
    // Ở cả hai quy ước, can giờ Tý cuối ngày đều suy từ can của ngày hôm sau.
    const stemSource = lateZi ? dayStemBranch(addDays({ year: wall.year, month: wall.month, day: wall.day }, 1)) : dayStemBranch(dayDate);
    hourSB = hourStemBranch(stemSource.stem, hourToBranch(wall.hour));
    if (lateZi) {
      warnings.push(
        input.ziRule === "next-day"
          ? "Sinh từ 23:00 đến 23:59: trụ ngày tính sang ngày hôm sau. Có trường phái giữ trụ ngày cũ (gọi là giờ Tý đêm); bạn có thể đổi trong phần quy ước."
          : "Sinh từ 23:00 đến 23:59: giữ trụ ngày cũ, còn can giờ suy từ ngày hôm sau (giờ Tý đêm). Nhiều trường phái khác tính sang ngày hôm sau.",
      );
    }
  } else {
    warnings.push("Chưa có giờ sinh nên chỉ có ba trụ. Hệ thống không đoán giờ thay bạn; tuổi khởi vận có thể lệch tới khoảng bốn tháng.");
  }
  const daySB = dayStemBranch(dayDate);
  const dm = daySB.stem;
  const dmEl = STEM_ELEMENTS[dm];

  const voidOfDay = voidBranches(daySB.stem, daySB.branch);
  const mk = (key: PillarKey, sb: StemBranch | null): Pillar | null =>
    sb && {
      key, ...sb,
      stemGod: key === "day" ? null : tenGod(dm, sb.stem),
      hidden: HIDDEN_STEMS[sb.branch].map((stem, i) => ({ stem, tenGod: tenGod(dm, stem), weight: (["chinh", "trung", "du"] as const)[i] })),
      napAm: napAmOf(sb),
      stage: lifeStage(dm, sb.branch),
      selfStage: lifeStage(sb.stem, sb.branch),
      voidByDay: key !== "day" && voidOfDay.includes(sb.branch),
    };
  const pillars: BaziChart["pillars"] = { year: mk("year", yearSB), month: mk("month", monthSB), day: mk("day", daySB), hour: mk("hour", hourSB) };
  const present = PILLAR_KEYS.map((k) => pillars[k]).filter((p): p is Pillar => p !== null);

  // ---- Ngũ hành
  const visible = zero(), withHidden = zero();
  for (const p of present) {
    visible[STEM_ELEMENTS[p.stem]]++;
    visible[BRANCH_ELEMENTS[p.branch]]++;
    withHidden[STEM_ELEMENTS[p.stem]]++;
    for (const h of p.hidden) withHidden[STEM_ELEMENTS[h.stem]]++;
  }

  // ---- Sức mạnh Nhật chủ (ba tiêu chí cơ bản)
  const season = seasonState(dmEl, BRANCH_ELEMENTS[monthSB.branch]);
  const helps = (e: Element) => e === dmEl || relate(e, dmEl) === "generates";
  const roots = present.filter((p) => p.hidden.some((h) => STEM_ELEMENTS[h.stem] === dmEl));
  const others = [
    ...present.filter((p) => p.key !== "day").map((p) => STEM_ELEMENTS[p.stem]),
    ...present.map((p) => BRANCH_ELEMENTS[p.branch]),
  ];
  const helpers = others.filter(helps).length;
  const factors: StrengthFactor[] = [
    { id: "dac-lenh", ok: season === "vuong" || season === "tuong", detail: `Sinh tháng ${BRANCHES[monthSB.branch]} (hành ${ELEMENT_NAMES[BRANCH_ELEMENTS[monthSB.branch]]}), hành ${ELEMENT_NAMES[dmEl]} của Nhật chủ ở thế ${SEASON_NAMES[season]}.` },
    { id: "dac-dia", ok: roots.length > 0, detail: roots.length ? `Có gốc cùng hành trong địa chi trụ ${roots.map((p) => PILLAR_NAMES[p.key].toLowerCase()).join(", ")}.` : "Không có tàng can cùng hành trong các địa chi." },
    { id: "dac-the", ok: helpers * 2 > others.length, detail: `${helpers} trên ${others.length} chữ còn lại cùng hành hoặc sinh cho Nhật chủ.` },
  ];
  const score = (factors[0].ok ? 2 : 0) + (factors[1].ok ? 1 : 0) + (factors[2].ok ? 1 : 0);
  const verdict: StrengthVerdict = score >= 3 ? "vuong" : score <= 1 ? "nhuoc" : "can-bang";
  const groupOf = (rel: ReturnType<typeof relate>) => ELEMENTS.filter((e) => e !== dmEl && relate(dmEl, e) === rel);
  const strengthening = [dmEl, ...groupOf("generated-by")];
  const weakening = [...groupOf("generates"), ...groupOf("controls"), ...groupOf("controlled-by")];
  const strength = {
    factors, verdict,
    supportive: verdict === "vuong" ? weakening : verdict === "nhuoc" ? strengthening : [],
    draining: verdict === "vuong" ? strengthening : verdict === "nhuoc" ? weakening : [],
  };

  // ---- Hợp, xung, hình, hại
  const relations: Relation[] = [];
  const pairs = present.flatMap((a, i) => present.slice(i + 1).map((b) => [a, b] as const));
  const has = (list: [number, number, ...unknown[]][], x: number, y: number) => list.find(([a, b]) => (a === x && b === y) || (a === y && b === x));
  for (const [a, b] of pairs) {
    const ks: PillarKey[] = [a.key, b.key];
    const sc = has(STEM_COMBOS, a.stem, b.stem);
    if (sc) relations.push({ kind: "can-hop", pillars: ks, chars: [a.stem, b.stem], element: sc[2] as Element });
    if (has(STEM_CLASHES, a.stem, b.stem)) relations.push({ kind: "can-xung", pillars: ks, chars: [a.stem, b.stem] });
    const bc = [a.branch, b.branch];
    const six = has(SIX_COMBOS, a.branch, b.branch);
    if (six) relations.push({ kind: "luc-hop", pillars: ks, chars: bc, element: (six[2] as Element | null) ?? undefined });
    if (mod(a.branch - b.branch, 12) === 6) relations.push({ kind: "luc-xung", pillars: ks, chars: bc });
    if (has(HARMS, a.branch, b.branch)) relations.push({ kind: "luc-hai", pillars: ks, chars: bc });
    if (has(BREAKS, a.branch, b.branch)) relations.push({ kind: "tuong-pha", pillars: ks, chars: bc });
    if (has([RUDE_PUNISH], a.branch, b.branch)) relations.push({ kind: "vo-le-hinh", pillars: ks, chars: bc });
    if (a.branch === b.branch && SELF_PUNISH.includes(a.branch)) relations.push({ kind: "tu-hinh", pillars: ks, chars: bc });
    for (const [group, element] of TRIPLE_COMBOS) {
      // Bán hợp: hai chữ trong tam hợp, có chữ ở giữa (vượng địa).
      if (a.branch !== b.branch && group.includes(a.branch) && group.includes(b.branch) && bc.includes(group[1]) && !group.every((x) => present.some((p) => p.branch === x))) {
        relations.push({ kind: "ban-hop", pillars: ks, chars: bc, element });
      }
    }
  }
  const triple = (kind: Relation["kind"], groups: [number[], Element | undefined][]) => {
    for (const [group, element] of groups) {
      if (group.every((x) => present.some((p) => p.branch === x))) {
        relations.push({ kind, pillars: present.filter((p) => group.includes(p.branch)).map((p) => p.key), chars: group, element });
      }
    }
  };
  triple("tam-hop", TRIPLE_COMBOS);
  triple("tam-hoi", DIRECTIONAL);
  triple("tam-hinh", PUNISH_TRIPLES.map((g) => [g, undefined]));

  // ---- Thần sát
  const where = (branches: (number | null)[]) => present.filter((p) => branches.includes(p.branch)).map((p) => p.key);
  const shenSha: ShenSha[] = [];
  const add = (id: ShenSha["id"], ps: PillarKey[], basis: string) => {
    const uniq = [...new Set(ps)];
    if (uniq.length) shenSha.push({ id, pillars: PILLAR_KEYS.filter((k) => uniq.includes(k)), basis });
  };
  add("thien-at", [...where(NOBLE[dm]), ...where(NOBLE[yearSB.stem])], `Theo can ngày ${STEMS[dm]} và can năm ${STEMS[yearSB.stem]}`);
  add("van-xuong", where([SCHOLAR[dm]]), `Theo can ngày ${STEMS[dm]}`);
  add("loc-than", where([PROSPERITY[dm]]), `Theo can ngày ${STEMS[dm]}`);
  add("duong-nhan", where([BLADE[dm]]), `Theo can ngày ${STEMS[dm]}`);
  const ty = trineStars(yearSB.branch), td = trineStars(daySB.branch);
  const trineBasis = `Theo chi năm ${BRANCHES[yearSB.branch]} và chi ngày ${BRANCHES[daySB.branch]}`;
  add("dich-ma", where([ty.horse, td.horse]), trineBasis);
  add("dao-hoa", where([ty.peach, td.peach]), trineBasis);
  add("hoa-cai", where([ty.canopy, td.canopy]), trineBasis);
  add("khong-vong", present.filter((p) => p.voidByDay).map((p) => p.key), `Tuần của trụ ngày ${STEMS[dm]} ${BRANCHES[daySB.branch]} trống ${voidOfDay.map((b) => BRANCHES[b]).join(", ")}`);

  // ---- Đại vận: 3 ngày = 1 năm, 1 ngày = 4 tháng, 2 giờ = 10 ngày
  const forward = (yearSB.stem % 2 === 0) === (input.gender === "nam");
  let minutes = Math.floor(((forward ? next.jd - jd : jd - prev.jd) * 1440) + 1e-6);
  const years = Math.floor(minutes / 4320);
  minutes -= years * 4320;
  const months = Math.floor(minutes / 360);
  minutes -= months * 360;
  const days = Math.floor(minutes / 12);
  const startDate = addDays(addMonths({ year: solar.year + years, month: solar.month, day: solar.day }, months), days);
  const luckPillars: LuckPillar[] = Array.from({ length: 9 }, (_, i) => {
    const step = forward ? i + 1 : -(i + 1);
    const sb = { stem: mod(monthSB.stem + step, 10), branch: mod(monthSB.branch + step, 12) };
    return { index: i + 1, ...sb, stemGod: tenGod(dm, sb.stem), branchGod: branchGod(dm, sb.branch), stage: lifeStage(dm, sb.branch), startAge: years + 10 * i, startYear: startDate.year + 10 * i };
  });

  return {
    engineVersion: BAZI_ENGINE_VERSION,
    input,
    solar,
    dayDate,
    clock,
    baziYear,
    pillars,
    dayMaster: dm,
    terms: { previous: term(prev), next: term(next) },
    elements: { visible, withHidden },
    season,
    strength,
    relations,
    shenSha,
    luck: { forward, start: { years, months, days }, startDate, pillars: luckPillars },
    warnings,
  };
}

/** Lưu niên: can chi của năm dương lịch `year` (đổi tại Lập Xuân) và quan hệ với lá số. */
export function annualPillar(chart: BaziChart, year: number) {
  const sb = yearStemBranch(year);
  const day = chart.pillars.day!;
  const notes: string[] = [];
  for (const p of PILLAR_KEYS.map((k) => chart.pillars[k]).filter((x): x is Pillar => x !== null)) {
    const name = PILLAR_NAMES[p.key].toLowerCase();
    if (mod(p.branch - sb.branch, 12) === 6) notes.push(`xung chi trụ ${name}`);
    if (SIX_COMBOS.some(([a, b]) => (a === p.branch && b === sb.branch) || (a === sb.branch && b === p.branch))) notes.push(`lục hợp chi trụ ${name}`);
  }
  if (STEM_COMBOS.some(([a, b]) => (a === day.stem && b === sb.stem) || (a === sb.stem && b === day.stem))) notes.unshift("can năm hợp Nhật chủ");
  return { year, ...sb, stemGod: tenGod(chart.dayMaster, sb.stem), branchGod: branchGod(chart.dayMaster, sb.branch), stage: lifeStage(chart.dayMaster, sb.branch), notes };
}
