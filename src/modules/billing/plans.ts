/** Bảng giá. Số tiền ở đây là nguồn duy nhất: máy chủ tạo đơn payOS theo bảng này, không tin số tiền trình duyệt gửi. */
export const PACKAGES = [
  { id: "le-1", name: "1 lượt", price: 20_000, detail: "Mở đầy đủ một kết quả" },
  { id: "goi-10", name: "10 lượt", price: 100_000, detail: "10.000đ mỗi lượt, dùng dần không hết hạn" },
  { id: "thang", name: "Gói tháng", price: 149_000, detail: "Không giới hạn số lượt xem trong 30 ngày" },
] as const;
export type PackageId = (typeof PACKAGES)[number]["id"];
export const packageById = (id: string) => PACKAGES.find((p) => p.id === id);

export const formatVnd = (n: number) => `${n.toLocaleString("vi-VN")}đ`;

/** Mã module dùng khi ghi nhận kết quả đã mở. */
export type ModuleId =
  | "tu-vi" | "bat-tu" | "than-so-hoc" | "chiem-tinh" | "tinh-duyen" | "tarot" | "kinh-dich"
  | "phong-thuy" | "van-phong" | "sim-so" | "bien-so-xe" | "dat-ten-goi-y" | "dat-ten-phan-tich" | "ngay-tot" | "van-han";

/** Mọi module có kết quả mở bằng lượt. */
export const UNLOCK_MODULES: readonly ModuleId[] = ["tu-vi", "bat-tu", "than-so-hoc", "chiem-tinh", "tinh-duyen", "tarot", "kinh-dich", "phong-thuy", "van-phong", "sim-so", "bien-so-xe", "dat-ten-goi-y", "dat-ten-phan-tich", "ngay-tot", "van-han"];

export interface Wallet { balance: number; unlimitedUntil: string | null }

export type UnlockStatus = "checking" | "guest" | "locked" | "unlocked" | "unavailable";
export interface UnlockState { status: Exclude<UnlockStatus, "checking">; wallet?: Wallet; error?: string }

export const hasUnlimited = (w: Wallet | undefined | null, now = Date.now()) => !!w?.unlimitedUntil && Date.parse(w.unlimitedUntil) > now;
