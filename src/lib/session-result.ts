"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Giữ kết quả trong sessionStorage của tab đang mở: tải lại trang vẫn còn, ĐÓNG TAB LÀ MẤT.
 * Không dùng localStorage, cookie hay URL. Đăng xuất thì xóa hết (clearSessionResults).
 */
const PREFIX = "kts:";

function read<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

/** Như useState, nhưng nhớ qua lần tải lại trang. `ready` báo đã đọc xong bộ nhớ của tab. */
export function useSessionResult<T>(key: string): [T | null, (v: T | null) => void, boolean] {
  const [state, setState] = useState<{ value: T | null; ready: boolean }>({ value: null, ready: false });
  useEffect(() => {
    // Đọc sau khi hydrate để HTML máy chủ và trình duyệt khớp nhau.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState({ value: read<T>(key), ready: true });
  }, [key]);
  const set = useCallback(
    (v: T | null) => {
      setState({ value: v, ready: true });
      try {
        if (v === null) sessionStorage.removeItem(PREFIX + key);
        else sessionStorage.setItem(PREFIX + key, JSON.stringify(v));
      } catch {
        // Bộ nhớ đầy hoặc bị chặn: vẫn dùng được trong lần xem này.
      }
    },
    [key],
  );
  return [state.value, set, state.ready];
}

export function rememberSession(key: string, value: string) {
  try {
    sessionStorage.setItem(PREFIX + key, value);
  } catch {}
}
export function recallSession(key: string) {
  try {
    return sessionStorage.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

/** Xóa mọi kết quả đã giữ trong tab (khi đăng xuất). */
export function clearSessionResults() {
  try {
    for (const k of Object.keys(sessionStorage)) if (k.startsWith(PREFIX)) sessionStorage.removeItem(k);
  } catch {}
}
