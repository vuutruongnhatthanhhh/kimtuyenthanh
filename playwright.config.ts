import { defineConfig, devices } from "@playwright/test";

const PORT = 3210;
/** Chạy trên bản build thật, ở chế độ chưa kết nối Supabase. */
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 3,
  retries: 0,
  use: { baseURL: `http://localhost:${PORT}`, locale: "vi-VN", timezoneId: "Asia/Ho_Chi_Minh" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npx next start -p ${PORT}`,
    port: PORT,
    reuseExistingServer: false,
    env: { KNOWLEDGE_POLICY: "preview", NEXT_PUBLIC_APP_URL: `http://localhost:${PORT}` },
  },
});
