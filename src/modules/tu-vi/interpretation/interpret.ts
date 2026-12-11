import { ELEMENT_NAMES, relate, type ElementRelation } from "@/modules/lich/can-chi";
import { ENGINE_VERSION, KNOWLEDGE_VERSION, REPORT_VERSION, palaceOf, type Chart, type Palace } from "../domain/chart";
import { PALACE_NAMES, type PalaceId } from "../domain/palaces";
import { STARS, starName, type MainStarId } from "../domain/stars";
import { getEntry, isUsable, type KnowledgePolicy } from "../knowledge/catalog";
import { MAIN_STAR_KNOWLEDGE } from "../knowledge/main-stars";
import { FORMATIONS, MINOR_KNOWLEDGE, PAIRS, PALACE_KNOWLEDGE, TRANSFORM_KNOWLEDGE, type Tone } from "../knowledge/others";
import { SECTION_DEFS } from "./sections";
import type { Finding, Report, ReportSection } from "./types";

type Draft = Omit<Finding, "reviewStatus" | "basis"> & { palaces?: PalaceId[]; stars?: string[]; rules?: string[]; entries?: string[] };

/** Trạng thái của một nhận định là trạng thái thấp nhất trong các mục kiến thức nó dùng. */
function finding(d: Draft): Finding {
  const { palaces = [], stars = [], rules = [], entries = [], ...rest } = d;
  const used = entries.map(getEntry);
  return {
    ...rest,
    basis: { palaces, stars, rules, entries, sources: [...new Set(used.flatMap((e) => e.sources))] },
    reviewStatus: used.length > 0 && used.every((e) => e.reviewStatus === "verified") ? "verified" : "pending_review",
  };
}

const list = (ids: string[]) => ids.map(starName).join(", ");

/** Cung bản thân, hai cung tam hợp và cung xung chiếu. */
const fourCorners = (chart: Chart, p: Palace): Palace[] =>
  [p.id, ...p.relations.tamHop, p.relations.xungChieu].map((id) => palaceOf(chart, id));

/** Chính tinh của cung, hoặc của cung xung chiếu nếu vô chính diệu. */
const effectiveStars = (chart: Chart, id: PalaceId): MainStarId[] => {
  const p = palaceOf(chart, id);
  return p.mainStars.length ? p.mainStars : palaceOf(chart, p.relations.xungChieu).mainStars;
};

const GIAP_PAIRS: { stars: [string, string]; tone: Tone; text: string }[] = [
  { stars: ["ta-phu", "huu-bat"], tone: "support", text: "Tả Phù, Hữu Bật kẹp hai bên, biểu tượng của người hỗ trợ ở cả hai phía." },
  { stars: ["van-xuong", "van-khuc"], tone: "support", text: "Văn Xương, Văn Khúc kẹp hai bên, thêm sắc thái học vấn và tài nghệ." },
  { stars: ["thien-khoi", "thien-viet"], tone: "support", text: "Thiên Khôi, Thiên Việt kẹp hai bên, biểu tượng của sự nâng đỡ từ người đi trước." },
  { stars: ["kinh-duong", "da-la"], tone: "challenge", text: "Kình Dương, Đà La kẹp hai bên cung có Lộc Tồn, gợi cảm giác có mà phải giữ, dễ thận trọng quá mức." },
  { stars: ["dia-khong", "dia-kiep"], tone: "challenge", text: "Địa Không, Địa Kiếp kẹp hai bên, gợi cảm giác kế hoạch dễ bị thay đổi." },
];
const TONE_GROUPS: [Tone, string][] = [["support", "Yếu tố nâng đỡ"], ["challenge", "Yếu tố thử thách"], ["neutral", "Sắc thái đi kèm"]];

