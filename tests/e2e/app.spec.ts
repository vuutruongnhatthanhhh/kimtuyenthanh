import AxeBuilder from "@axe-core/playwright";
import { expect, test as base, type Page } from "@playwright/test";

/** Mọi test đều thất bại nếu trang có lỗi console. */
const test = base.extend<{ page: Page }>({
  page: async ({ page }, provide) => {
    const errors: string[] = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(e.message));
    await provide(page);
    expect(errors).toEqual([]);
  },
});

async function castChart(page: Page) {
  await page.goto("/tu-vi/lap-la-so");
  await page.getByLabel("Tên gọi").fill("Bình");
  await page.getByText("Nam", { exact: true }).click();
  await page.getByLabel("Ngày", { exact: true }).fill("20");
  await page.getByLabel("Tháng", { exact: true }).fill("5");
  await page.getByLabel("Năm", { exact: true }).fill("1990");
  await page.getByLabel("Giờ (0–23)").fill("9");
  await page.getByLabel("Phút").fill("30");
  await page.getByRole("button", { name: "Khởi lập lá số" }).click();
  await expect(page.getByRole("heading", { name: "Lá số của Bình" })).toBeVisible();
}

test("Dashboard → Tử Vi → nhập → lá số → chi tiết cung", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Thấu hiểu bản thân");
  await page.getByRole("link", { name: "Lập lá số tử vi" }).first().click();
  await expect(page).toHaveURL(/lap-la-so/);
  await castChart(page);

  await expect(page).toHaveURL(/\/tu-vi\/ket-qua$/);
  await expect(page.getByRole("group", { name: "Lá số mười hai cung" }).getByRole("button", { name: /^Xem cung/ })).toHaveCount(12);
  await page.getByRole("button", { name: "Xem cung Quan Lộc" }).click({ position: { x: 8, y: 8 } });
  await expect(page.getByRole("heading", { name: "Cung Quan Lộc", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Xem cung Quan Lộc" })).toHaveAttribute("aria-pressed", "true");
  await page.getByText("Cơ sở luận giải").first().click();
  await expect(page.getByText("Thẩm định").first()).toBeVisible();
  for (const name of ["Danh sách sao", "Cơ sở và thuật ngữ", "Luận giải"]) {
    await page.getByRole("tab", { name, exact: true }).click();
    await expect(page.getByRole("tabpanel", { name, exact: true })).toBeVisible();
  }
});

test("bấm vào sao hiện giải thích", async ({ page }) => {
  await castChart(page);
  await page.getByRole("group", { name: "Lá số mười hai cung" }).getByRole("button", { name: "Tử Vi", exact: true }).click();
  await expect(page.getByText("Tử Vi được ví như vị vua")).toBeVisible();
});

test("không để lộ ngày sinh ra URL hay bộ nhớ trình duyệt", async ({ page }) => {
  await castChart(page);
  expect(page.url()).not.toContain("1990");
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }))).not.toMatch(/1990|Bình/);
  expect(await page.context().cookies()).toEqual([]);
  await page.reload();
  await expect(page.getByText("Chưa có lá số để xem")).toBeVisible();
});

test("form báo lỗi rõ ràng", async ({ page }) => {
  await page.goto("/tu-vi/lap-la-so");
  await page.getByRole("button", { name: "Khởi lập lá số" }).click();
  await expect(page.getByText("Nhập ngày sinh.")).toBeVisible();
  await expect(page.getByText("Chọn giới tính theo quy tắc")).toBeVisible();
  await page.getByText("Nam", { exact: true }).click();
  await page.getByLabel("Ngày", { exact: true }).fill("31");
  await page.getByLabel("Tháng", { exact: true }).fill("4");
  await page.getByLabel("Năm", { exact: true }).fill("1990");
  await page.getByLabel("Giờ (0–23)").fill("9");
  await page.getByRole("button", { name: "Khởi lập lá số" }).click();
  await expect(page.getByText("Ngày dương lịch này không tồn tại.")).toBeVisible();
});

