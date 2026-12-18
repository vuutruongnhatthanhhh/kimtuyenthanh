/**
 * Meta Pixel trên bản build thật. Chỉ chạy khi build với Pixel bật cho localhost:
 *   NEXT_PUBLIC_META_PIXEL_ID=1739407124560042 NEXT_PUBLIC_META_PIXEL_HOSTS=localhost npm run build
 *   PIXEL_E2E=1 npx playwright test pixel
 * Script thật của Meta bị thay bằng bản giả ghi lại lời gọi; mọi request tới facebook.com bị chặn,
 * nên không có sự kiện nào tới Pixel production.
 */
import { expect, test, type Page } from "@playwright/test";

test.skip(!process.env.PIXEL_E2E, "Cần bản build bật Pixel cho localhost (xem đầu file)");

const STUB = `(function(){var q=window.fbq;window.__px=window.__px||[];q.callMethod=function(){window.__px.push(Array.prototype.slice.call(arguments))};(q.queue||[]).splice(0).forEach(function(a){q.callMethod.apply(null,a)});})();`;

async function setup(page: Page) {
  const meta: string[] = [];
  page.on("request", (r) => { if (/facebook\.(com|net)/.test(new URL(r.url()).hostname)) meta.push(r.url()); });
  await page.route(/connect\.facebook\.net/, (r) => r.fulfill({ contentType: "application/javascript", body: STUB }));
  await page.route(/facebook\.com/, (r) => r.abort());
  return meta;
}
const px = (page: Page) => page.evaluate(() => (window as unknown as { __px?: unknown[][] }).__px ?? []);
const tracks = async (page: Page) => (await px(page)).filter((c) => c[0] === "track");

test("chưa đồng ý: có thông báo, không tải gì của Meta", async ({ page }) => {
  const meta = await setup(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Cookie quảng cáo" })).toBeVisible();
  await page.goto("/premium");
  await page.goto("/gioi-thieu");
  expect(meta).toEqual([]);
  expect(await page.evaluate(() => typeof (window as unknown as { fbq?: unknown }).fbq)).toBe("undefined");
});

test("từ chối: không tải gì, tải lại vẫn nhớ lựa chọn", async ({ page }) => {
  const meta = await setup(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Từ chối" }).click();
  await expect(page.getByRole("heading", { name: "Cookie quảng cáo" })).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Cookie quảng cáo" })).toHaveCount(0);
  await page.goto("/premium");
  expect(meta).toEqual([]);
});

test("đồng ý: PageView một lần mỗi trang chung, không gửi ở trang công cụ, không tự thu thập", async ({ page }) => {
  await setup(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Đồng ý" }).click();
  await expect.poll(() => tracks(page)).toHaveLength(1);
  const calls = await px(page);
  expect(calls.slice(0, 3)).toEqual([["set", "autoConfig", false, "1739407124560042"], ["init", "1739407124560042"], ["track", "PageView", {}]]);
  expect(await page.evaluate(() => (window as unknown as { fbq: { disablePushState: boolean } }).fbq.disablePushState)).toBe(true);

  // Chuyển trang phía trình duyệt sang trang công cụ: không gửi gì.
  await page.evaluate(() => window.history.pushState(null, "", "/tu-vi"));
  await page.getByRole("link", { name: "Giới thiệu" }).first().click();
  await expect(page).toHaveURL(/\/gioi-thieu$/);
  await expect.poll(() => tracks(page)).toHaveLength(2);
  for (const c of await px(page)) {
    // Không có tham số nào ngoài value/currency, không có dữ liệu người dùng.
    if (c[0] === "track") expect(Object.keys((c[2] ?? {}) as object).every((k) => k === "value" || k === "currency")).toBe(true);
    expect(JSON.stringify(c)).not.toMatch(/@|tu-vi|tinh-duyen|tarot/);
  }
});

test("đồng ý ở trang công cụ: chưa tải Pixel cho tới khi sang trang chung", async ({ page }) => {
  const meta = await setup(page);
  await page.goto("/tu-vi/lap-la-so");
  await page.getByRole("button", { name: "Đồng ý" }).click();
  await page.waitForTimeout(500);
  expect(meta).toEqual([]);
  await page.goto("/");
  await expect.poll(() => tracks(page)).toEqual([["track", "PageView", {}]]);
});

test("trang quản trị, tài khoản, kết quả: không có sự kiện", async ({ page }) => {
  const meta = await setup(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Đồng ý" }).click();
  await expect.poll(() => tracks(page)).toHaveLength(1);
  const before = meta.length;
  for (const p of ["/admin", "/tai-khoan", "/ho-so-cua-toi", "/tu-vi/ket-qua", "/tinh-duyen/xem", "/premium/ket-qua?ma=1"]) {
    await page.goto(p);
    await page.waitForTimeout(300);
    expect(await tracks(page), p).toEqual([]);
  }
  expect(meta.length).toBe(before);
});

test("rút lại đồng ý ở chân trang: báo revoke, không gửi tiếp", async ({ page }) => {
  await setup(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Đồng ý" }).click();
  await expect.poll(() => tracks(page)).toHaveLength(1);
  await page.getByRole("button", { name: "Cài đặt cookie quảng cáo" }).click();
  await expect(page.getByRole("heading", { name: "Cookie quảng cáo" })).toBeVisible();
  expect((await px(page)).at(-1)).toEqual(["consent", "revoke"]);
  await page.getByRole("button", { name: "Từ chối" }).click();
  await page.getByRole("link", { name: "Giới thiệu" }).first().click();
  await expect(page).toHaveURL(/\/gioi-thieu$/);
  await page.waitForTimeout(500);
  expect(await tracks(page)).toHaveLength(1);
});

test("CompleteRegistration: một lần sau khi xác minh email (cờ từ máy chủ), không lặp khi tải lại", async ({ page, context }) => {
  await setup(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Đồng ý" }).click();
  await context.addCookies([{ name: "ktt_reg", value: "1", url: "http://localhost:3210" }]);
  await page.reload();
  await expect.poll(async () => (await tracks(page)).map((c) => c[1])).toEqual(["PageView", "CompleteRegistration"]);
  const reg = (await tracks(page))[1];
  expect(reg[2]).toEqual({});
  expect((reg[3] as { eventID: string }).eventID).toMatch(/^reg-/);
  expect((await context.cookies()).some((c) => c.name === "ktt_reg")).toBe(false);
  await page.reload();
  await expect.poll(async () => (await tracks(page)).map((c) => c[1])).toEqual(["PageView"]);
});