/** Toàn bộ nhận định cho một cung. */
export function palaceFindings(chart: Chart, id: PalaceId): Finding[] {
  const p = palaceOf(chart, id);
  const focus = PALACE_KNOWLEDGE[id].focus;
  const out: Finding[] = [];
  const add = (d: Draft) => out.push(finding({ palaces: [id], palace: id, ...d, id: `${id}.${d.id}` }));

  if (p.mainStars.length > 0) {
    for (const s of p.mainStars) {
      add({
        id: s, title: `${starName(s)} tọa thủ cung ${p.name}`, text: MAIN_STAR_KNOWLEDGE[s].inPalace[id], tone: "neutral",
        stars: [s], rules: ["star.tuvi", "star.thienphu"], entries: [`main.${s}@${id}`],
      });
    }
    const pair = p.mainStars.join("+");
    if (PAIRS[pair]) {
      add({ id: "pair", title: "Hai chính tinh đồng cung", text: PAIRS[pair], tone: "neutral", stars: p.mainStars, rules: ["star.tuvi", "star.thienphu"], entries: [`pair.${pair}`] });
    }
  } else {
    const opposite = palaceOf(chart, p.relations.xungChieu);
    const reflected = opposite.mainStars.map((s) => `${starName(s)} phản chiếu sang ${focus} những nét ${MAIN_STAR_KNOWLEDGE[s].keywords.join(", ")}.`).join(" ");
    add({
      id: "vo-chinh-dieu", title: `Cung ${p.name} vô chính diệu`, tone: "neutral",
      text: `Cung này không có chính tinh, theo truyền thống được xét qua cung xung chiếu là ${opposite.name}, nơi có ${list(opposite.mainStars)}. Tính chất vì vậy mềm và dễ chịu ảnh hưởng của hoàn cảnh hơn. ${reflected}`,
      palaces: [id, opposite.id], stars: opposite.mainStars, rules: ["rel.vochinhdieu"], entries: opposite.mainStars.map((s) => `main.${s}`),
    });
  }

  // Riêng Tật Ách chỉ dừng ở biểu tượng, không diễn giải các sao thử thách.
  if (id === "tat-ach") return out;

  for (const t of p.transforms) {
    const k = TRANSFORM_KNOWLEDGE[t.id];
    add({ id: t.id, title: `${starName(t.star)} ${starName(t.id)}`, text: `${k.text} Ở cung ${p.name}, điều này liên quan đến ${focus}.`, tone: k.tone, stars: [t.star, t.id], rules: ["star.tuhoa"], entries: [`transform.${t.id}`] });
  }

  const byTone = (tone: Tone) => p.minorStars.filter((s) => MINOR_KNOWLEDGE[s]?.tone === tone);
  for (const [tone, title] of TONE_GROUPS) {
    const stars = byTone(tone);
    if (stars.length === 0) continue;
    const usesHoaLinh = stars.some((s) => s === "hoa-tinh" || s === "linh-tinh");
    add({ id: `minor-${tone}`, title, text: stars.map((s) => MINOR_KNOWLEDGE[s].text).join(" "), tone, stars, rules: usesHoaLinh ? ["star.minor", "star.hoalinh"] : ["star.minor"], entries: stars.map((s) => `minor.${s}`) });
  }

  for (const v of ["tuan", "triet"] as const) {
    if (p[v]) add({ id: v, title: v === "tuan" ? "Tuần" : "Triệt", text: getEntry(`void.${v}`).interpretation, tone: "neutral", rules: ["star.tuantriet"], entries: [`void.${v}`] });
  }

  const [left, right] = p.relations.giap.map((g) => palaceOf(chart, g));
  for (const g of GIAP_PAIRS) {
    const [a, b] = g.stars;
    const has = (x: Palace, s: string) => x.minorStars.includes(s);
    if ((has(left, a) && has(right, b)) || (has(left, b) && has(right, a))) {
      add({ id: `giap-${a}`, title: "Thế giáp cung", text: g.text, tone: g.tone, palaces: [id, left.id, right.id], stars: [a, b], rules: ["star.minor"], entries: [`minor.${a}`, `minor.${b}`] });
    }
  }

  const transformIds = p.transforms.map((t) => t.id);
  const support = [...byTone("support"), ...transformIds.filter((t) => t === "hoa-loc" || t === "hoa-khoa")];
  const challenge = [...byTone("challenge"), ...transformIds.filter((t) => t === "hoa-ky")];
  if (support.length > 0 && challenge.length > 0) {
    const verdict =
      support.length > challenge.length
        ? "phần hỗ trợ nổi hơn, nhưng các điểm vướng vẫn cần được để tâm"
        : support.length < challenge.length
          ? "phần cần rèn luyện nổi hơn, còn các sao nâng đỡ là nguồn lực để dựa vào"
          : "hai phía cân nhau, nên cách hiểu phụ thuộc nhiều vào trải nghiệm thật của bạn";
    add({
      id: "hai-chieu", title: "Hai chiều cùng tồn tại", tone: "neutral",
      text: `Trong chuyện ${focus}, lá số có cả sao nâng đỡ (${list(support)}) lẫn sao thử thách (${list(challenge)}). Truyền thống không lấy một bên để xóa bên kia: ${verdict}.`,
      stars: [...support, ...challenge], rules: ["star.minor", "star.tuhoa"],
      entries: [...support, ...challenge].map((s) => (STARS[s].group === "tu-hoa" ? `transform.${s}` : `minor.${s}`)),
    });
  }
  return out;
}

