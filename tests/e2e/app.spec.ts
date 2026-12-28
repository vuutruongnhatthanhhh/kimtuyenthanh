import AxeBuilder from "@axe-core/playwright";
import { loadEnvConfig } from "@next/env";
import { expect, test as base, type Page } from "@playwright/test";

/** Đọc .env giống Next.js để biết bản build có cấu hình Supabase hay không. */
const supabaseConfigured = Boolean(loadEnvConfig(process.cwd(), false, { info: () => {}, error: () => {} }).combinedEnv.NEXT_PUBLIC_SUPABASE_URL);

/** Mọi test đều thất bại nếu trang có lỗi console. */
const test = base.extend<{ page: Page }>({
  page: async ({ page }, provide) => {
    const errors: string[] = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(e.message));
    await provide(page);
    await page.unrouteAll({ behavior: "ignoreErrors" });
    expect(errors).toEqual([]);
  },
});

/**
 * Giả lập tài khoản đã mở kết quả: sửa phản hồi Server Action kiểm tra lượt (khách → đã mở),
 * để test vẫn đọc được phần nội dung đầy đủ. Chỉ có trong test, máy chủ thật không bị đổi.
 */
async function unlockAll(page: Page) {
  await page.route("**/*", async (route) => {
    const req = route.request();
    if (req.method() !== "POST" || !req.headers()["next-action"]) return route.fallback();
    const res = await route.fetch();
    const body = (await res.text()).replace(/"status":"(guest|locked|unavailable)"/g, '"status":"unlocked"');
    await route.fulfill({ response: res, body });
  });
}

/** Không có gì trong localStorage hay cookie; sessionStorage (mất khi đóng thẻ) thì được phép. */
async function expectNoLongTermStorage(page: Page, pattern: RegExp) {
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toMatch(pattern);
  expect(JSON.stringify(await page.context().cookies())).not.toMatch(pattern);
}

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

async function castBazi(page: Page) {
  await page.goto("/bat-tu/lap-la-so");
  await page.getByLabel("Tên gọi").fill("Bình");
  await page.getByText("Nam", { exact: true }).click();
  await page.getByLabel("Ngày", { exact: true }).fill("20");
  await page.getByLabel("Tháng", { exact: true }).fill("5");
  await page.getByLabel("Năm", { exact: true }).fill("1990");
  await page.getByLabel("Giờ (0–23)").fill("9");
  await page.getByLabel("Phút").fill("30");
  await page.getByRole("button", { name: "Lập Bát Tự" }).click();
  await expect(page.getByRole("heading", { name: "Bát Tự của Bình" })).toBeVisible();
}

async function castNumerology(page: Page) {
  await page.goto("/than-so-hoc/tinh");
  await page.getByLabel("Họ tên đầy đủ (không bắt buộc)").fill("Trần An");
  await page.getByLabel("Ngày", { exact: true }).fill("20");
  await page.getByLabel("Tháng", { exact: true }).fill("5");
  await page.getByLabel("Năm", { exact: true }).fill("1990");
  await page.getByRole("button", { name: "Xem các con số" }).click();
  await expect(page.getByRole("heading", { name: "Các con số của Trần An" })).toBeVisible();
}

async function castCompat(page: Page) {
  await page.goto("/tinh-duyen/xem");
  for (const [i, p] of [["Người thứ nhất", { name: "An", g: "Nam", d: "20", m: "5", y: "1990" }], ["Người thứ hai", { name: "Bình", g: "Nữ", d: "15", m: "1", y: "1993" }]] as const) {
    const box = page.getByRole("group", { name: i });
    await box.getByLabel("Tên gọi (không bắt buộc)").fill(p.name);
    await box.getByText(p.g, { exact: true }).click();
    await box.getByLabel("Ngày", { exact: true }).fill(p.d);
    await box.getByLabel("Tháng", { exact: true }).fill(p.m);
    await box.getByLabel("Năm", { exact: true }).fill(p.y);
  }
  await page.getByRole("button", { name: "Xem tình duyên" }).click();
  await expect(page.getByRole("heading", { name: "An và Bình" })).toBeVisible();
}

async function castAstro(page: Page) {
  await page.goto("/chiem-tinh/lap-ban-do");
  await page.getByLabel("Tên gọi (không bắt buộc)").fill("An");
  await page.getByLabel("Ngày", { exact: true }).fill("20");
  await page.getByLabel("Tháng", { exact: true }).fill("5");
  await page.getByLabel("Năm", { exact: true }).fill("1990");
  await page.getByLabel("Giờ (0–23)").fill("9");
  await page.getByLabel("Phút").fill("30");
  await page.getByLabel("Thành phố gần nơi sinh nhất").selectOption("ha-noi");
  await page.getByRole("button", { name: "Lập bản đồ sao" }).click();
  await expect(page.getByRole("heading", { name: "Bản đồ sao của An" })).toBeVisible();
}

test("Tarot: xáo, rút ba lá, lật và đọc", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/tarot");
  await page.getByRole("link", { name: "Rút bài" }).first().click();
  await expect(page).toHaveURL(/\/tarot\/rut-bai$/);
  await page.getByText("Ba lá: tình huống và lời khuyên").click();
  await page.getByText("Công việc", { exact: true }).click();
  await page.getByLabel("Câu hỏi của bạn (không bắt buộc)").fill("Mình nên chú ý điều gì?");
  await page.getByRole("button", { name: "Xáo bài" }).click();
  await expect(page.getByRole("button", { name: /Lá úp thứ/ })).toHaveCount(78);
  for (const n of [3, 30, 60]) await page.getByRole("button", { name: `Lá úp thứ ${n}`, exact: true }).click();
  await page.getByRole("button", { name: "Lật tất cả" }).click();
  await expect(page.getByRole("heading", { name: "Nhìn tổng thể" })).toBeVisible();
  await expect(page.getByText("Câu hỏi: “Mình nên chú ý điều gì?”")).toBeVisible();
  await expect(page.locator("article h3")).toHaveCount(3);
  // Câu hỏi không vào URL hay bộ nhớ trình duyệt.
  expect(page.url()).not.toContain("chú");
  await expectNoLongTermStorage(page, /chú ý/);
});

