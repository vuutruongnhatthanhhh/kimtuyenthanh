import "server-only";
import { SITE } from "@/config/site";
import { sendMail } from "./mailer";

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Khung email chung: bảng đơn giản, style nội tuyến để hiển thị ổn trên các trình đọc thư. */
function layout({ preheader, title, intro, button, url, note }: { preheader: string; title: string; intro: string; button: string; url: string; note: string }) {
  const u = escape(url);
  return `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)}</title></head>
<body style="margin:0;background:#17110c;font-family:Arial,Helvetica,sans-serif;color:#2b1d10">
<span style="display:none;max-height:0;overflow:hidden">${escape(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#17110c;padding:32px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#efe3c8;border:1px solid #8b6535;border-radius:4px">
<tr><td style="padding:28px 32px 8px;font-family:Georgia,serif;font-size:26px;color:#5a3d1e">${escape(SITE.name)}</td></tr>
<tr><td style="padding:8px 32px 0;font-family:Georgia,serif;font-size:22px;color:#2b1d10">${escape(title)}</td></tr>
<tr><td style="padding:12px 32px 0;font-size:15px;line-height:1.6">${escape(intro)}</td></tr>
<tr><td style="padding:24px 32px"><a href="${u}" style="display:inline-block;background:#c6a15b;color:#17110c;text-decoration:none;font-weight:bold;padding:12px 24px;border-radius:3px">${escape(button)}</a></td></tr>
<tr><td style="padding:0 32px 8px;font-size:13px;line-height:1.6;color:#6b4d2b">Nếu nút không bấm được, hãy mở liên kết này:<br><a href="${u}" style="color:#6b4d2b;word-break:break-all">${u}</a></td></tr>
<tr><td style="padding:12px 32px 28px;font-size:13px;line-height:1.6;color:#6b4d2b">${escape(note)}</td></tr>
</table>
<p style="font-size:12px;color:#8a7a66;margin:16px 0 0">© ${new Date().getFullYear()} ${escape(SITE.name)} · ${escape(SITE.slogan)}</p>
</td></tr></table></body></html>`;
}

export async function sendConfirmEmail(to: string, url: string) {
  const subject = `Xác nhận tài khoản ${SITE.name}`;
  const intro = "Cảm ơn bạn đã tạo tài khoản. Bấm nút dưới đây để xác nhận email và bắt đầu lưu lá số.";
  const note = "Liên kết chỉ dùng được một lần và sẽ hết hạn sau một thời gian. Nếu bạn không đăng ký, hãy bỏ qua email này.";
  await sendMail({
    to, subject,
    html: layout({ preheader: "Xác nhận email để hoàn tất đăng ký.", title: "Xác nhận email", intro, button: "Xác nhận email", url, note }),
    text: `${intro}\n\n${url}\n\n${note}`,
  });
}

export async function sendPasswordResetEmail(to: string, url: string) {
  const subject = `Đặt lại mật khẩu ${SITE.name}`;
  const intro = "Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản dùng email này. Bấm nút dưới đây để chọn mật khẩu mới.";
  const note = "Liên kết chỉ dùng được một lần và sẽ hết hạn sau một thời gian. Nếu bạn không yêu cầu, hãy bỏ qua email này; mật khẩu hiện tại vẫn giữ nguyên.";
  await sendMail({
    to, subject,
    html: layout({ preheader: "Yêu cầu đặt lại mật khẩu.", title: "Đặt lại mật khẩu", intro, button: "Đặt mật khẩu mới", url, note }),
    text: `${intro}\n\n${url}\n\n${note}`,
  });
}
