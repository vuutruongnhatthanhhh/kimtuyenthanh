/** Chạy logic Pixel phía trình duyệt trên một "trình duyệt" giả lập tối thiểu; không gọi mạng. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

type Call = unknown[];
let calls: Call[];
let scripts: { src?: string; referrerPolicy?: string }[];
let store: Map<string, string>;

async function load(url = "https://kimtuyenthanh.com/premium/ket-qua?ma=1734567890123456") {
  const u = new URL(url);
  store = new Map();
  calls = [];
  scripts = [];
  const win = {
    location: { hostname: u.hostname, pathname: u.pathname, search: u.search, hash: u.hash },
    localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) },
    dispatchEvent: () => true,
  } as unknown as Window & typeof globalThis;
  vi.stubGlobal("window", win);
  vi.stubGlobal("document", { cookie: "", head: { appendChild: (s: object) => scripts.push(s) }, createElement: () => ({}) });
  vi.stubEnv("NODE_ENV", "production");
  vi.stubEnv("NEXT_PUBLIC_META_PIXEL_ID", "1739407124560042");
  vi.resetModules();
  const consent = await import("./consent");
  const pixel = await import("./meta-pixel");
  // Thay script thật của Meta: ghi lại mọi lời gọi fbq.
  const spy = () => { if (win.fbq && !win.fbq.callMethod) { win.fbq.callMethod = (...a: unknown[]) => calls.push(a); for (const a of win.fbq.queue.splice(0)) calls.push(a); } };
  return { consent, pixel, win, spy };
}

beforeEach(() => vi.unstubAllGlobals());
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

describe("Meta Pixel trên trình duyệt", () => {
  it("chưa đồng ý thì không tải script, không gọi gì", async () => {
    const { pixel, win } = await load();
    expect(pixel.trackPurchase(1734567890123456, 100000)).toBe(false);
    expect(win.fbq).toBeUndefined();
    expect(scripts).toEqual([]);
  });

  it("Purchase: gửi một lần với value thật, VND, eventID theo mã đơn; tải lại không gửi lại", async () => {
    const { consent, pixel, win, spy } = await load();
    consent.writeConsent("granted");
    expect(pixel.trackPurchase(1734567890123456, 100000)).toBe(true);
    spy();
    expect(scripts).toHaveLength(1);
    expect(scripts[0]).toMatchObject({ src: "https://connect.facebook.net/en_US/fbevents.js", referrerPolicy: "strict-origin" });
    expect(win.fbq?.disablePushState).toBe(true);
    expect(calls).toEqual([
      ["set", "autoConfig", false, "1739407124560042"],
      ["init", "1739407124560042"],
      ["track", "Purchase", { value: 100000, currency: "VND" }, { eventID: "order-1734567890123456" }],
    ]);
    // Lần mở trang sau (cùng trình duyệt): đã nhớ mã đơn.
    expect(pixel.trackPurchase(1734567890123456, 100000)).toBe(false);
    expect(calls).toHaveLength(3);
    expect(JSON.parse(store.get("ktt-px-purchases")!)).toEqual([1734567890123456]);
  });

  it("Purchase không gửi ở trang khác, kể cả trang quản trị", async () => {
    for (const url of ["https://kimtuyenthanh.com/premium", "https://kimtuyenthanh.com/admin/don-hang", "https://kimtuyenthanh.com/tu-vi/ket-qua"]) {
      const { consent, pixel } = await load(url);
      consent.writeConsent("granted");
      expect(pixel.trackPurchase(1, 20000), url).toBe(false);
    }
  });

  it("tên miền khác (bản thử, vercel.app) thì không chạy dù đã đồng ý", async () => {
    const { consent, pixel, win } = await load("https://kimtuyenthanh.vercel.app/premium/ket-qua?ma=1");
    consent.writeConsent("granted");
    expect(pixel.trackPurchase(1, 20000)).toBe(false);
    expect(win.fbq).toBeUndefined();
  });

  it("init không kèm dữ liệu người dùng; script chỉ chèn một lần", async () => {
    const { consent, pixel, spy } = await load("https://kimtuyenthanh.com/");
    consent.writeConsent("granted");
    expect(pixel.track("PageView")).toBe(true);
    expect(pixel.track("PageView")).toBe(true);
    spy();
    expect(scripts).toHaveLength(1);
    expect(calls.filter((c) => c[0] === "init")).toEqual([["init", "1739407124560042"]]);
  });

  it("rút lại đồng ý: báo revoke cho Pixel và không gửi tiếp", async () => {
    const { consent, pixel, spy } = await load("https://kimtuyenthanh.com/");
    consent.writeConsent("granted");
    pixel.track("PageView");
    spy();
    pixel.revokePixel();
    consent.writeConsent("denied");
    expect(pixel.track("PageView")).toBe(false);
    expect(calls.at(-1)).toEqual(["consent", "revoke"]);
  });
});
