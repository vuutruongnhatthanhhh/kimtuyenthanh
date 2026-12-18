import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const { maskAccount, notifyAdmin, vnTime } = await import("./telegram");

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("thông báo Telegram", () => {
  it("chưa cấu hình thì không gửi gì", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "");
    vi.stubEnv("TELEGRAM_ADMIN_CHAT_ID", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(await notifyAdmin(["x"])).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("gửi đúng chat, bỏ dòng rỗng, lỗi mạng không ném ra ngoài", async () => {
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "t0k");
    vi.stubEnv("TELEGRAM_ADMIN_CHAT_ID", "42");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    expect(await notifyAdmin(["a", null, false, "b"])).toBe(true);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({ chat_id: "42", text: "a\nb" });
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await notifyAdmin(["a"])).toBe(false);
    expect(log.mock.calls.flat().join(" ")).not.toContain("t0k");
    log.mockRestore();
  });

  it("giờ Việt Nam và che số tài khoản", () => {
    expect(vnTime("2026-12-19 09:05:07")).toBe("19/12/2026 09:05:07");
    expect(vnTime(new Date("2026-12-19T02:05:07Z"))).toContain("09:05:07");
    expect(maskAccount("0123456789")).toBe("•••6789");
    expect(maskAccount(null)).toBeNull();
  });
});
