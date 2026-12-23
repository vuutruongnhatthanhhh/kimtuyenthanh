/** Kênh liên hệ hỗ trợ (tạm thời). Đổi ở đây là đổi trên cả trang Liên hệ và chân trang. */
export const CONTACT = {
  facebook: "https://www.facebook.com/profile.php?id=61597861763344",
  tiktok: "https://www.tiktok.com/@kimtuyenthanh2026",
  zaloPhone: "0812303471",
  email: "contact@kimtuyenthanh.com",
} as const;

export const zaloUrl = (phone: string) => `https://zalo.me/${phone}`;
/** 0812303471 → 0812 303 471 */
export const formatPhone = (p: string) => p.replace(/^(\d{4})(\d{3})(\d+)$/, "$1 $2 $3");
