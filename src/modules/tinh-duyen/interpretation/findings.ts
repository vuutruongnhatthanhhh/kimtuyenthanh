import { DAY_MASTERS } from "@/modules/bat-tu/knowledge/day-masters";
import { BRANCHES, ELEMENT_NAMES, STEMS, STEM_ELEMENTS } from "@/modules/lich/can-chi";
import { KUA_NAMES, stemComboElement, type BranchRelation, type Compatibility } from "../engine/compute";
import {
  BRANCH_REL_TEXT, KUA_GROUP_TEXT, KUA_STAR_TEXT, LP_GROUP_NAMES, LP_GROUP_TEXT, NONE_BRANCH_TEXT, STEM_REL_TEXT, TALK_PROMPTS,
  elementRelText, personalYearPairText, type Tone,
} from "../knowledge/texts";

export type Area = "tuoi" | "cung-phi" | "bat-tu" | "so-hoc";
export interface Finding { area: Area; tone: Tone; title: string; text: string; basis: string }

function branchFindings(rels: BranchRelation[], area: Area, which: "year" | "day", basis: string): Finding[] {
  if (rels.length === 0) return [{ area, tone: "trung-tinh", title: which === "year" ? "Hai tuổi bình hòa" : "Cung phối ngẫu trung tính", text: NONE_BRANCH_TEXT[which], basis }];
  return rels.map((r) => ({ area, tone: BRANCH_REL_TEXT[r].tone, title: `${which === "year" ? "Tuổi" : "Địa chi ngày"}: ${BRANCH_REL_TEXT[r].name}`, text: BRANCH_REL_TEXT[r][which], basis }));
}

