import { describe, expect, it } from "vitest";
import { formatDmy, parseDmy, toDmy } from "./date-input";

describe("Ô nhập ngày dd/mm/yyyy", () => {
  it("tự chèn dấu / khi gõ liền chữ số, xóa ngược không bị kẹt", () => {
    expect(["2", "20", "200", "2005", "20051", "20051990", "200519901"].map(formatDmy)).toEqual(["2", "20", "20/0", "20/05", "20/05/1", "20/05/1990", "20/05/1990"]);
    expect(formatDmy("20/")).toBe("20");
    expect(formatDmy("20/05/")).toBe("20/05");
  });

  it("nhận ngày dán vào với dấu phân cách khác và thêm số 0", () => {
    expect(formatDmy("5-2-1990")).toBe("05/02/1990");
    expect(formatDmy("5.2.1990")).toBe("05/02/1990");
    expect(formatDmy("05/02/1990")).toBe("05/02/1990");
  });

  it("đọc ngày và loại ngày không tồn tại", () => {
    expect(parseDmy("20/05/1990")).toEqual({ day: 20, month: 5, year: 1990 });
    expect(parseDmy("29/02/2024")).not.toBeNull();
    expect(parseDmy("29/02/2023")).toBeNull();
    expect(parseDmy("31/04/2020")).toBeNull();
    expect(parseDmy("20/05/19")).toBeNull();
    expect(toDmy({ day: 1, month: 2, year: 2003 })).toBe("01/02/2003");
  });
});
