import "server-only";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { getAdminDb } from "@/lib/supabase/admin";
import { getSession } from "@/lib/supabase/server";

/**
 * Hỏi cơ sở dữ liệu (hàm is_admin, chạy theo phiên đăng nhập) xem người đang đăng nhập có phải quản trị viên.
 * Không tin cookie, tham số hay dữ liệu trình duyệt gửi lên.
 */
const checkAdmin = cache(async () => {
  const { supabase, user } = await getSession();
  if (!supabase || !user) return { configured: !!supabase, user: null, isAdmin: false } as const;
  const { data, error } = await supabase.rpc("is_admin");
  return { configured: true, user, isAdmin: !error && data === true } as const;
});

/**
 * Cho trang quản trị. Chưa đăng nhập: chuyển tới đăng nhập. Không phải quản trị viên: trang không tồn tại
 * (không để lộ là có trang quản trị). Trả về null khi Supabase hoặc khóa máy chủ chưa được cấu hình.
 */
export async function requireAdmin(nextPath: string) {
  const { configured, user, isAdmin } = await checkAdmin();
  if (!configured) return null;
  if (!user) redirect(`/dang-nhap?tiep=${encodeURIComponent(nextPath)}`);
  if (!isAdmin) notFound();
  const db = getAdminDb();
  return db ? { user, db } : null;
}

/** Cho server action quản trị: luôn kiểm tra lại, vì action gọi được trực tiếp mà không qua trang. */
export async function assertAdmin() {
  const { user, isAdmin } = await checkAdmin();
  if (!user || !isAdmin) return null;
  const db = getAdminDb();
  return db ? { user, db } : null;
}

/** Cho các trang thường (vd. Cài đặt tài khoản) muốn hiện lối vào trang quản trị. */
export async function isCurrentUserAdmin() {
  return (await checkAdmin()).isAdmin;
}
