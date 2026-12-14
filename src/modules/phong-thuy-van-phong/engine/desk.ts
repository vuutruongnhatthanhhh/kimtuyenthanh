import type { Element } from "@/modules/lich/can-chi";
import type { SolarDate } from "@/modules/lich/lunar";
import { CONTROLLED_BY, GENERATED_BY, computeFengShui, type DirectionId, type FengShuiResult, type Gender } from "@/modules/phong-thuy/engine/bat-trach";
import type { KuaStar } from "@/modules/tinh-duyen/engine/compute";
import { CHECKS, type Check } from "../data/checks";
import { PLANTS, type Plant } from "../data/plants";

export const OFFICE_ENGINE_VERSION = "1.0.0";

export type GoalId = "phat-trien" | "on-dinh" | "quan-he" | "tap-trung";
export const GOALS: { id: GoalId; name: string; about: string; order: KuaStar[] }[] = [
  { id: "phat-trien", name: "Phát triển, kinh doanh", about: "Mở rộng, tìm cơ hội, bán hàng.", order: ["sinh-khi", "dien-nien", "thien-y", "phuc-vi"] },
  { id: "on-dinh", name: "Ổn định, bền bỉ", about: "Giữ nhịp, làm việc lâu dài, ít biến động.", order: ["thien-y", "phuc-vi", "sinh-khi", "dien-nien"] },
  { id: "quan-he", name: "Giao tiếp, làm việc nhóm", about: "Đàm phán, chăm sóc khách hàng, quản lý con người.", order: ["dien-nien", "sinh-khi", "thien-y", "phuc-vi"] },
  { id: "tap-trung", name: "Tập trung, học hỏi", about: "Nghiên cứu, viết, lập trình, ôn thi.", order: ["phuc-vi", "thien-y", "sinh-khi", "dien-nien"] },
];

export type PlantFit = "hop" | "trung-tinh" | "can-nhac";
/** Cây hợp khi có hành bản mệnh hoặc hành sinh ra mệnh; cần cân nhắc khi chỉ mang hành khắc mệnh. */
export function plantFit(e: Element, p: Plant): PlantFit {
  if (p.elements.includes(e) || p.elements.includes(GENERATED_BY[e])) return "hop";
  if (p.elements.every((x) => x === CONTROLLED_BY[e])) return "can-nhac";
  return "trung-tinh";
}

export interface DeskInput { gender: Gender; date: SolarDate; goal: GoalId; facing?: DirectionId; degree?: number }
export interface DeskResult {
  base: FengShuiResult;
  goal: (typeof GOALS)[number];
  ranked: FengShuiResult["stars"];
  plants: { fit: Plant[]; neutral: Plant[]; careful: Plant[] };
}

export function computeDesk(input: DeskInput): DeskResult {
  const base = computeFengShui({ gender: input.gender, date: input.date, facing: input.facing, degree: input.degree, fromYear: input.date.year });
  const goal = GOALS.find((g) => g.id === input.goal)!;
  const ranked = goal.order.map((id) => base.stars.find((s) => s.star.id === id)!);
  const e = base.napAm.element;
  return {
    base, goal, ranked,
    plants: {
      fit: PLANTS.filter((p) => plantFit(e, p) === "hop"),
      neutral: PLANTS.filter((p) => plantFit(e, p) === "trung-tinh"),
      careful: PLANTS.filter((p) => plantFit(e, p) === "can-nhac"),
    },
  };
}

/** Chia các câu đã trả lời thành phần đang ổn và phần nên điều chỉnh. Câu bỏ trống không tính. */
export function reviewChecks(answers: Record<string, string>): { ok: Check[]; fix: Check[]; answered: number } {
  const ok: Check[] = [], fix: Check[] = [];
  for (const c of CHECKS) {
    const opt = c.options.find((o) => o.value === answers[c.id]);
    if (!opt) continue;
    (opt.ok ? ok : fix).push(c);
  }
  return { ok, fix, answered: ok.length + fix.length };
}
