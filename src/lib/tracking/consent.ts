/**
 * Lựa chọn của người dùng về cookie quảng cáo. Lưu trong localStorage của trình duyệt (chỉ chữ "granted"
 * hoặc "denied" kèm phiên bản chính sách), không gửi lên máy chủ. Chưa chọn thì coi như từ chối.
 */
const KEY = "ktt-consent-ads";
const VERSION = "1";
const EVENT = "ktt-consent-change";

export type AdsConsent = "granted" | "denied" | null;

export function readConsent(): AdsConsent {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === `granted:${VERSION}`) return "granted";
    if (raw === `denied:${VERSION}`) return "denied";
  } catch {
    // Trình duyệt chặn bộ nhớ: coi như chưa đồng ý.
  }
  return null;
}

export function writeConsent(value: AdsConsent) {
  try {
    if (value) window.localStorage.setItem(KEY, `${value}:${VERSION}`);
    else window.localStorage.removeItem(KEY);
  } catch {
    // Không lưu được thì lựa chọn chỉ có hiệu lực trong lần mở trang này.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function onConsentChange(cb: () => void) {
  const storage = (e: StorageEvent) => { if (e.key === KEY) cb(); };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", storage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", storage);
  };
}
