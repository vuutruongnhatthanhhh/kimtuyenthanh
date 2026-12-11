import "server-only";
import { headers } from "next/headers";

/**
 * Giới hạn tần suất trong bộ nhớ của từng tiến trình. Đủ chặn lạm dụng cơ bản; khi chạy nhiều
 * instance cần thay bằng kho dùng chung (xem docs/architecture.md).
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

export async function rateLimit(scope: string, limit: number, windowMs: number): Promise<boolean> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "local";
  const key = `${scope}:${ip}`;
  const now = Date.now();
  if (buckets.size > 5000) for (const [k, v] of buckets) if (v.resetAt < now) buckets.delete(k);
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  bucket.count += 1;
  return bucket.count <= limit;
}
export const TOO_MANY = "Bạn thao tác hơi nhanh. Vui lòng đợi một phút rồi thử lại.";