test("Tarot: trang ý nghĩa lá bài", async ({ page }) => {
  await page.goto("/tarot/bai");
  await page.getByRole("link", { name: "Ngôi Sao" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Ngôi Sao" })).toBeVisible();
  for (const h of ["Hình ảnh và biểu tượng", "Ý nghĩa lá Ngôi Sao xuôi", "Ý nghĩa lá Ngôi Sao ngược", "Theo từng chủ đề", "Câu hỏi tự suy ngẫm"]) await expect(page.getByRole("heading", { name: h })).toBeVisible();
  for (const t of ["Tình cảm", "Công việc", "Tài chính", "Bản thân"]) await expect(page.getByRole("heading", { level: 3, name: t })).toBeVisible();
  // Các lá cùng số: Ngôi Sao (XVII → 8) nối với các lá số 8 của Ẩn phụ.
  await expect(page.getByRole("link", { name: "8 Cốc" })).toBeVisible();
});

test("Kinh Dịch: nhập quẻ tự gieo, gieo xu và lập quẻ Mai Hoa", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/kinh-dich");
  await page.getByRole("link", { name: "Gieo quẻ" }).first().click();
  await expect(page).toHaveURL(/\/kinh-dich\/gieo-que$/);
  await page.getByLabel("Điều bạn muốn hỏi (không bắt buộc)").fill("Nên giữ thái độ nào?");
  await page.getByText("Tự gieo, nhập kết quả").click();
  for (let i = 1; i <= 6; i++) await page.getByLabel(`Lần ${i} (hào ${i})`).selectOption(i === 1 ? "9" : "7");
  await page.getByRole("button", { name: "Lập quẻ" }).click();
  await expect(page.getByRole("heading", { name: "Quẻ của bạn" })).toBeVisible();
  await expect(page.getByRole("link", { name: "1. Thuần Càn" })).toBeVisible();
  await expect(page.getByRole("link", { name: "44. Thiên Phong Cấu" })).toBeVisible();
  await expect(page.getByText("Trọng tâm: Hào Sơ Cửu, quẻ Càn")).toBeVisible();
  await expect(page.getByText("Câu hỏi: “Nên giữ thái độ nào?”")).toBeVisible();

  await page.getByText("Gieo xu trực tuyến").click();
  await page.getByRole("button", { name: "Gieo lần 1" }).click();
  await expect(page.getByRole("img", { name: /Mặt (dương|âm)/ })).toHaveCount(3);
  await page.getByRole("button", { name: "Gieo nhanh cả sáu" }).click();
  await expect(page.getByRole("heading", { name: "Đọc quẻ thế nào" })).toBeVisible();

  await page.getByText("Theo thời gian (Mai Hoa)").click();
  await page.getByLabel("Ngày dương lịch").fill("10/02/2024");
  await page.getByLabel("Giờ", { exact: true }).selectOption("12");
  await page.getByRole("button", { name: "Lập quẻ" }).click();
  await expect(page.getByRole("link", { name: "4. Sơn Thủy Mông" })).toBeVisible();
  expect(page.url()).not.toContain("thái");
  await expectNoLongTermStorage(page, /thái độ/);
});

test("Kinh Dịch: trang quẻ có đủ sáu hào", async ({ page }) => {
  await page.goto("/kinh-dich/que");
  await page.getByRole("link", { name: /^11 Thái/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Địa Thiên Thái" })).toBeVisible();
  await expect(page.getByText(/^Hào \d: /)).toHaveCount(6);
  await page.getByRole("link", { name: /Quẻ sau/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Thiên Địa Bĩ" })).toBeVisible();
});

test("Phong thủy: xem hướng nhà theo tuổi và số độ la bàn", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/phong-thuy");
  await page.getByRole("link", { name: "Xem hướng hợp tuổi" }).first().click();
  await expect(page).toHaveURL(/\/phong-thuy\/xem-huong$/);
  await page.getByLabel("Ngày sinh (dương lịch)").pressSequentially("31022000");
  await expect(page.getByLabel("Ngày sinh (dương lịch)")).toHaveValue("31/02/2000");
  await page.getByRole("button", { name: "Xem hướng hợp tuổi" }).click();
  await expect(page.getByText(/^Ngày sinh chưa đúng/)).toBeVisible();
  await page.getByLabel("Ngày sinh (dương lịch)").fill("20/05/1990");
  await page.getByLabel("Hướng nhà", { exact: true }).selectOption("nam");
  await page.getByLabel("Năm dự định làm nhà (không bắt buộc)").fill("2026");
  await page.getByRole("button", { name: "Xem hướng hợp tuổi" }).click();
  await expect(page.getByRole("heading", { name: "Kết quả cho nam tuổi Canh Ngọ" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Cung Khảm, Đông tứ mệnh" })).toBeVisible();
  await expect(page.getByRole("img", { name: /La bàn tám hướng cho cung Khảm/ })).toBeVisible();
  await expect(page.getByText("Hướng nhà gặp Diên Niên")).toBeVisible();
  for (const h of ["Gợi ý bố trí theo tuổi bạn", "Màu sắc hợp mệnh Lộ Bàng Thổ", "Năm làm nhà theo tục lệ"]) await expect(page.getByRole("heading", { name: h })).toBeVisible();
  await expect(page.locator("tbody tr")).toHaveCount(10);

  await page.getByText("Nữ", { exact: true }).click();
  await page.getByLabel("Tôi đã đo bằng la bàn, nhập số độ").check();
  await page.getByLabel("Số độ la bàn").fill("21");
  await page.getByRole("button", { name: "Xem hướng hợp tuổi" }).click();
  await expect(page.getByRole("heading", { name: "Cung Cấn, Tây tứ mệnh" })).toBeVisible();
  await expect(page.getByText(/thuộc sơn Quý/)).toBeVisible();
  await expect(page.getByText(/sát ranh giới hai cung/)).toBeVisible();
  expect(page.url()).not.toContain("1990");
  await expectNoLongTermStorage(page, /1990/);
});

test("Phong thủy: nguyên tắc từng phòng và bảng cung mệnh", async ({ page }) => {
  await page.goto("/phong-thuy/nguyen-tac");
  await expect(page.getByRole("heading", { level: 2, name: "Bếp" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Tọa hung hướng cát" })).toBeVisible();
  await page.goto("/phong-thuy/cung-menh");
  const row = page.getByRole("row", { name: /^1990 / });
  await expect(row).toContainText("Canh Ngọ");
  await expect(row).toContainText("Khảm");
  await expect(row).toContainText("Cấn");
});

test("Phong thủy văn phòng: hướng bàn làm việc và tự kiểm tra chỗ ngồi", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/phong-thuy-van-phong");
  await page.getByRole("link", { name: "Xem bàn làm việc hợp tuổi" }).first().click();
  await expect(page).toHaveURL(/\/phong-thuy-van-phong\/ban-lam-viec$/);
  await page.getByLabel("Ngày sinh (dương lịch)").fill("20/05/1990");
  await page.getByText("Tập trung, học hỏi").click();
  await page.getByLabel("Hướng đang ngồi").selectOption("tay");
  await page.getByText("Tự kiểm tra chỗ ngồi").click();
  await page.getByRole("group", { name: "Sau lưng bạn là tường hoặc vách chắc?" }).getByText("Không").click();
  await page.getByRole("group", { name: "Bạn ngồi quay lưng ra cửa ra vào?" }).getByText("Không").click();
  await page.getByRole("button", { name: "Xem bàn làm việc hợp tuổi" }).click();
  await expect(page.getByRole("heading", { name: "Kết quả cho nam tuổi Canh Ngọ" })).toBeVisible();
  await expect(page.getByText(/^Cung Khảm, Đông tứ mệnh/)).toBeVisible();
  await expect(page.getByRole("heading", { name: "Bạn đang ngồi nhìn về Tây" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Có thể điều chỉnh" })).toBeVisible();
  await expect(page.getByText("Không quay lưng ra cửa.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Màu sắc và cây hợp mệnh Lộ Bàng Thổ" })).toBeVisible();

  await page.getByText("Nữ", { exact: true }).click();
  await page.getByLabel("Tôi đã đo bằng la bàn, nhập số độ").check();
  await page.getByLabel("Số độ la bàn").fill("21");
  await page.getByRole("button", { name: "Xem bàn làm việc hợp tuổi" }).click();
  await expect(page.getByRole("heading", { name: "Kết quả cho nữ tuổi Canh Ngọ" })).toBeVisible();
  await expect(page.getByText(/^Cung Cấn, Tây tứ mệnh/)).toBeVisible();
  await expect(page.getByText(/sát ranh giới hai cung/)).toBeVisible();
  expect(page.url()).not.toContain("1990");
  await expectNoLongTermStorage(page, /1990/);
});

test("Phong thủy văn phòng: bố trí và cây hợp mệnh", async ({ page }) => {
  await page.goto("/phong-thuy-van-phong/bo-tri");
  await expect(page.getByRole("heading", { level: 2, name: "Phòng giám đốc, người quản lý" })).toBeVisible();
  await page.goto("/phong-thuy-van-phong/cay-hop-menh");
  await expect(page.getByRole("heading", { level: 2, name: "Mệnh Thủy" })).toBeVisible();
  await expect(page.locator("#tat-ca tbody tr")).toHaveCount(16);
  await page.goto("/phong-thuy-van-phong/kien-thuc/tu-tuong");
  await expect(page.getByRole("cell", { name: "Huyền Vũ" })).toBeVisible();
});

test("Sim số: xem ý nghĩa, hợp mệnh và so sánh", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/sim-so");
  await page.getByRole("link", { name: "Xem ý nghĩa sim" }).first().click();
  await expect(page).toHaveURL(/\/sim-so\/xem-sim$/);
  await page.getByLabel("Số điện thoại").fill("0123");
  await page.getByRole("button", { name: "Xem ý nghĩa sim" }).click();
  await expect(page.getByText(/^Số điện thoại chưa đúng/)).toBeVisible();
  await page.getByLabel("Số điện thoại").fill("+84 912 345 678");
  await page.getByLabel("Ngày sinh chủ thuê bao (không bắt buộc)").fill("20/05/1990");
  await page.getByRole("button", { name: "Xem ý nghĩa sim" }).click();
  await expect(page.getByRole("heading", { name: "Ý nghĩa dãy số" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "0912 345 678" })).toBeVisible();
  await expect(page.getByText("Đầu số gốc của Vinaphone", { exact: false })).toBeVisible();
  await expect(page.getByText("Số tiến …345678")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Quẻ Sơn Thủy Mông" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Sơn Phong Cổ" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "So với mệnh Lộ Bàng Thổ" })).toBeVisible();

  await page.getByRole("button", { name: "Thêm số để so sánh" }).click();
  await page.getByRole("textbox", { name: "Số thứ hai" }).fill("0988 886 666");
  await page.getByRole("button", { name: "Xem ý nghĩa sim" }).click();
  await expect(page.getByRole("heading", { name: "So sánh 2 số" })).toBeVisible();
  await expect(page.getByRole("row", { name: /0988 886 666/ })).toContainText("Tứ quý");
  await page.getByRole("button", { name: "0988 886 666", exact: true }).click();
  await expect(page.getByRole("heading", { name: "0988 886 666" })).toBeVisible();
  expect(page.url()).not.toContain("345");
  await expectNoLongTermStorage(page, /345678|1990/);
});

test("Sim số: ý nghĩa con số và đầu số", async ({ page }) => {
  await page.goto("/sim-so/y-nghia");
  await expect(page.getByRole("heading", { level: 2, name: "Cặp số và cụm số" })).toBeVisible();
  await expect(page.getByRole("row", { name: /^79 Thần tài lớn/ })).toBeVisible();
  await page.goto("/sim-so/dau-so");
  await expect(page.getByRole("heading", { name: "Viettel" })).toBeVisible();
  await expect(page.getByRole("row", { name: /^Viettel 0162 → 032/ })).toBeVisible();
});

test("Biển số xe: xem ô tô, hợp mệnh, so sánh xe máy", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/bien-so-xe");
  await page.getByRole("link", { name: "Xem ý nghĩa biển số" }).first().click();
  await expect(page).toHaveURL(/\/bien-so-xe\/xem-bien$/);
  await page.getByRole("textbox", { name: "Biển số" }).fill("51G-12");
  await page.getByRole("button", { name: "Xem ý nghĩa biển số" }).click();
  await expect(page.getByText(/^Biển số chưa đúng dạng ô tô/)).toBeVisible();
  await page.getByRole("textbox", { name: "Biển số" }).fill("51g-123.45");
  await page.getByLabel("Ngày sinh chủ xe (không bắt buộc)").fill("20/05/1990");
  await page.getByRole("button", { name: "Xem ý nghĩa biển số" }).click();
  await expect(page.getByRole("heading", { name: "Biển số 51G-123.45" })).toBeVisible();
  await expect(page.getByText("51 · TP. Hồ Chí Minh")).toBeVisible();
  await expect(page.getByText("Sảnh tiến 12345")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Quẻ Sơn Thủy Mông" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "So với mệnh Lộ Bàng Thổ" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Màu xe hợp mệnh" })).toBeVisible();

  await page.getByText("Xe máy", { exact: true }).click();
  await page.getByRole("textbox", { name: "Biển số" }).fill("29-B1 686.86");
  await page.getByRole("button", { name: "Thêm biển để so sánh" }).click();
  await page.getByRole("textbox", { name: "Biển thứ hai" }).fill("59x1 99999");
  await page.getByRole("button", { name: "Xem ý nghĩa biển số" }).click();
  await expect(page.getByRole("heading", { name: "So sánh 2 biển" })).toBeVisible();
  await expect(page.getByRole("row", { name: /29-B1 686\.86/ })).toContainText("Số lặp");
  await expect(page.getByRole("row", { name: /59-X1 999\.99/ })).toContainText("Ngũ quý");
  await page.getByRole("button", { name: "59-X1 999.99", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Biển số 59-X1 999.99" })).toBeVisible();
  expect(page.url()).not.toContain("686");
  await expectNoLongTermStorage(page, /12345|68686|1990/);
});

test("Biển số xe: mã tỉnh và màu xe", async ({ page }) => {
  await page.goto("/bien-so-xe/ma-tinh");
  await expect(page.getByText("43Đà Nẵng")).toBeVisible();
  await page.goto("/bien-so-xe/mau-xe");
  await expect(page.getByRole("heading", { name: "Mệnh Kim" })).toBeVisible();
  await page.goto("/bien-so-xe/kien-thuc/cau-tao-bien-so");
  await expect(page.getByRole("cell", { name: "Nền vàng, chữ đen" })).toBeVisible();
});

test("Đặt tên: gợi ý tên cho bé và phân tích họ tên", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/dat-ten");
  await page.getByRole("link", { name: "Gợi ý tên cho bé" }).first().click();
  await expect(page).toHaveURL(/\/dat-ten\/goi-y$/);
  await page.getByLabel("Họ của bé").fill("nguyễn");
  await page.getByLabel("Ngày sinh (dự kiến)").fill("20/05/2026");
  await page.getByText("Xinh đẹp, thanh tao").click();
  await page.getByRole("button", { name: "Gợi ý tên" }).click();
  await expect(page.getByRole("heading", { name: /^\d+ gợi ý$/ })).toBeVisible();
  await expect(page.getByText(/^Bé mệnh Thiên Hà Thủy/)).toBeVisible();
  const cards = page.getByRole("listitem").filter({ hasText: /^Nguyễn / });
  await expect(cards).toHaveCount(12);
  await page.getByRole("button", { name: "Xem thêm gợi ý" }).click();
  await expect(cards).toHaveCount(24);

  await page.goto("/dat-ten/phan-tich");
  await page.getByLabel("Họ và tên").fill("An");
  await page.getByRole("button", { name: "Phân tích tên" }).click();
  await expect(page.getByText(/^Họ tên cần từ 2 đến 6 chữ/)).toBeVisible();
  await page.getByLabel("Họ và tên").fill("nguyễn minh anh");
  await page.getByLabel("Ngày sinh (không bắt buộc)").fill("20/05/1990");
  await page.getByRole("button", { name: "Phân tích tên" }).click();
  await expect(page.getByRole("heading", { name: "Nguyễn Minh Anh" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Ngũ hành và mệnh Lộ Bàng Thổ" })).toBeVisible();
  await expect(page.getByText("Minh: bằng")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Con số của tên" })).toBeVisible();
  expect(page.url()).not.toMatch(/minh|1990/i);
  await expectNoLongTermStorage(page, /Minh Anh|1990/);
});

test("Đặt tên: từ điển lọc theo hành và nghĩa", async ({ page }) => {
  await page.goto("/dat-ten/tu-dien");
  await page.getByLabel("Hành").selectOption("thuy");
  await expect(page.getByText("Sông lớn")).toBeVisible();
  await expect(page.getByText("Hoa lan")).toHaveCount(0);
  await page.getByLabel("Tìm chữ hoặc nghĩa").fill("bien");
  await expect(page.getByText("Biển lớn, đại dương")).toBeVisible();
  await expect(page.getByText("Sông lớn")).toHaveCount(0);
});

test("Lịch vạn niên: lịch tháng, xem ngày và chọn ngày tốt", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/lich-van-nien");
  await expect(page.getByRole("heading", { level: 1, name: "Lịch vạn niên" })).toBeVisible();
  await page.getByLabel("Năm", { exact: true }).fill("2026");
  await page.getByLabel("Tháng", { exact: true }).selectOption("2");
  await expect(page.getByRole("heading", { name: "Tháng 2/2026" })).toBeVisible();
  await page.getByRole("button", { name: /17\/02\/2026/ }).click();
  const detail = page.getByRole("region", { name: "Chi tiết ngày đã chọn" });
  await expect(detail.getByText("Tết Nguyên Đán")).toBeVisible();
  await expect(detail.getByText(/năm Bính Ngọ$/)).toBeVisible();
  await page.getByRole("button", { name: "Tháng sau" }).click();
  await expect(page.getByRole("heading", { name: "Tháng 3/2026" })).toBeVisible();

  await page.goto("/lich-van-nien/xem-ngay");
  await page.getByText("Âm lịch", { exact: true }).click();
  await page.getByLabel("Ngày âm").fill("15");
  await page.getByLabel("Tháng âm").fill("8");
  await page.getByLabel("Năm âm").fill("2026");
  await page.getByRole("button", { name: "Xem ngày" }).click();
  await expect(page.getByRole("article", { name: "Ngày 25/09/2026" })).toBeVisible();
  await expect(page.getByText("Tết Trung thu")).toBeVisible();
  await page.getByRole("button", { name: "Ngày sau" }).click();
  await expect(page.getByRole("article", { name: "Ngày 26/09/2026" })).toBeVisible();

  await page.goto("/lich-van-nien/ngay-tot");
  await page.getByText("Khai trương, mở hàng").click();
  await page.getByLabel("Từ tháng").selectOption("1");
  await page.getByLabel("Năm", { exact: true }).fill("2027");
  await page.getByLabel("Trong vòng").selectOption("3");
  await page.getByLabel("Năm sinh").fill("1990");
  await page.getByRole("button", { name: "Tìm ngày" }).click();
  await expect(page.getByRole("heading", { name: /^\d+ ngày hợp việc khai trương, mở hàng$/ })).toBeVisible();
  await expect(page.getByText(/không xung tuổi Ngọ/)).toBeVisible();
  expect(page.url()).not.toMatch(/1990/);
});

test("Lịch vạn niên: tiết khí và ngày lễ theo năm", async ({ page }) => {
  await page.goto("/lich-van-nien/tiet-khi");
  await page.getByLabel("Năm", { exact: true }).fill("2026");
  await expect(page.getByRole("row", { name: /Đông chí/ })).toContainText("22/12/2026");
  await page.getByRole("button", { name: "Năm sau" }).click();
  await expect(page.getByRole("row", { name: /Lập xuân/ })).toContainText("/02/2027");

  await page.goto("/lich-van-nien/ngay-le");
  await page.getByLabel("Năm", { exact: true }).fill("2026");
  await expect(page.getByText(/Tết Nguyên Đán năm Bính Ngọ rơi vào 17\/02\/2026/)).toBeVisible();
  await page.getByText("Lễ âm lịch").click();
  await expect(page.getByText("Tết Trung thu")).toBeVisible();
  await expect(page.getByText("Quốc khánh")).toHaveCount(0);
});

test("nút về đầu trang hiện khi cuộn xuống và đưa về đầu", async ({ page }) => {
  await page.goto("/lich-van-nien/kien-thuc/can-chi");
  const btn = page.getByRole("button", { name: "Về đầu trang" });
  await expect(btn).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(btn).toBeVisible();
  await btn.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(btn).toBeHidden();
});

test("Chiêm tinh: lập bản đồ sao và đọc các phần", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/chiem-tinh");
  await page.getByRole("link", { name: "Lập bản đồ sao" }).first().click();
  await expect(page).toHaveURL(/\/chiem-tinh\/lap-ban-do$/);
  await castAstro(page);
  await expect(page).toHaveURL(/\/chiem-tinh\/ket-qua$/);
  // 20/05/1990 09:30 Hà Nội: Mặt Trời ở cuối Kim Ngưu.
  await expect(page.getByRole("heading", { name: "Mặt Trời ở Kim Ngưu" })).toBeVisible();
  await expect(page.getByRole("img", { name: /Vòng bản đồ sao/ })).toBeVisible();
  for (const h of ["Bộ ba chính", "Các hành tinh", "Mười hai nhà", "Góc chiếu", "Cân bằng nguyên tố", "Cách tính"]) {
    await expect(page.getByRole("heading", { name: h, exact: true })).toBeVisible();
  }
  await page.reload();
  await expect(page.getByRole("heading", { name: "Mặt Trời ở Kim Ngưu" })).toBeVisible();
});

test("Tình duyên: so hai người và đọc các phần", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/tinh-duyen");
  await page.getByRole("link", { name: "Xem tình duyên" }).first().click();
  await expect(page).toHaveURL(/\/tinh-duyen\/xem$/);
  await castCompat(page);
  await expect(page).toHaveURL(/\/tinh-duyen\/ket-qua$/);
  // 15/01/1993 còn trước Tết nên Bình tuổi Nhâm Thân; Canh Ngọ (Lộ Bàng Thổ) sinh Nhâm Thân (Kiếm Phong Kim).
  await expect(page.getByText("Nhâm Thân (1992)")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Mệnh nạp âm: Tương sinh" })).toBeVisible();
  for (const h of ["Tổng quan", "Xem tuổi", "Cung phi Bát trạch", "Bát Tự", "Thần số học", "Năm cưới theo tục lệ", "Gợi ý trò chuyện"]) {
    await expect(page.getByRole("heading", { name: h, exact: true })).toBeVisible();
  }
  await page.reload();
  await expect(page.getByRole("heading", { name: "Mệnh nạp âm: Tương sinh" })).toBeVisible();
});

test("Thần số học: tính các con số và đọc các phần", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/than-so-hoc");
  await page.getByRole("link", { name: "Tính thần số học" }).first().click();
  await expect(page).toHaveURL(/\/than-so-hoc\/tinh$/);
  await castNumerology(page);
  await expect(page).toHaveURL(/\/than-so-hoc\/ket-qua$/);
  // 20/05/1990, "Trần An": chủ đạo 8, sứ mệnh 5 (đã kiểm ở unit test).
  await expect(page.getByRole("heading", { name: "Số 8: Người tổ chức" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Sứ mệnh: 5" })).toBeVisible();
  await expect(page.getByRole("table", { name: /Biểu đồ ngày sinh/ })).toBeVisible();
  for (const h of ["Các con số từ tên", "Biểu đồ ngày sinh", "Đỉnh cao và thử thách", "Năm cá nhân", "Cách tính"]) {
    await expect(page.getByRole("heading", { name: h, exact: true })).toBeVisible();
  }
  await page.reload();
  await expect(page.getByRole("heading", { name: "Số 8: Người tổ chức" })).toBeVisible();
});

test("Bát Tự: lập tứ trụ và đọc các phần", async ({ page }) => {
  await unlockAll(page);
  await page.goto("/");
  await page.getByRole("link", { name: "Lập Bát Tự" }).first().click();
  await expect(page).toHaveURL(/\/bat-tu\/lap-la-so$/);
  await castBazi(page);
  await expect(page).toHaveURL(/\/bat-tu\/ket-qua$/);
  // 20/05/1990 09:30 giờ Việt Nam: Canh Ngọ, Tân Tỵ, Ất Dậu, Tân Tỵ (đã đối chiếu lunar-typescript).
  const table = page.getByRole("table", { name: /Tứ trụ/ });
  for (const c of ["Canh", "Ngọ", "Tân", "Tỵ", "Ất", "Dậu"]) await expect(table.getByText(c, { exact: true }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Ất Mộc – hoa cỏ, dây leo" })).toBeVisible();
  for (const h of ["Mùa sinh và sức mạnh", "Thập thần", "Đại vận", "Lưu niên", "Cơ sở và quy ước"]) {
    await expect(page.getByRole("heading", { name: h, exact: true })).toBeVisible();
  }
  await page.reload();
  await expect(page.getByRole("heading", { name: "Ất Mộc – hoa cỏ, dây leo" })).toBeVisible();
});

test("Trang chủ → Tử Vi → nhập → lá số → chi tiết cung", async ({ page }) => {
  await unlockAll(page);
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
  await expect(page.getByText("Quy tắc", { exact: true }).first()).toBeVisible();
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

test("không để lộ ngày sinh ra URL hay bộ nhớ lâu dài; chỉ giữ trong thẻ đang mở", async ({ page }) => {
  await castChart(page);
  expect(page.url()).not.toContain("1990");
  await expectNoLongTermStorage(page, /1990|Bình/);
  expect(await page.context().cookies()).toEqual([]);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Lá số của Bình" })).toBeVisible();
  // Thẻ mới (như sau khi đóng thẻ cũ) không còn kết quả.
  const other = await page.context().newPage();
  await other.goto("/tu-vi/ket-qua");
  await expect(other.getByText("Chưa có lá số để xem")).toBeVisible();
  await other.close();
});

test("khách xem phần tóm tắt, phần đầy đủ mời tạo tài khoản", async ({ page }) => {
  await castBazi(page);
  await expect(page.getByRole("table", { name: /Tứ trụ/ })).toBeVisible();
  const panel = page.getByRole("region", { name: "Phần cần mở bằng lượt xem" });
  await expect(panel).toBeVisible();
  await expect(page.getByRole("heading", { name: "Thập thần", exact: true })).toHaveCount(0);
  if (supabaseConfigured) {
    await expect(panel.getByRole("link", { name: "Tạo tài khoản, nhận 1 lượt" })).toHaveAttribute("href", "/dang-ky?tiep=%2Fbat-tu%2Fket-qua");
  }
  await page.goto("/premium");
  await expect(page.getByRole("heading", { level: 1, name: "Mua lượt xem" })).toBeVisible();
  for (const p of ["20.000đ", "100.000đ", "149.000đ"]) await expect(page.getByText(p, { exact: true })).toBeVisible();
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
  test.skip(supabaseConfigured, "Đã cấu hình Supabase trong .env");
  for (const path of ["/dang-nhap", "/dang-ky", "/ho-so-cua-toi", "/ho-so-cua-toi/them", "/bao-cao-cua-toi", "/lich-su-tra-cuu", "/tai-khoan"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { name: "Tài khoản chưa được cấu hình" })).toBeVisible();
  }
});

test("trang quản trị: khách chưa đăng nhập không xem được", async ({ page }) => {
  for (const path of ["/admin", "/admin/nguoi-dung", "/admin/don-hang", "/admin/quan-tri-vien", "/admin/thong-ke", "/admin/nguoi-dung/aaaaaaaa-0000-4000-8000-000000000001"]) {
    await page.goto(path);
    if (supabaseConfigured) await expect(page).toHaveURL(/\/dang-nhap\?tiep=%2Fadmin/);
    else await expect(page.getByRole("heading", { name: "Tài khoản chưa được cấu hình" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Quản trị" })).toHaveCount(0);
  }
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
  for (const path of ["/tu-vi/ket-qua", "/bat-tu/ket-qua", "/than-so-hoc/ket-qua", "/tinh-duyen/ket-qua", "/chiem-tinh/ket-qua", "/tro-ly-ai", "/dang-nhap", "/tai-khoan"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  }
  for (const path of ["/", "/tu-vi", "/tu-vi/kien-thuc/12-cung", "/bat-tu", "/bat-tu/kien-thuc/thap-than", "/than-so-hoc", "/than-so-hoc/kien-thuc/bieu-do-ngay-sinh", "/tinh-duyen", "/tinh-duyen/kien-thuc/cung-phi-bat-trach", "/chiem-tinh", "/chiem-tinh/kien-thuc/goc-chieu", "/tarot", "/tarot/bai/ngoi-sao", "/tarot/kien-thuc/la-nguoc", "/kinh-dich", "/kinh-dich/que/11-dia-thien-thai", "/kinh-dich/kien-thuc/bat-quai", "/phong-thuy", "/phong-thuy/xem-huong", "/phong-thuy/nguyen-tac", "/phong-thuy/kien-thuc/bat-trach", "/phong-thuy-van-phong", "/phong-thuy-van-phong/ban-lam-viec", "/phong-thuy-van-phong/cay-hop-menh", "/phong-thuy-van-phong/kien-thuc/tu-tuong", "/sim-so", "/sim-so/xem-sim", "/sim-so/y-nghia", "/sim-so/kien-thuc/que-kinh-dich-sim", "/bien-so-xe", "/bien-so-xe/xem-bien", "/bien-so-xe/ma-tinh", "/bien-so-xe/kien-thuc/mau-xe-hop-menh", "/dat-ten", "/dat-ten/goi-y", "/dat-ten/tu-dien", "/dat-ten/kien-thuc/kieng-huy", "/lich-van-nien", "/lich-van-nien/ngay-tot", "/lich-van-nien/tiet-khi", "/lich-van-nien/kien-thuc/hoang-dao-hac-dao", "/kien-thuc"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
  }
});

test("mọi liên kết nội bộ trên Trang chủ đều mở được", async ({ page, request }) => {
  await page.goto("/");
  const hrefs = await page.locator("a[href^='/']").evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute("href")!.split("#")[0]))]);
  expect(hrefs.length).toBeGreaterThan(15);
  for (const h of hrefs) expect((await request.get(h)).status(), h).toBe(200);
});

test("không tràn ngang và không có lỗi tiếp cận nghiêm trọng", async ({ page }) => {
  await unlockAll(page);
  test.setTimeout(400_000);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const check = async (label: string) => {
    // So với độ rộng thiết bị: trình duyệt di động tự nới khung nhìn khi trang tràn, nên innerWidth không đáng tin.
    const width = page.viewportSize()!.width;
    expect(await page.evaluate(() => document.documentElement.scrollWidth), label).toBeLessThanOrEqual(width);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${label} ${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
  };
  for (const path of ["/", "/tu-vi", "/tu-vi/lap-la-so", "/tu-vi/kien-thuc/ngu-hanh", "/tra-cuu", "/bat-tu", "/bat-tu/lap-la-so", "/bat-tu/kien-thuc/tang-can", "/than-so-hoc", "/than-so-hoc/tinh", "/than-so-hoc/kien-thuc/con-so-chu-dao", "/tinh-duyen", "/tinh-duyen/xem", "/tinh-duyen/kien-thuc/cung-phi-bat-trach", "/chiem-tinh", "/chiem-tinh/lap-ban-do", "/chiem-tinh/kien-thuc/12-cung-hoang-dao", "/tarot", "/tarot/rut-bai", "/tarot/bai", "/tarot/bai/10-kiem", "/tarot/kien-thuc/cac-trai-bai", "/kinh-dich", "/kinh-dich/gieo-que", "/kinh-dich/que", "/kinh-dich/que/1-thuan-can", "/kinh-dich/kien-thuc/64-que", "/phong-thuy", "/phong-thuy/xem-huong", "/phong-thuy/nguyen-tac", "/phong-thuy/cung-menh", "/phong-thuy/kien-thuc/xac-dinh-huong-nha", "/phong-thuy-van-phong", "/phong-thuy-van-phong/ban-lam-viec", "/phong-thuy-van-phong/bo-tri", "/phong-thuy-van-phong/cay-hop-menh", "/phong-thuy-van-phong/kien-thuc/cay-xanh-van-phong", "/sim-so", "/sim-so/xem-sim", "/sim-so/y-nghia", "/sim-so/dau-so", "/sim-so/kien-thuc/dau-so-nha-mang", "/bien-so-xe", "/bien-so-xe/xem-bien", "/bien-so-xe/ma-tinh", "/bien-so-xe/mau-xe", "/bien-so-xe/kien-thuc/cac-dang-bien-dep", "/dat-ten", "/dat-ten/goi-y", "/dat-ten/phan-tich", "/dat-ten/tu-dien", "/dat-ten/kien-thuc/han-viet-trong-ten", "/lich-van-nien", "/lich-van-nien/xem-ngay", "/lich-van-nien/ngay-tot", "/lich-van-nien/tiet-khi", "/lich-van-nien/ngay-le", "/lich-van-nien/kien-thuc/nhi-thap-bat-tu", "/dieu-khoan", "/chinh-sach-thanh-toan", "/premium", "/dang-nhap"]) {
    await page.goto(path);
    await check(path);
  }
  await castChart(page);
  await check("/tu-vi/ket-qua");
  await castBazi(page);
  await check("/bat-tu/ket-qua");
  await castNumerology(page);
  await check("/than-so-hoc/ket-qua");
  await castCompat(page);
  await check("/tinh-duyen/ket-qua");
  await castAstro(page);
  await check("/chiem-tinh/ket-qua");
  await page.goto("/tarot/rut-bai");
  await page.getByText("Mười lá: Chữ thập Celtic").click();
  await page.getByRole("button", { name: "Xáo bài" }).click();
  await check("/tarot/rut-bai (chọn lá)");
  await page.getByRole("button", { name: "Chọn giúp tôi" }).click();
  await page.getByRole("button", { name: "Lật tất cả" }).click();
  await expect(page.getByRole("heading", { name: "Nhìn tổng thể" })).toBeVisible();
  await check("/tarot/rut-bai (kết quả)");
  await page.goto("/kinh-dich/gieo-que");
  await page.getByRole("button", { name: "Gieo lần 1" }).click();
  await check("/kinh-dich/gieo-que (đang gieo)");
  await page.getByRole("button", { name: "Gieo nhanh cả sáu" }).click();
  await check("/kinh-dich/gieo-que (kết quả)");
  await page.getByText("Theo thời gian (Mai Hoa)").click();
  await check("/kinh-dich/gieo-que (Mai Hoa)");
  await page.goto("/phong-thuy/xem-huong");
  await page.getByLabel("Ngày sinh (dương lịch)").fill("20/05/1990");
  await page.getByLabel("Hướng nhà", { exact: true }).selectOption("tay-nam");
  await page.getByRole("button", { name: "Xem hướng hợp tuổi" }).click();
  await expect(page.getByRole("heading", { name: "Năm làm nhà theo tục lệ" })).toBeVisible();
  await check("/phong-thuy/xem-huong (kết quả)");
  await page.goto("/phong-thuy-van-phong/ban-lam-viec");
  await page.getByLabel("Ngày sinh (dương lịch)").fill("20/05/1990");
  await page.getByLabel("Hướng đang ngồi").selectOption("tay");
  await page.getByText("Tự kiểm tra chỗ ngồi").click();
  await page.getByRole("group", { name: "Sau lưng bạn là tường hoặc vách chắc?" }).getByText("Không").click();
  await page.getByRole("button", { name: "Xem bàn làm việc hợp tuổi" }).click();
  await expect(page.getByRole("heading", { name: "Chỗ ngồi của bạn" })).toBeVisible();
  await check("/phong-thuy-van-phong/ban-lam-viec (kết quả)");
  await page.goto("/sim-so/xem-sim");
  await page.getByLabel("Số điện thoại").fill("0912345678");
  await page.getByLabel("Ngày sinh chủ thuê bao (không bắt buộc)").fill("20/05/1990");
  await page.getByRole("button", { name: "Thêm số để so sánh" }).click();
  await page.getByRole("textbox", { name: "Số thứ hai" }).fill("0988886666");
  await page.getByRole("button", { name: "Xem ý nghĩa sim" }).click();
  await expect(page.getByRole("heading", { name: "So sánh 2 số" })).toBeVisible();
  await check("/sim-so/xem-sim (kết quả)");
  await page.goto("/bien-so-xe/xem-bien");
  await page.getByRole("textbox", { name: "Biển số" }).fill("51G12345");
  await page.getByLabel("Ngày sinh chủ xe (không bắt buộc)").fill("20/05/1990");
  await page.getByRole("button", { name: "Thêm biển để so sánh" }).click();
  await page.getByRole("textbox", { name: "Biển thứ hai" }).fill("30A99999");
  await page.getByRole("button", { name: "Xem ý nghĩa biển số" }).click();
  await expect(page.getByRole("heading", { name: "So sánh 2 biển" })).toBeVisible();
  await check("/bien-so-xe/xem-bien (kết quả)");
  await page.goto("/dat-ten/goi-y");
  await page.getByLabel("Họ của bé").fill("Trần");
  await page.getByLabel("Ngày sinh (dự kiến)").fill("20/05/2026");
  await page.getByText("Thông minh, học giỏi").click();
  await page.getByRole("button", { name: "Gợi ý tên" }).click();
  await expect(page.getByRole("heading", { name: /gợi ý$/ })).toBeVisible();
  await check("/dat-ten/goi-y (kết quả)");
  await page.goto("/dat-ten/phan-tich");
  await page.getByLabel("Họ và tên").fill("Trần Bảo An");
  await page.getByLabel("Ngày sinh (không bắt buộc)").fill("20/05/2024");
  await page.getByRole("button", { name: "Phân tích tên" }).click();
  await expect(page.getByRole("heading", { name: "Âm điệu" })).toBeVisible();
  await check("/dat-ten/phan-tich (kết quả)");
  await page.goto("/lich-van-nien/xem-ngay");
  await page.getByLabel("Ngày dương lịch").fill("17/02/2026");
  await page.getByRole("button", { name: "Xem ngày" }).click();
  await expect(page.getByRole("article", { name: "Ngày 17/02/2026" })).toBeVisible();
  await check("/lich-van-nien/xem-ngay (kết quả)");
  await page.goto("/lich-van-nien/ngay-tot");
  await page.getByRole("button", { name: "Tìm ngày" }).click();
  await expect(page.getByRole("heading", { name: /ngày hợp việc/ })).toBeVisible();
  await check("/lich-van-nien/ngay-tot (kết quả)");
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
