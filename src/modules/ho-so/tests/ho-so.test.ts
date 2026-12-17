import { describe, expect, it } from "vitest";
import { birthInputSchema } from "@/modules/tu-vi/schemas/birth-input";
import { summaryOf, toBirthInput, toProfile } from "../domain/profile";
import { profileInputSchema } from "../schemas/profile";

const base = { name: "Nguyễn Văn An", relationship: "ban-than", gender: "nam", calendar: "solar", date: "20/05/1990", isLeapMonth: false } as const;

describe("form hồ sơ", () => {
  it("nhận ngày dương hợp lệ, giờ và nơi sinh không bắt buộc", () => {
    expect(profileInputSchema.safeParse(base).success).toBe(true);
    expect(profileInputSchema.safeParse({ ...base, time: "09:30", placeId: "ha-noi" }).success).toBe(true);
  });
  it("từ chối ngày không tồn tại, sai định dạng và giờ sai", () => {
    expect(profileInputSchema.safeParse({ ...base, date: "31/02/1990" }).success).toBe(false);
    expect(profileInputSchema.safeParse({ ...base, date: "1990-05-20" }).success).toBe(false);
    expect(profileInputSchema.safeParse({ ...base, time: "24:10" }).success).toBe(false);
    expect(profileInputSchema.safeParse({ ...base, placeId: "khong-co" }).success).toBe(false);
    expect(profileInputSchema.safeParse({ ...base, name: "  " }).success).toBe(false);
  });
  it("tháng nhuận chỉ nhận khi năm âm lịch có tháng nhuận đó", () => {
    // Năm 2020 nhuận tháng 4, năm 2023 nhuận tháng 2.
    expect(profileInputSchema.safeParse({ ...base, calendar: "lunar", date: "10/04/2020", isLeapMonth: true }).success).toBe(true);
    expect(profileInputSchema.safeParse({ ...base, calendar: "lunar", date: "10/05/2020", isLeapMonth: true }).success).toBe(false);
    expect(profileInputSchema.safeParse({ ...base, calendar: "lunar", date: "10/02/2023", isLeapMonth: true }).success).toBe(true);
  });
});

const row = {
  id: "00000000-0000-4000-8000-000000000001", display_name: "Mẹ", calendar_type: "lunar" as const, input_year: 1965, input_month: 8, input_day: 15, is_leap_month: false,
  birth_date: "1965-09-10", birth_time: "07:15:00", birth_place: "Huế", timezone: "Asia/Ho_Chi_Minh", gender_for_calculation: "nu" as const,
  calculation_options: { relationship: "bo-me", placeId: "hue", hourMode: "clock", timeReference: "local", ziRule: "next-day", leapRule: "same-month" },
};

describe("dữ liệu hồ sơ", () => {
  it("đọc dòng birth_profiles thành hồ sơ", () => {
    expect(toProfile(row)).toMatchObject({ name: "Mẹ", relationship: "bo-me", gender: "nu", calendar: "lunar", hour: 7, minute: 15, placeId: "hue", solar: { year: 1965, month: 9, day: 10 } });
  });
  it("hồ sơ cũ không có quan hệ, nơi sinh khớp tên thì vẫn nhận ra", () => {
    const p = toProfile({ ...row, calculation_options: { hourMode: "unknown" } });
    expect(p.relationship).toBeUndefined();
    expect(p.placeId).toBe("hue");
    expect(p.hour).toBeUndefined();
  });
  it("chuyển sang dữ liệu Tử Vi hợp lệ", () => {
    expect(birthInputSchema.safeParse(toBirthInput(toProfile(row))).success).toBe(true);
    const noHour = toBirthInput(toProfile({ ...row, birth_time: null }));
    expect(noHour.hourMode).toBe("unknown");
    expect(birthInputSchema.safeParse(noHour).success).toBe(true);
  });
  it("tóm tắt: tuổi, mệnh, cung phi, con số chủ đạo", () => {
    // 20/05/1990: năm Canh Ngọ, Lộ Bàng Thổ; nam cung Khảm; 2+0+0+5+1+9+9+0 = 26 → 8.
    const s = summaryOf({ solar: { year: 1990, month: 5, day: 20 }, gender: "nam" });
    expect(s).toMatchObject({ lunarYear: 1990, canChi: "Canh Ngọ", napAm: "Lộ Bàng Thổ", kua: "Khảm", lifePath: 8 });
  });
});
