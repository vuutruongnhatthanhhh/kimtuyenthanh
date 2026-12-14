import { describe, expect, it } from "vitest";
import { CHECKS } from "../data/checks";
import { PLANTS } from "../data/plants";
import { OFFICE_SPACES } from "../data/spaces";
import { GOALS, computeDesk, plantFit, reviewChecks } from "../engine/desk";

const birth = { year: 1990, month: 5, day: 20 };

describe("Hướng ngồi theo mục tiêu", () => {
  it("mỗi mục tiêu xếp đủ bốn sao tốt, không trùng", () => {
    for (const g of GOALS) expect(new Set(g.order)).toEqual(new Set(["sinh-khi", "thien-y", "dien-nien", "phuc-vi"]));
  });

  it("nam Khảm 1990: phát triển ưu tiên Đông Nam, tập trung ưu tiên Bắc", () => {
    expect(computeDesk({ gender: "nam", date: birth, goal: "phat-trien" }).ranked[0].direction.name).toBe("Đông Nam");
    expect(computeDesk({ gender: "nam", date: birth, goal: "tap-trung" }).ranked[0].direction.name).toBe("Bắc");
    expect(computeDesk({ gender: "nam", date: birth, goal: "quan-he" }).ranked[0].direction.name).toBe("Nam");
  });

  it("đánh giá hướng đang ngồi, bằng hướng hoặc số độ", () => {
    expect(computeDesk({ gender: "nam", date: birth, goal: "on-dinh", facing: "tay" }).base.house!.facingStar.id).toBe("hoa-hai");
    expect(computeDesk({ gender: "nam", date: birth, goal: "on-dinh", degree: 92 }).base.house!.facingStar.id).toBe("thien-y");
  });
});

describe("Cây hợp mệnh", () => {
  it("mệnh Thổ (Lộ Bàng Thổ 1990) hợp cây hành Thổ hoặc Hỏa, cân nhắc cây chỉ hành Mộc", () => {
    const r = computeDesk({ gender: "nu", date: birth, goal: "phat-trien" });
    expect(r.base.napAm.element).toBe("tho");
    expect(r.plants.fit.map((p) => p.id)).toEqual(expect.arrayContaining(["luoi-ho", "hong-mon", "sen-da"]));
    expect(r.plants.careful.map((p) => p.id)).toEqual(expect.arrayContaining(["kim-tien", "cau-tieu-tram"]));
    expect(r.plants.fit.length + r.plants.neutral.length + r.plants.careful.length).toBe(PLANTS.length);
  });

  it("quy tắc hợp: bản mệnh hoặc tương sinh", () => {
    const kimTien = PLANTS.find((p) => p.id === "kim-tien")!;
    expect(plantFit("moc", kimTien)).toBe("hop");
    expect(plantFit("hoa", kimTien)).toBe("hop");
    expect(plantFit("thuy", kimTien)).toBe("trung-tinh");
  });
});

describe("Phiếu kiểm tra chỗ ngồi", () => {
  it("chỉ tính câu đã trả lời, chia ổn và nên chỉnh", () => {
    const r = reviewChecks({ "lung-tua": "co", "quay-lung-cua": "co", "anh-sang": "truoc" });
    expect(r.answered).toBe(3);
    expect(r.ok.map((c) => c.id)).toEqual(["lung-tua"]);
    expect(r.fix.map((c) => c.id)).toEqual(["quay-lung-cua", "anh-sang"]);
  });

  it("mỗi câu có ít nhất một đáp án ổn và một đáp án nên chỉnh; dữ liệu không trùng id", () => {
    for (const c of CHECKS) {
      expect(c.options.some((o) => o.ok)).toBe(true);
      expect(c.options.some((o) => !o.ok)).toBe(true);
    }
    expect(new Set(CHECKS.map((c) => c.id)).size).toBe(CHECKS.length);
    expect(new Set(PLANTS.map((p) => p.id)).size).toBe(PLANTS.length);
    expect(new Set(OFFICE_SPACES.map((s) => s.id)).size).toBe(OFFICE_SPACES.length);
  });
});
