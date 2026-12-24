import { createElement, Fragment, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { computeBazi } from "@/modules/bat-tu/engine/compute";
import type { BirthInput } from "@/modules/tu-vi/domain/chart";

// Bỏ qua cổng thanh toán để kiểm tra phần nội dung đã mở không lỗi khi dựng.
vi.mock("@/modules/billing/components/paywall", () => ({ Paywall: ({ children }: { children: ReactNode }) => createElement(Fragment, null, children) }));

import { FortuneView } from "../components/fortune-view";

const base: BirthInput = {
  calendar: "solar", year: 1990, month: 5, day: 20, isLeapMonth: false, hourMode: "clock", hour: 9, minute: 30, gender: "nu",
  timezone: "Asia/Ho_Chi_Minh", timeReference: "local", ziRule: "next-day", leapRule: "same-month",
};

describe("trang kết quả khi đã mở", () => {
  it("dựng đủ các mục, kể cả khi không biết giờ sinh", () => {
    for (const input of [base, { ...base, hourMode: "unknown" as const, hour: undefined, minute: undefined }]) {
      const html = renderToString(createElement(FortuneView, { chart: computeBazi(input) }));
      for (const s of ["Thái Tuế và các mối quan hệ", "Mười hai tháng trong năm", "Nên làm và nên tránh", "Năm cá nhân số", "Nhâm Dần", "Quý Sửu"]) expect(html).toContain(s);
    }
  });
});
