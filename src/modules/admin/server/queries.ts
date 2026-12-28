import "server-only";
import type { getAdminDb } from "@/lib/supabase/admin";
import type { AdminOrderRow, AdminUserRow } from "@/types/database.types";

type Db = NonNullable<ReturnType<typeof getAdminDb>>;

export const PAGE_SIZE = 50;

/** Số trang từ tham số ?trang= (bắt đầu từ 1). */
export const pageFrom = (raw: string | string[] | undefined) => {
  const n = Number(Array.isArray(raw) ? raw[0] : raw);
  return Number.isInteger(n) && n > 0 && n < 10_000 ? n : 1;
};
export const textFrom = (raw: string | string[] | undefined) => (Array.isArray(raw) ? raw[0] : raw)?.trim().slice(0, 100) ?? "";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (s: string) => UUID.test(s);

export async function getStats(db: Db) {
  const { data } = await db.rpc("admin_stats");
  const s = data?.[0];
  return s ? { users: Number(s.user_count), paidTotal: Number(s.paid_total), paidCount: Number(s.paid_count), activeUnlimited: Number(s.active_unlimited), pending: Number(s.pending_count) } : null;
}

export async function listUsers(db: Db, search: string, page: number): Promise<{ rows: AdminUserRow[]; total: number } | null> {
  const { data, error } = await db.rpc("admin_list_users", { p_search: search || null, p_limit: PAGE_SIZE, p_offset: (page - 1) * PAGE_SIZE });
  if (error) return null;
  return { rows: data ?? [], total: Number(data?.[0]?.total_count ?? 0) };
}

export async function getUser(db: Db, id: string): Promise<AdminUserRow | null> {
  if (!isUuid(id)) return null;
  const { data } = await db.rpc("admin_list_users", { p_user: id, p_limit: 1 });
  return data?.[0] ?? null;
}

export async function listOrders(db: Db, opts: { status?: string; user?: string; search?: string; page?: number; limit?: number }): Promise<{ rows: AdminOrderRow[]; total: number } | null> {
  const limit = opts.limit ?? PAGE_SIZE;
  const { data, error } = await db.rpc("admin_list_orders", {
    p_status: opts.status || null, p_user: opts.user ?? null, p_search: opts.search || null, p_limit: limit, p_offset: ((opts.page ?? 1) - 1) * limit,
  });
  if (error) return null;
  return { rows: data ?? [], total: Number(data?.[0]?.total_count ?? 0) };
}

/** Số kết quả đã mở theo từng công cụ. Không đọc mã kết quả (fingerprint). */
export async function unlockStats(db: Db, userId: string) {
  const { data } = await db.from("unlocks").select("module, via").eq("user_id", userId).limit(5000);
  const by = new Map<string, number>();
  for (const r of data ?? []) by.set(r.module, (by.get(r.module) ?? 0) + 1);
  return [...by].sort((a, b) => b[1] - a[1]);
}

/** Lượt mở kết quả và số người mở theo từng module trong days ngày gần nhất (null: toàn bộ). Lỗi (vd. chưa chạy migration) trả null. */
export async function unlockStatsByModule(db: Db, days: number | null) {
  const { data, error } = await db.rpc("admin_unlock_stats", { p_days: days });
  if (error) return null;
  return (data ?? []).map((r) => ({ module: r.module, unlocks: Number(r.unlock_count), users: Number(r.user_count) }));
}

export async function auditFor(db: Db, userId: string) {
  const { data } = await db.from("admin_audit_log").select("id, admin_email, action, detail, note, created_at").eq("target_user_id", userId).order("created_at", { ascending: false }).limit(50);
  return data ?? [];
}

export async function recentAudit(db: Db) {
  const { data } = await db.from("admin_audit_log").select("id, admin_email, target_user_id, target_email, action, detail, note, created_at").order("created_at", { ascending: false }).limit(20);
  return data ?? [];
}

export async function listAdmins(db: Db) {
  const { data } = await db.rpc("admin_list_admins");
  return data ?? [];
}
