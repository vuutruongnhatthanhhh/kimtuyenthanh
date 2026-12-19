import "server-only";
import { getSupabaseConfig } from "./config";

/**
 * Đăng nhập Google đã được bật trong Supabase (Authentication → Providers) chưa.
 * Đọc trang cài đặt công khai của Supabase Auth, nhớ 5 phút. Lỗi mạng thì coi như chưa bật để không hiện nút hỏng.
 */
export async function isGoogleEnabled(): Promise<boolean> {
  const config = getSupabaseConfig();
  if (!config) return false;
  try {
    const res = await fetch(`${config.url}/auth/v1/settings`, { headers: { apikey: config.key }, next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return false;
    const data = (await res.json()) as { external?: { google?: boolean } };
    return data.external?.google === true;
  } catch {
    return false;
  }
}