/** Sao hội chiếu từ tam phương tứ chính. */
function convergence(chart: Chart, id: PalaceId): Finding[] {
  const p = palaceOf(chart, id);
  const corners = fourCorners(chart, p);
  const others = corners.slice(1);
  const main = others.flatMap((x) => x.mainStars);
  const palaces = corners.map((x) => x.id);
  const parts = others.map((x) => `${x.name} (${x.mainStars.length ? list(x.mainStars) : "vô chính diệu"})`).join(", ");
  const keywords = [...new Set(main.flatMap((s) => MAIN_STAR_KNOWLEDGE[s].keywords.slice(0, 2)))].slice(0, 6).join(", ");
  const transforms = others.flatMap((x) => x.transforms.map((t) => `${starName(t.id)} ở ${x.name}`)).join(", ");
  const out = [
    finding({
      id: `${id}.tam-phuong`, palace: id, title: "Tam phương tứ chính", tone: "neutral",
      text: [`Cung ${p.name} được nhìn cùng ${parts}.`, keywords && `Những nét hội về là ${keywords}.`, transforms && `Đáng chú ý có ${transforms}.`].filter(Boolean).join(" "),
      palaces, stars: main, rules: ["rel.tamphuong"], entries: main.map((s) => `main.${s}`),
    }),
  ];
  const all: string[] = [...p.mainStars, ...main];
  for (const f of FORMATIONS) {
    const hit = f.stars.filter((s) => all.includes(s));
    if (hit.length >= f.min) {
      out.push(finding({ id: `${id}.formation-${f.id}`, palace: id, title: `Nhóm ${f.name}`, text: f.text, tone: "neutral", palaces, stars: hit, rules: ["rel.tamphuong"], entries: [`formation.${f.id}`] }));
    }
  }
  return out;
}

const RELATION_TEXT: Record<ElementRelation, (menh: string, cuc: string) => string> = {
  same: (m) => `Mệnh và Cục cùng hành ${m}: truyền thống xem là bình hòa, con người và hoàn cảnh cùng một nhịp.`,
  "generated-by": (m, c) => `Cục ${c} sinh Mệnh ${m}: truyền thống xem là hoàn cảnh có khuynh hướng nuôi dưỡng con người.`,
  generates: (m, c) => `Mệnh ${m} sinh Cục ${c}: con người dốc sức cho hoàn cảnh, cho đi nhiều hơn nhận về.`,
  controls: (m, c) => `Mệnh ${m} khắc Cục ${c}: con người muốn làm chủ và thay đổi hoàn cảnh, phải bỏ công sức.`,
  "controlled-by": (m, c) => `Cục ${c} khắc Mệnh ${m}: hoàn cảnh tạo áp lực, cũng là lò rèn cho sự trưởng thành.`,
};

