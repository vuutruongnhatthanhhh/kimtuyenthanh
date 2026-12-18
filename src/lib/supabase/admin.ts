import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";
import { getSupabaseConfig } from "./config";

/**
 * Client đặc quyền, CHỈ dùng để tạo liên kết xác nhận email và đặt lại mật khẩu
 * (auth.admin.generateLink), để Kim Tuyền Thanh tự gửi email qua SMTP. Không dùng cho
 * truy vấn dữ liệu người dùng: các thao tác đó luôn đi qua client theo phiên (RLS).
 */
export function getAdminAuth() {
  const config = getSupabaseConfig();
  const key = (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)?.trim();
  if (!config || !key) return null;
  return createClient<Database>(config.url, key, { auth: { persistSession: false, autoRefreshToken: false } }).auth.admin;
}

/**
 * Client đặc quyền CHỈ cho thanh toán: tạo đơn và ghi nhận đơn đã trả tiền (hàm grant_order).
 * Webhook payOS không có phiên đăng nhập, và việc cộng lượt không được để người dùng tự gọi.
 * Không dùng cho bất kỳ truy vấn nào khác.
 */
export function getBillingDb() {
  return privileged();
}

/**
 * Client đặc quyền CHỈ cho trang quản trị. Chỉ gọi sau khi requireAdmin / assertAdmin
 * (src/modules/admin/server/guard.ts) đã xác nhận người đăng nhập là quản trị viên.
 */
export function getAdminDb() {
  return privileged();
}

function privileged() {
  const config = getSupabaseConfig();
  const key = (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)?.trim();
  if (!config || !key) return null;
  return createClient<Database>(config.url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