test("âm lịch tháng nhuận và giờ địa chi", async ({ page }) => {
  await page.goto("/tu-vi/lap-la-so");
  await page.getByText("Nữ", { exact: true }).click();
  await page.getByText("Âm lịch", { exact: true }).click();
  await page.getByLabel("Ngày", { exact: true }).fill("10");
  await page.getByLabel("Tháng", { exact: true }).fill("6");
  await page.getByLabel("Năm", { exact: true }).fill("2025");
  await page.getByLabel(/Sinh trong tháng 6 nhuận/).check();
  await page.getByText("Giờ địa chi", { exact: true }).click();
  await page.getByLabel("Giờ sinh", { exact: true }).selectOption({ label: "Ngọ, 11:00–12:59" });
  await page.getByRole("button", { name: "Khởi lập lá số" }).click();
  await expect(page.getByText(/Sinh ngày 03\/08\/2025, giờ Ngọ/)).toBeVisible();
});

test("không biết giờ sinh thì chỉ trả về phần tính được", async ({ page }) => {
  await page.goto("/tu-vi/lap-la-so");
  await page.getByText("Nam", { exact: true }).click();
  await page.getByLabel("Ngày", { exact: true }).fill("20");
  await page.getByLabel("Tháng", { exact: true }).fill("5");
  await page.getByLabel("Năm", { exact: true }).fill("1990");
  await page.getByText("Không biết", { exact: true }).click();
  await page.getByRole("button", { name: "Khởi lập lá số" }).click();
  await expect(page.getByRole("heading", { name: "Những gì biết được từ ngày sinh" })).toBeVisible();
  await expect(page.getByText("Lộ Bàng Thổ, hành Thổ")).toBeVisible();
});

test("chưa kết nối Supabase: báo rõ, không giả lập", async ({ page }) => {
  for (const path of ["/dang-nhap", "/dang-ky", "/ho-so-cua-toi", "/bao-cao-cua-toi", "/lich-su-tra-cuu", "/tai-khoan"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: "Tài khoản chưa được cấu hình" })).toBeVisible();
  }
  await castChart(page);
  await page.getByRole("button", { name: "Lưu lá số" }).click();
  await expect(page.getByRole("dialog").getByText("chưa được cấu hình")).toBeVisible();
});

test("tra cứu: đổi lịch", async ({ page }) => {
  await page.goto("/tra-cuu");
  await page.getByLabel("Ngày", { exact: true }).fill("29");
  await page.getByLabel("Tháng", { exact: true }).fill("1");
  await page.getByLabel("Năm", { exact: true }).fill("2025");
  await expect(page.getByText("1 tháng 1 năm Ất Tỵ")).toBeVisible();
  await page.getByText("Âm lịch", { exact: true }).first().click();
  await page.getByLabel("Ngày", { exact: true }).fill("1");
  await expect(page.getByText("29/01/2025")).toBeVisible();
});

test("trang cá nhân và sắp ra mắt có noindex; trang công khai thì không", async ({ page }) => {
  for (const path of ["/tu-vi/ket-qua", "/bat-tu", "/dang-nhap", "/tai-khoan"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
  for (const path of ["/", "/tu-vi", "/tu-vi/kien-thuc/12-cung"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  }
});

test("mọi liên kết nội bộ trên Dashboard đều mở được", async ({ page, request }) => {
  await page.goto("/");
  const hrefs = await page.locator("a[href^='/']").evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute("href")!.split("#")[0]))]);
  expect(hrefs.length).toBeGreaterThan(15);
  for (const h of hrefs) expect((await request.get(h)).status(), h).toBe(200);
});

test("không tràn ngang và không có lỗi tiếp cận nghiêm trọng", async ({ page }) => {
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const check = async (label: string) => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), label).toBeLessThanOrEqual(0);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${label} ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
  };
  for (const path of ["/", "/tu-vi", "/tu-vi/lap-la-so", "/tu-vi/kien-thuc/ngu-hanh", "/tra-cuu", "/bat-tu", "/dieu-khoan", "/dang-nhap"]) {
    await page.goto(path);
    await check(path);
  }
  await castChart(page);
  await check("/tu-vi/ket-qua");
});

test("điều hướng trên di động và thu gọn trên desktop", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Mở menu" }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Tử Vi Đẩu Số" }).click();
    await expect(page).toHaveURL(/\/tu-vi$/);
    await expect(page.getByRole("dialog")).toBeHidden();
  } else {
    await page.getByRole("button", { name: "Thu gọn" }).click();
    await expect(page.getByRole("button", { name: "Mở rộng thanh bên" })).toBeVisible();
    await page.getByRole("searchbox").fill("cung");
    await page.getByRole("link", { name: /Ý nghĩa 12 cung/ }).first().click();
    await expect(page).toHaveURL(/12-cung/);
  }
});
