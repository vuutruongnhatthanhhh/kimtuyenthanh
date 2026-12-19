import { describe, expect, it } from "vitest";
import { siteUrl } from "@/config/site";
import { articleLd, breadcrumbLd, jsonLdHtml, serviceLd } from "./seo";

describe("siteUrl", () => {
  it("tên miền thật luôn dùng https, bỏ dấu / cuối", () => {
    expect(siteUrl("http://kimtuyenthanh.com")).toBe("https://kimtuyenthanh.com");
    expect(siteUrl("https://kimtuyenthanh.com/")).toBe("https://kimtuyenthanh.com");
  });
  it("máy cục bộ giữ http; thiếu biến thì dùng localhost", () => {
    expect(siteUrl("http://localhost:3000")).toBe("http://localhost:3000");
    expect(siteUrl(undefined)).toBe("http://localhost:3000");
  });
});

describe("dữ liệu có cấu trúc", () => {
  it("breadcrumb theo URL, đoạn cuối là tiêu đề trang", () => {
    const b = breadcrumbLd("/tu-vi/kien-thuc/cung-menh", "Cung Mệnh là gì");
    expect(b.itemListElement.map((i) => i.name)).toEqual(["Trang chủ", "Tử Vi Đẩu Số", "Kiến thức", "Cung Mệnh là gì"]);
    expect(b.itemListElement[3].position).toBe(4);
    expect(b.itemListElement[3].item).toMatch(/\/tu-vi\/kien-thuc\/cung-menh$/);
  });
  it("bài viết có Article và BreadcrumbList", () => {
    const g = articleLd({ path: "/tarot/bai/the-fool", title: "Lá The Fool" })["@graph"];
    expect(g.map((n) => n["@type"])).toEqual(["Article", "BreadcrumbList"]);
    expect(g[0]).not.toHaveProperty("description");
  });
  it("trang dịch vụ có Service", () => {
    expect(serviceLd({ path: "/tarot", name: "Rút bài tarot" })["@graph"][0]["@type"]).toBe("Service");
  });
  it("không để lọt thẻ đóng script", () => {
    expect(jsonLdHtml({ a: "</script><x>" })).not.toContain("</script>");
  });
});
