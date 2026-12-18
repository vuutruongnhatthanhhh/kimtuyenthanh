import "server-only";

/**
 * Gửi tin nhắn báo cho quản trị viên qua bot Telegram.
 * Thiếu TELEGRAM_BOT_TOKEN hoặc TELEGRAM_ADMIN_CHAT_ID thì không làm gì.
 * Không bao giờ ném lỗi ra ngoài và không ghi token vào log: thông báo hỏng không được làm hỏng đăng ký hay thanh toán.
 */
export async function notifyAdmin(lines: Array<string | null | undefined | false>): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID?.trim();
  if (!token || !chatId) return false;
  const text = lines.filter(Boolean).join("\n").slice(0, 4000);
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("Telegram: gửi thông báo thất bại, mã", res.status);
    return res.ok;
  } catch (e) {
    console.error("Telegram: không gửi được thông báo:", (e as Error)?.name ?? "unknown");
    return false;
  }
}

const dateTime = new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" });
/** Giờ Việt Nam. Nhận cả chuỗi "yyyy-mm-dd hh:mm:ss" của payOS (đã là giờ Việt Nam) thì giữ nguyên. */
export const vnTime = (input: Date | string = new Date()) => {
  if (typeof input === "string" && !/[zZ]|[+-]\d\d:?\d\d$/.test(input) && /^\d{4}-\d\d-\d\d[ T]\d\d:\d\d/.test(input)) {
    const [d, t] = input.split(/[ T]/);
    const [y, m, day] = d.split("-");
    return `${day}/${m}/${y} ${t.slice(0, 8)}`;
  }
  const date = input instanceof Date ? input : new Date(input);
  return Number.isNaN(date.getTime()) ? String(input) : dateTime.format(date);
};

/** Che số tài khoản ngân hàng, chỉ giữ 4 số cuối. */
export const maskAccount = (n: string | null | undefined) => (n ? `•••${n.slice(-4)}` : null);