function overview(chart: Chart): Finding[] {
  const menh = palaceOf(chart, "menh");
  const thuan = (chart.menhBranch % 2 === 0) === (chart.polarity === "duong");
  const relation = RELATION_TEXT[relate(chart.napAm.element, chart.cuc.element)](ELEMENT_NAMES[chart.napAm.element], ELEMENT_NAMES[chart.cuc.element]);
  return [
    finding({
      id: "overview.menh-cuc", title: "Quan hệ Mệnh và Cục", tone: "neutral",
      text: `${relation} Ở đây Mệnh là ngũ hành nạp âm năm sinh (${chart.napAm.name}), còn Cục là ${chart.cuc.name}; hai khái niệm này khác nhau.`,
      palaces: ["menh"], rules: ["cal.napam", "palace.cuc"],
    }),
    finding({
      id: "overview.am-duong", title: thuan ? "Âm dương thuận lý" : "Âm dương nghịch lý", tone: "neutral",
      text: thuan
        ? `${chart.yinYangGender} có cung Mệnh đóng tại cung cùng tính âm dương với năm sinh. Sách gọi là thuận lý, gợi sự nhất quán giữa khí chất và cách hành động.`
        : `${chart.yinYangGender} có cung Mệnh đóng tại cung khác tính âm dương với năm sinh. Sách gọi là nghịch lý, gợi nhiều lần phải điều chỉnh giữa điều mình muốn và điều mình làm.`,
      palaces: ["menh"], rules: ["palace.menh", "cal.pillars"],
    }),
    finding({
      id: "overview.than", title: `Thân cư ${PALACE_NAMES[chart.thanPalace]}`, text: getEntry(`than.${chart.thanPalace}`).interpretation, tone: "neutral",
      palaces: [chart.thanPalace], rules: ["palace.than"], entries: [`than.${chart.thanPalace}`],
    }),
    ...menh.mainStars.map((s) =>
      finding({ id: `overview.${s}`, title: `${starName(s)}: ${MAIN_STAR_KNOWLEDGE[s].epithet}`, text: MAIN_STAR_KNOWLEDGE[s].overview, tone: "neutral", palaces: ["menh"], stars: [s], rules: ["star.tuvi", "star.thienphu"], entries: [`main.${s}`] }),
    ),
    ...convergence(chart, "menh"),
  ];
}

/** Cung tập trung nhiều sao quan trọng, chỉ dùng để gợi ý đọc, không phải chấm điểm. */
const density = (p: Palace) =>
  (p.mainStars.length + p.transforms.length) * 2 + p.minorStars.filter((s) => STARS[s].group === "cat-tinh" || STARS[s].group === "sat-tinh").length;

function summary(chart: Chart): Finding[] {
  const menhStars = effectiveStars(chart, "menh");
  const menhSource: PalaceId = palaceOf(chart, "menh").mainStars.length ? "menh" : "thien-di";
  const busy = chart.palaces.filter((p) => p.id !== "tat-ach").sort((a, b) => density(b) - density(a)).slice(0, 3);
  const withTransform = (id: string) => chart.palaces.find((p) => p.transforms.some((x) => x.id === id))!;
  const loc = withTransform("hoa-loc");
  const ky = withTransform("hoa-ky");
  const empty = chart.palaces.filter((p) => p.mainStars.length === 0);
  const kyText = ky.id === "tat-ach" ? "Hóa Kỵ ở Tật Ách, ở đây chỉ được hiểu là lời nhắc giữ nhịp sống cân bằng." : `Hóa Kỵ ở ${ky.name} gợi sự bận lòng về ${PALACE_KNOWLEDGE[ky.id].focus}.`;
  const out = [
    finding({
      id: "summary.core", title: "Chủ đề trung tâm", tone: "support",
      text: `Qua ${list(menhStars)}, nguồn lực dễ nhận ra là ${menhStars.map((s) => MAIN_STAR_KNOWLEDGE[s].strengths).join("; ")}. Điều đáng để tâm là ${menhStars.map((s) => MAIN_STAR_KNOWLEDGE[s].reflect).join("; ")}.`,
      palaces: ["menh", ...(menhSource === "menh" ? [] : [menhSource])], stars: menhStars, rules: ["star.tuvi", "star.thienphu"], entries: menhStars.map((s) => `main.${s}`),
    }),
    finding({
      id: "summary.focus", title: "Những cung nhiều chuyển động", tone: "neutral",
      text: `Sao tập trung nhiều ở ${busy.map((p) => `${p.name} (${PALACE_KNOWLEDGE[p.id].focus})`).join(", ")}. Nhiều sao nghĩa là nhiều điều để nói, không có nghĩa là tốt hay xấu hơn.`,
      palaces: busy.map((p) => p.id), rules: ["rel.tamphuong"], entries: busy.map((p) => `palace.${p.id}`),
    }),
    finding({
      id: "summary.loc-ky", title: loc.id === ky.id ? "Lộc và Kỵ gặp nhau" : "Chỗ mở và chỗ thắt", tone: "neutral",
      text:
        loc.id === ky.id
          ? `Hóa Lộc và Hóa Kỵ cùng ở ${loc.name}: nơi khiến bạn hứng thú cũng là nơi dễ khiến bạn bận lòng.`
          : `${loc.id === "tat-ach" ? "Hóa Lộc ở Tật Ách, gợi sự dễ chịu khi biết sống chậm." : `Hóa Lộc ở ${loc.name} gợi sự cởi mở về ${PALACE_KNOWLEDGE[loc.id].focus}.`} ${kyText} Có thể thử dùng sức của nơi thứ nhất để gỡ nơi thứ hai.`,
      palaces: [...new Set([loc.id, ky.id])], stars: ["hoa-loc", "hoa-ky"], rules: ["star.tuhoa"], entries: ["transform.hoa-loc", "transform.hoa-ky"],
    }),
  ];
  if (empty.length || chart.variants.length) {
    out.push(
      finding({
        id: "summary.variants", title: "Những chỗ có thể hiểu khác nhau", tone: "neutral",
        text: [empty.length ? `Cung ${empty.map((p) => p.name).join(", ")} vô chính diệu nên cách luận giữa các phái khác nhau nhiều.` : "", ...chart.variants].filter(Boolean).join(" "),
        palaces: empty.length ? empty.map((p) => p.id) : ["menh"], rules: ["rel.vochinhdieu", "star.tuhoa"],
      }),
    );
  }
  return out;
}

