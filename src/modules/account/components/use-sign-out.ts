"use client";

import { useRouter } from "next/navigation";
import { clearSessionResults } from "@/lib/session-result";
import { getBrowserClient } from "@/lib/supabase/client";
import { signOut } from "../actions";

/**
 * Đăng xuất: máy chủ thu hồi phiên và xóa cookie trước, rồi báo client trong trình duyệt (scope local, không gọi mạng)
 * để header, thanh bên đổi ngay, kể cả khi đang đứng ở trang chủ. Kết quả giữ trong thẻ cũng bị xóa.
 */
export function useSignOut() {
  const router = useRouter();
  return async () => {
    clearSessionResults();
    await signOut();
    await getBrowserClient()?.auth.signOut({ scope: "local" }).catch(() => {});
    router.replace("/");
    router.refresh();
  };
}
