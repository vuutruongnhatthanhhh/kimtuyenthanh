import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { Database } from "@/types/database.types";
import { getSupabaseConfig } from "./config";

/** Client theo phiên đăng nhập của người dùng; mọi truy vấn đều chịu RLS. */
export async function getServerClient() {
  const config = getSupabaseConfig();
  if (!config) return null;
  const store = await cookies();
  return createServerClient<Database>(config.url, config.key, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) store.set(name, value, options);
        } catch {
          // Server Component không được ghi cookie; proxy.ts đã làm mới phiên.
        }
      },
    },
  });
}

/**
 * Phiên đã xác thực với máy chủ Supabase (không tin cookie đơn thuần).
 * cache: trong một lần dựng trang, gọi nhiều lần cũng chỉ hỏi Supabase một lần.
 */
export const getSession = cache(async () => {
  const supabase = await getServerClient();
  if (!supabase) return { supabase: null, user: null } as const;
  const { data } = await supabase.auth.getUser();
  return { supabase, user: data.user } as const;
});

/** Dùng cho trang cần đăng nhập. Trả về null khi Supabase chưa được cấu hình. */
export async function requireSession(nextPath: string) {
  const { supabase, user } = await getSession();
  if (!supabase) return null;
  if (!user) redirect(`/dang-nhap?tiep=${encodeURIComponent(nextPath)}`);
  return { supabase, user };
}