/** Liệt kê mọi quan hệ tìm được, giữ thứ tự: tuổi, cung phi, Bát Tự, Thần số học. */
export function buildFindings(c: Compatibility): Finding[] {
  const [a, b] = c.people;
  const out: Finding[] = [];
  const yearBasis = `${a.label}: ${STEMS[a.yearSB.stem]} ${BRANCHES[a.yearSB.branch]}; ${b.label}: ${STEMS[b.yearSB.stem]} ${BRANCHES[b.yearSB.branch]} (năm âm lịch).`;

  // ---- Xem tuổi
  const na = elementRelText(c.napAm, a.label, b.label, ELEMENT_NAMES[a.napAm.element], ELEMENT_NAMES[b.napAm.element]);
  out.push({ area: "tuoi", tone: na.tone, title: `Mệnh nạp âm: ${na.name}`, text: na.text, basis: `${a.label}: ${a.napAm.name}; ${b.label}: ${b.napAm.name}.` });
  if (c.yearStem) out.push({ area: "tuoi", tone: STEM_REL_TEXT[c.yearStem].tone, title: `Can năm: ${STEM_REL_TEXT[c.yearStem].name}`, text: STEM_REL_TEXT[c.yearStem].year, basis: yearBasis });
  out.push(...branchFindings(c.yearBranch, "tuoi", "year", yearBasis));

  // ---- Cung phi
  const star = KUA_STAR_TEXT[c.kua.star];
  out.push({ area: "cung-phi", tone: star.tone, title: `Cung phi: ${star.name}`, text: star.text, basis: `${a.label} cung ${KUA_NAMES[a.kua]}, ${b.label} cung ${KUA_NAMES[b.kua]}.` });
  out.push({
    area: "cung-phi", tone: "trung-tinh",
    title: c.kua.group[0] === c.kua.group[1] ? `Cùng ${c.kua.group[0] === "dong" ? "Đông" : "Tây"} tứ mệnh` : "Khác nhóm Đông, Tây tứ mệnh",
    text: c.kua.group[0] === c.kua.group[1] ? KUA_GROUP_TEXT.same : KUA_GROUP_TEXT.diff,
    basis: "Đông tứ mệnh gồm Khảm, Ly, Chấn, Tốn; Tây tứ mệnh gồm Càn, Khôn, Cấn, Đoài.",
  });

  // ---- Bát Tự
  const sa = a.bazi.dayMaster, sb = b.bazi.dayMaster;
  const dmBasis = `Nhật chủ ${a.label}: ${STEMS[sa]} ${ELEMENT_NAMES[STEM_ELEMENTS[sa]]}; ${b.label}: ${STEMS[sb]} ${ELEMENT_NAMES[STEM_ELEMENTS[sb]]}.`;
  const de = elementRelText(c.dayElements, a.label, b.label, ELEMENT_NAMES[STEM_ELEMENTS[sa]], ELEMENT_NAMES[STEM_ELEMENTS[sb]]);
  out.push({ area: "bat-tu", tone: de.tone, title: `Nhật chủ: ${de.name}`, text: de.text, basis: dmBasis });
  if (c.dayStem) {
    const combo = c.dayStem === "hop" ? stemComboElement(sa, sb) : undefined;
    out.push({ area: "bat-tu", tone: STEM_REL_TEXT[c.dayStem].tone, title: `Nhật can: ${STEM_REL_TEXT[c.dayStem].name}`, text: STEM_REL_TEXT[c.dayStem].day, basis: `${STEMS[sa]} và ${STEMS[sb]}${combo ? ` hợp hóa ${ELEMENT_NAMES[combo]}` : ""}.` });
  }
  const da = a.bazi.pillars.day!, db = b.bazi.pillars.day!;
  out.push(...branchFindings(c.dayBranch, "bat-tu", "day", `Địa chi ngày (cung phối ngẫu): ${a.label} ${BRANCHES[da.branch]}, ${b.label} ${BRANCHES[db.branch]}.`));
  const [aGives, bGives] = c.complement;
  if (aGives.length || bGives.length) {
    const parts = [
      aGives.length ? `${a.label} có nhiều hành ${aGives.map((e) => ELEMENT_NAMES[e]).join(", ")}, đúng hành ${b.label} đang cần` : "",
      bGives.length ? `${b.label} có nhiều hành ${bGives.map((e) => ELEMENT_NAMES[e]).join(", ")}, đúng hành ${a.label} đang cần` : "",
    ].filter(Boolean);
    out.push({ area: "bat-tu", tone: "thuan", title: "Ngũ hành bổ trợ", text: `${parts.join("; ")}. Trong Bát Tự, người mang đến hành mình thiếu thường được cảm nhận là dễ chịu, cân bằng.`, basis: "So hành chiếm từ một phần tư số chữ trở lên (kể cả tàng can) của người này với nhóm hành hữu ích theo đánh giá vượng nhược của người kia." });
  }

  // ---- Thần số học
  const [ga, gb] = c.lifePathGroup.groups;
  out.push({
    area: "so-hoc", tone: c.lifePathGroup.same ? "thuan" : "trung-tinh",
    title: c.lifePathGroup.same ? "Số chủ đạo cùng nhóm" : "Số chủ đạo khác nhóm",
    text: c.lifePathGroup.same ? LP_GROUP_TEXT.same : LP_GROUP_TEXT.diff,
    basis: `${a.label} số ${a.lifePath.value} thuộc ${LP_GROUP_NAMES[ga]}; ${b.label} số ${b.lifePath.value} thuộc ${LP_GROUP_NAMES[gb]}.`,
  });
  out.push({
    area: "so-hoc", tone: "trung-tinh", title: `Năm cá nhân ${c.thisYear}`,
    text: personalYearPairText(c.personalYears[0].value, c.personalYears[1].value),
    basis: `${a.label}: năm ${c.personalYears[0].value}; ${b.label}: năm ${c.personalYears[1].value}.`,
  });
  return out;
}

export function talkPrompts(c: Compatibility, findings: Finding[]): string[] {
  const out = [...TALK_PROMPTS.base];
  if (findings.some((f) => /xung|hình|hại|phá/i.test(f.title))) out.push(TALK_PROMPTS.clash);
  if (c.napAm === "controls" || c.napAm === "controlled-by" || c.dayElements === "controls" || c.dayElements === "controlled-by") out.push(TALK_PROMPTS.control);
  if (!c.lifePathGroup.same) out.push(TALK_PROMPTS.diffGroup);
  if (c.personalYears[0].value !== c.personalYears[1].value) out.push(TALK_PROMPTS.diffYear);
  return out;
}

export const dayMasterText = (stem: number) => DAY_MASTERS[stem];
