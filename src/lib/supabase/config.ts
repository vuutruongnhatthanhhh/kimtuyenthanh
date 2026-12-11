/** Trả về cấu hình Supabase, hoặc null khi chưa cung cấp. Không bao giờ ném lỗi lúc build. */
export function getSupabaseConfig(): { url: string; key: string } | null {
  // Next.js chỉ nhúng biến NEXT_PUBLIC_* khi được truy cập trực tiếp như dưới đây.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = (process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)?.trim();
  if (!url || !key) return null;
  try {
    return { url: new URL(url).origin, key };
  } catch {
    return null;
  }
}
export const isSupabaseConfigured = () => getSupabaseConfig() !== null;