function relatedFinding(chart: Chart, sectionId: string, ids: PalaceId[]): Finding {
  const stars = [...new Set(ids.flatMap((id) => effectiveStars(chart, id)))];
  const describe = (id: PalaceId) => {
    const p = palaceOf(chart, id);
    const own = effectiveStars(chart, id);
    const extra = p.transforms.length ? `, kèm ${p.transforms.map((t) => starName(t.id)).join(", ")}` : "";
    return `Cung ${p.name} ${p.mainStars.length ? "có" : "vô chính diệu, mượn"} ${list(own)}${extra}: thêm nét ${own.map((x) => MAIN_STAR_KNOWLEDGE[x].keywords[0]).join(" và ")} vào ${PALACE_KNOWLEDGE[id].focus}.`;
  };
  return finding({
    id: `${sectionId}.related`, title: "Đặt cạnh các cung liên quan", tone: "neutral", text: ids.map(describe).join(" "),
    palaces: [...new Set(ids.flatMap((id) => (palaceOf(chart, id).mainStars.length ? [id] : [id, palaceOf(chart, id).relations.xungChieu])))],
    stars, rules: ["rel.tamphuong"], entries: stars.map((s) => `main.${s}`),
  });
}

/** Cung Thân, khi không đồng cung với Mệnh. */
function thanFindings(chart: Chart): Finding[] {
  if (chart.thanPalace === "menh") return [];
  const than = palaceOf(chart, chart.thanPalace);
  return than.mainStars.map((s) =>
    finding({
      id: `than.${s}`, title: `${starName(s)} ở cung Thân`, tone: "neutral",
      text: `Cung Thân đóng tại ${than.name}, nói về con người bạn bồi đắp dần theo năm tháng. ${starName(s)} ở đây gợi ${MAIN_STAR_KNOWLEDGE[s].strengths}.`,
      palaces: [than.id], stars: [s], rules: ["palace.than"], entries: [`main.${s}`],
    }),
  );
}

export function interpretChart(chart: Chart, policy: KnowledgePolicy): Report {
  const gate = (s: Omit<ReportSection, "hidden">): ReportSection => {
    const findings = s.findings.filter((f) => isUsable(f.reviewStatus, policy));
    return { ...s, findings, hidden: s.findings.length - findings.length };
  };

  const sections = SECTION_DEFS.map(({ palaces, related, ...def }) => {
    if (def.id === "tong-quan") return gate({ ...def, findings: overview(chart) });
    if (def.id === "tong-ket") return gate({ ...def, findings: summary(chart) });
    const findings = palaces.flatMap((id) => palaceFindings(chart, id));
    if (def.id === "tinh-cach") findings.push(...thanFindings(chart));
    if (related) findings.push(relatedFinding(chart, def.id, related));
    if (related && palaces.length === 1) findings.push(convergence(chart, palaces[0])[0]);
    return gate({ ...def, findings });
  });

  return { reportVersion: REPORT_VERSION, knowledgeVersion: KNOWLEDGE_VERSION, engineVersion: ENGINE_VERSION, policy, sections };
}
