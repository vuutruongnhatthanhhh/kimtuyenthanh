/** Chỉ chấp nhận đường dẫn nội bộ, tránh open redirect. */
export function safePath(value: unknown, fallback = "/ho-so-cua-toi"): string {
  return typeof value === "string" && /^\/(?![/\\])[^\\\r\n]*$/.test(value) ? value : fallback;
}
