import { serviceBySlug } from "@/config/services";
import { formatVnd, packageById } from "@/modules/billing/plans";

const MODULE_NAMES: Record<string, string> = { "van-phong": "Phong thủy văn phòng", "dat-ten-goi-y": "Gợi ý tên", "dat-ten-phan-tich": "Phân tích tên", "ngay-tot": "Chọn ngày tốt" };
/** Tên hiển thị của mã module trong bảng unlocks. */
export const moduleName = (m: string) => MODULE_NAMES[m] ?? serviceBySlug(m)?.name ?? m;

const dateTime = new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** Giờ Việt Nam, dạng dd/mm/yyyy hh:mm. */
export const fmtDateTime = (iso: string | null | undefined) => (iso ? dateTime.format(new Date(iso)) : "—");
export const fmtMoney = (n: number) => formatVnd(n);
export const packageName = (id: string) => packageById(id)?.name ?? id;

export const ORDER_STATUS: Record<string, { label: string; className: string }> = {
  paid: { label: "Đã thanh toán", className: "text-moc" },
  pending: { label: "Chờ thanh toán", className: "text-gold-soft" },
  canceled: { label: "Đã hủy", className: "text-muted" },
};

export const isUnlimitedActive = (until: string | null, now = Date.now()) => !!until && Date.parse(until) > now;
