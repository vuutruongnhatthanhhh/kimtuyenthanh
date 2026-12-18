import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { SITE } from "@/config/site";

/** Cấu hình SMTP từ biến môi trường, hoặc null khi chưa có. Không bao giờ đưa ra trình duyệt. */
function smtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!host || !port || !user || !pass) return null;
  // Brevo đăng nhập SMTP bằng tài khoản riêng (xxx@smtp-brevo.com), khác địa chỉ người nhận thấy.
  // MAIL_FROM là địa chỉ gửi đã xác minh tên miền, ví dụ contact@kimtuyenthanh.com; thiếu thì dùng SMTP_USER như Gmail.
  const from = process.env.MAIL_FROM?.trim() || user;
  return { host, port, user, pass, from };
}

export const isMailConfigured = () => smtpConfig() !== null;

let transporter: Transporter | null = null;

/** Mọi email của Kim Tuyền Thanh đều gửi qua đây (không dùng email mặc định của Supabase). */
export async function sendMail({ to, subject, html, text }: { to: string; subject: string; html: string; text: string }) {
  const c = smtpConfig();
  if (!c) throw new Error("SMTP chưa được cấu hình.");
  transporter ??= nodemailer.createTransport({
    host: c.host,
    port: c.port,
    // Cổng 465 dùng TLS ngay từ đầu; các cổng khác (587) nâng cấp bằng STARTTLS.
    secure: c.port === 465,
    auth: { user: c.user, pass: c.pass },
  });
  // Người nhận bấm Trả lời thì thư về đúng địa chỉ gửi (contact@…), Cloudflare chuyển tiếp tiếp về hộp thư cá nhân.
  await transporter.sendMail({ from: { name: SITE.name, address: c.from }, replyTo: c.from, to, subject, html, text });
}
