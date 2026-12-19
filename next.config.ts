import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabase = supabaseUrl ? `${supabaseUrl} ${supabaseUrl.replace(/^http/, "ws")}` : "";
// Meta Pixel: chỉ mở CSP cho Meta khi có Pixel ID. Script chỉ được tải sau khi người dùng đồng ý (src/lib/tracking).
const pixel = /^\d{10,20}$/.test(process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "");

const csp = [
  "default-src 'self'",
  // Next.js chèn script khởi tạo nội tuyến; 'unsafe-eval' chỉ cần cho React Refresh khi phát triển.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}${pixel ? " https://connect.facebook.net" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${pixel ? " https://www.facebook.com" : ""}`,
  "font-src 'self' data:",
  `connect-src 'self' ${supabase}${isDev ? " ws:" : ""}${pixel ? " https://www.facebook.com https://connect.facebook.net" : ""}`.trim(),
  "frame-ancestors 'none'",
  "base-uri 'self'",
  // Đăng nhập Google: khi trình duyệt tắt JavaScript, form chuyển hướng qua Supabase Auth rồi tới Google.
  `form-action 'self'${supabaseUrl ? ` ${supabaseUrl}` : ""} https://accounts.google.com`,
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: { root: __dirname },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          // strict-origin: kể cả khi chuyển trang trong website, trang sau chỉ biết tên miền của trang trước (document.referrer),
          // nên Meta Pixel không thể nhận đường dẫn trang công cụ / kết quả qua tham số referrer.
          { key: "Referrer-Policy", value: "strict-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};
export default nextConfig;
