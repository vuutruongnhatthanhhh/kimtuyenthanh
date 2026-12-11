"use client";

import type { User } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { getBrowserClient } from "@/lib/supabase/client";

/** undefined: đang kiểm tra; null: chưa đăng nhập hoặc chưa cấu hình. Chỉ dùng để hiển thị, không dùng để phân quyền. */
export function useUser(): User | null | undefined {
  const [user, setUser] = useState<User | null | undefined>(() => (getBrowserClient() ? undefined : null));
  useEffect(() => {
    const supabase = getBrowserClient();
    if (!supabase) return;
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);
  return user;
}
