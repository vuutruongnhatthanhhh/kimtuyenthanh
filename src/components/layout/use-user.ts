"use client";

import type { User } from "@supabase/supabase-js";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/client";

/**
 * undefined: đang kiểm tra; null: chưa đăng nhập hoặc chưa cấu hình. Chỉ dùng để hiển thị, không dùng để phân quyền.
 * Đăng nhập, đăng xuất chạy bằng Server Action (máy chủ ghi cookie rồi chuyển trang), nên client trong trình duyệt
 * không nhận sự kiện đổi phiên: đọc lại phiên từ cookie mỗi lần đổi trang.
 */
export function useUser(): User | null | undefined {
  const [user, setUser] = useState<User | null | undefined>(() => (getBrowserClient() ? undefined : null));
  const pathname = usePathname();

  useEffect(() => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    let alive = true;
    supabase.auth.getSession().then(({ data }) => {
      if (alive) setUser(data.session?.user ?? null);
    });
    return () => {
      alive = false;
    };
  }, [pathname]);

  return user;
}
