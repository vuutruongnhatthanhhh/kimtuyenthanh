/**
 * Quy tắc theo dõi quảng cáo (Meta Pixel): bật ở đâu, gửi sự kiện nào, ở trang nào, với tham số gì.
 * Thuần logic, không đụng tới trình duyệt, để kiểm thử được. Mọi danh sách ở đây là ALLOWLIST:
 * thứ gì không có tên ở đây thì không được gửi.
 *
 * Nguyên tắc: Kim Tuyền Thanh là website huyền học, nên KHÔNG gửi bất kỳ trang công cụ, trang kết quả,
 * trang kiến thức theo chủ đề (tử vi, tình duyên, tarot…) hay trang tài khoản nào sang Meta. Chỉ các trang
 * chung (trang chủ, bảng giá, giới thiệu, chính sách, liên hệ) và hai trang của luồng thanh toán.
 */

export const PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim();

/** Tên miền chính thức. Có thể đổi qua NEXT_PUBLIC_META_PIXEL_HOSTS (phân cách bằng dấu phẩy). */
export const PIXEL_HOSTS = (process.env.NEXT_PUBLIC_META_PIXEL_HOSTS || "kimtuyenthanh.com,www.kimtuyenthanh.com")
  .split(",")
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);

/** Pixel chỉ chạy ở bản production, có Pixel ID hợp lệ và đang ở đúng tên miền chính thức. */
export function pixelEnabledFor(hostname: string, id = PIXEL_ID, hosts = PIXEL_HOSTS, env = process.env.NODE_ENV) {
  return env === "production" && /^\d{10,20}$/.test(id) && hosts.includes(hostname.toLowerCase());
}

export type PixelEvent = "PageView" | "CompleteRegistration" | "InitiateCheckout" | "Purchase";

/** Trang chung, không lộ người dùng quan tâm chủ đề nào. */
export const PUBLIC_PATHS = ["/", "/premium", "/gioi-thieu", "/lien-he", "/dieu-khoan", "/chinh-sach-bao-mat", "/chinh-sach-thanh-toan", "/gioi-han-trach-nhiem"] as const;

/** Tham số quảng cáo được phép có trên URL. Gặp tham số khác thì không gửi gì ở trang đó. */
const AD_PARAMS = ["fbclid", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

const RULES: Record<PixelEvent, { paths: readonly string[]; params: readonly string[] }> = {
  PageView: { paths: PUBLIC_PATHS, params: AD_PARAMS },
  CompleteRegistration: { paths: PUBLIC_PATHS, params: AD_PARAMS },
  InitiateCheckout: { paths: ["/premium"], params: AD_PARAMS },
  // Mã đơn (số ngẫu nhiên, không phải dữ liệu cá nhân) nằm trên URL trang kết quả thanh toán.
  Purchase: { paths: ["/premium/ket-qua"], params: ["ma"] },
};

const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

/** Sự kiện này có được gửi ở URL này không. Xét cả đường dẫn lẫn từng tham số trên URL. */
export function allowedAt(event: PixelEvent, url: { pathname: string; search: string; hash?: string }) {
  const rule = RULES[event];
  if (!rule || !rule.paths.includes(normalize(url.pathname))) return false;
  if (url.hash && url.hash !== "#") return false;
  for (const key of new URLSearchParams(url.search).keys()) if (!rule.params.includes(key)) return false;
  return true;
}

export interface PixelParams { value?: number; currency?: "VND" }

/**
 * Chỉ giữ giá trị và đơn vị tiền. Không có tên gói, tên dịch vụ, email hay bất kỳ trường nào khác.
 * Số tiền phải là số nguyên dương hợp lệ (lấy từ đơn trong cơ sở dữ liệu).
 */
export function cleanParams(event: PixelEvent, params?: PixelParams): Record<string, string | number> | null {
  if (event === "PageView" || event === "CompleteRegistration") return {};
  const value = params?.value;
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value <= 0) return null;
  return { value, currency: "VND" };
}
