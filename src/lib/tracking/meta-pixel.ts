/**
 * Meta Pixel phía trình duyệt. Mọi lời gọi đều qua đây; không chỗ nào khác được gọi fbq trực tiếp.
 *
 * - Chỉ tải fbevents.js khi: bản production, đúng tên miền chính thức, người dùng đã đồng ý cookie quảng cáo,
 *   và đang ở một trang trong allowlist (rules.ts). Không dùng thẻ <noscript>.
 * - Tắt tự động cấu hình (autoConfig: nút bấm, microdata, Automatic Advanced Matching) và tự gửi PageView
 *   khi đổi URL (disablePushState); PageView do MetaPixel tự gửi đúng một lần mỗi lần chuyển trang.
 * - fbq('init') không kèm dữ liệu người dùng (không email, số điện thoại…).
 * - Sự kiện chỉ mang value + currency (rules.ts/cleanParams).
 */
import { readConsent } from "./consent";
import { PIXEL_ID, allowedAt, cleanParams, pixelEnabledFor, type PixelEvent, type PixelParams } from "./rules";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Fbq;
  loaded: boolean;
  version: string;
  disablePushState?: boolean;
  allowDuplicatePageViews?: boolean;
};

declare global {
  interface Window { fbq?: Fbq; _fbq?: Fbq }
}

const SRC = "https://connect.facebook.net/en_US/fbevents.js";

export const pixelEnabled = () => typeof window !== "undefined" && pixelEnabledFor(window.location.hostname);

/** Được phép gửi ngay lúc này chưa: bật, đã đồng ý, và sự kiện hợp lệ ở URL hiện tại. */
export function canTrack(event: PixelEvent) {
  return pixelEnabled() && readConsent() === "granted" && allowedAt(event, window.location);
}

/** Tạo fbq và chèn script đúng một lần. Gọi lại nhiều lần không sao. */
function ensureLoaded(): Fbq | null {
  if (!pixelEnabled() || readConsent() !== "granted") return null;
  if (window.fbq) return window.fbq;
  const q = function (...args: unknown[]) {
    if (q.callMethod) q.callMethod(...args);
    else q.queue.push(args);
  } as Fbq;
  q.queue = [];
  q.push = q;
  q.loaded = true;
  q.version = "2.0";
  q.disablePushState = true;
  q.allowDuplicatePageViews = false;
  window.fbq = q;
  window._fbq = q;
  q("set", "autoConfig", false, PIXEL_ID);
  q("init", PIXEL_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = SRC;
  s.referrerPolicy = "strict-origin";
  document.head.appendChild(s);
  return q;
}

/**
 * Gửi một sự kiện nếu được phép. Trả về true nếu đã gửi.
 * eventID giúp Meta bỏ bản trùng (vd. cùng một mã đơn).
 */
export function track(event: PixelEvent, params?: PixelParams, eventID?: string): boolean {
  if (!canTrack(event)) return false;
  const data = cleanParams(event, params);
  if (!data) return false;
  const fbq = ensureLoaded();
  if (!fbq) return false;
  if (eventID) fbq("track", event, data, { eventID });
  else fbq("track", event, data);
  return true;
}

/** Rút lại đồng ý: Pixel ngừng gửi ngay, xóa cookie _fbp/_fbc của Meta trên tên miền này. */
export function revokePixel() {
  window.fbq?.("consent", "revoke");
  const host = window.location.hostname;
  const domains = ["", host, `.${host.replace(/^www\./, "")}`];
  for (const name of ["_fbp", "_fbc"]) {
    for (const d of domains) document.cookie = `${name}=; Max-Age=0; Path=/${d ? `; Domain=${d}` : ""}`;
  }
}

/** Sau khi đồng ý lại trong cùng phiên (Pixel đã tải từ trước và đang bị revoke). */
export function grantPixel() {
  window.fbq?.("consent", "grant");
}

// ---------------------------------------------------------------- Sự kiện nghiệp vụ

/** Đăng ký: máy chủ đặt cookie này khi người dùng bấm liên kết xác minh email của tài khoản mới. */
export const REGISTERED_COOKIE = "ktt_reg";

export const hasRegisteredFlag = () => document.cookie.split("; ").some((c) => c === `${REGISTERED_COOKIE}=1`);
export function clearRegisteredFlag() {
  document.cookie = `${REGISTERED_COOKIE}=; Max-Age=0; Path=/`;
}

/** Bắt đầu thanh toán: đơn đã được máy chủ tạo; value là số tiền của đơn. Đợi một chút để tín hiệu kịp gửi. */
export async function trackInitiateCheckout(orderCode: number, amount: number) {
  if (!track("InitiateCheckout", { value: amount, currency: "VND" }, `checkout-${orderCode}`)) return;
  await new Promise((r) => setTimeout(r, 400));
}

const PURCHASED_KEY = "ktt-px-purchases";

/**
 * Đã thanh toán (máy chủ đã xác nhận). Mỗi mã đơn chỉ gửi một lần trên trình duyệt này
 * (nhớ danh sách mã đơn đã gửi), và luôn kèm eventID theo mã đơn để Meta bỏ bản trùng.
 */
export function trackPurchase(orderCode: number, amount: number): boolean {
  let sent: number[] = [];
  try {
    sent = JSON.parse(window.localStorage.getItem(PURCHASED_KEY) ?? "[]");
    if (!Array.isArray(sent)) sent = [];
  } catch {
    sent = [];
  }
  if (sent.includes(orderCode)) return false;
  if (!track("Purchase", { value: amount, currency: "VND" }, `order-${orderCode}`)) return false;
  try {
    window.localStorage.setItem(PURCHASED_KEY, JSON.stringify([...sent, orderCode].slice(-50)));
  } catch {
    // Không lưu được: eventID vẫn giúp Meta bỏ bản trùng.
  }
  return true;
}
