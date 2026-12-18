import { describe, expect, it } from "vitest";
import { allowedAt, cleanParams, pixelEnabledFor } from "./rules";

const at = (event: Parameters<typeof allowedAt>[0], href: string) => {
  const u = new URL(href, "https://kimtuyenthanh.com");
  return allowedAt(event, { pathname: u.pathname, search: u.search, hash: u.hash });
};

describe("Meta Pixel: khi nào được bật", () => {
  const ID = "1739407124560042";
  it("chỉ production, đúng tên miền, Pixel ID hợp lệ", () => {
    expect(pixelEnabledFor("kimtuyenthanh.com", ID, ["kimtuyenthanh.com"], "production")).toBe(true);
    expect(pixelEnabledFor("KimTuyenThanh.com", ID, ["kimtuyenthanh.com"], "production")).toBe(true);
    expect(pixelEnabledFor("kimtuyenthanh.vercel.app", ID, ["kimtuyenthanh.com"], "production")).toBe(false);
    expect(pixelEnabledFor("localhost", ID, ["kimtuyenthanh.com"], "production")).toBe(false);
    expect(pixelEnabledFor("kimtuyenthanh.com", ID, ["kimtuyenthanh.com"], "development")).toBe(false);
    expect(pixelEnabledFor("kimtuyenthanh.com", "", ["kimtuyenthanh.com"], "production")).toBe(false);
    expect(pixelEnabledFor("kimtuyenthanh.com", "abc", ["kimtuyenthanh.com"], "production")).toBe(false);
  });
});

describe("Meta Pixel: trang được phép", () => {
  it("PageView chỉ ở trang chung", () => {
    for (const p of ["/", "/premium", "/premium/", "/gioi-thieu", "/lien-he", "/dieu-khoan", "/chinh-sach-bao-mat", "/chinh-sach-thanh-toan", "/gioi-han-trach-nhiem", "/?fbclid=abc&utm_source=fb"]) {
      expect(at("PageView", p), p).toBe(true);
    }
  });

  it("không bao giờ ở trang công cụ, kết quả, kiến thức, tài khoản, quản trị", () => {
    for (const p of [
      "/tu-vi", "/tu-vi/lap-la-so", "/tu-vi/ket-qua", "/tinh-duyen/xem", "/tarot/rut-bai", "/kinh-dich/gieo-que", "/bat-tu/ket-qua",
      "/than-so-hoc/tinh", "/chiem-tinh/lap-ban-do", "/dat-ten/phan-tich", "/sim-so/xem-sim", "/tu-vi/kien-thuc/12-cung", "/kien-thuc",
      "/ho-so-cua-toi", "/ho-so-cua-toi/them", "/tai-khoan", "/dang-ky", "/dang-nhap", "/quen-mat-khau", "/dat-lai-mat-khau",
      "/admin", "/admin/nguoi-dung", "/admin/don-hang", "/admin/nguoi-dung/aaaaaaaa-0000-4000-8000-000000000001", "/premium/ket-qua",
    ]) {
      for (const e of ["PageView", "CompleteRegistration", "InitiateCheckout"] as const) expect(at(e, p), `${e} ${p}`).toBe(false);
    }
  });

  it("URL có tham số lạ hoặc mảnh # thì không gửi (tránh lộ dữ liệu qua URL)", () => {
    expect(at("PageView", "/?tiep=%2Ftinh-duyen%2Fxem")).toBe(false);
    expect(at("PageView", "/?ngay=20&thang=5")).toBe(false);
    expect(at("PageView", "/premium#x")).toBe(false);
    expect(at("Purchase", "/premium/ket-qua?ma=1&email=a")).toBe(false);
  });

  it("thanh toán chỉ ở đúng trang của luồng thanh toán", () => {
    expect(at("InitiateCheckout", "/premium")).toBe(true);
    expect(at("InitiateCheckout", "/")).toBe(false);
    expect(at("Purchase", "/premium/ket-qua?ma=1734567890123456")).toBe(true);
    expect(at("Purchase", "/premium")).toBe(false);
    expect(at("Purchase", "/")).toBe(false);
  });
});

describe("Meta Pixel: tham số gửi đi", () => {
  it("chỉ value + VND; không có trường nào khác", () => {
    expect(cleanParams("Purchase", { value: 149000, currency: "VND", ...({ content_name: "Gói tháng", email: "a@b.c" } as object) })).toEqual({ value: 149000, currency: "VND" });
    expect(cleanParams("InitiateCheckout", { value: 20000 })).toEqual({ value: 20000, currency: "VND" });
    expect(cleanParams("PageView", { value: 1 })).toEqual({});
    expect(cleanParams("CompleteRegistration")).toEqual({});
  });

  it("giá trị không hợp lệ thì không gửi", () => {
    for (const v of [0, -1, 1.5, NaN, Infinity, undefined]) expect(cleanParams("Purchase", { value: v as number })).toBeNull();
  });
});
