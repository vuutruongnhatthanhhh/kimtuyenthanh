"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { rateLimit, TOO_MANY } from "@/lib/security/rate-limit";
import type { FormState } from "@/modules/account/actions";
import { confirmOrder } from "@/modules/billing/server/orders";
import { assertAdmin } from "./server/guard";
import { isUuid } from "./server/queries";

const DENIED = { error: "Bạn không có quyền làm việc này." } as const;
const FAILED: FormState = { error: "Chưa lưu được. Vui lòng thử lại." };

const note = z.string().trim().max(300, "Ghi chú tối đa 300 ký tự.");
const userId = z.string().refine(isUuid, "Người dùng không hợp lệ.");

async function guard() {
  if (!(await rateLimit("admin", 60, 60_000))) return { error: TOO_MANY } as const;
  const admin = await assertAdmin();
  return admin ?? DENIED;
}

const revalidateUser = (id: string) => {
  revalidatePath("/admin", "layout");
  revalidatePath(`/admin/nguoi-dung/${id}`);
};

/** Cộng hoặc trừ lượt. Bắt buộc ghi lý do để nhật ký đọc được về sau. */
export async function adjustCredits(_prev: FormState, form: FormData): Promise<FormState> {
  const g = await guard();
  if ("error" in g) return g;
  const parsed = z.object({
    user: userId,
    mode: z.enum(["cong", "tru"]),
    amount: z.coerce.number().int("Số lượt phải là số nguyên.").min(1, "Nhập số lượt từ 1 trở lên.").max(10_000, "Tối đa 10.000 lượt mỗi lần."),
    note: note.min(3, "Ghi lý do (ít nhất 3 ký tự)."),
  }).safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { user, mode, amount } = parsed.data;
  const { data, error } = await g.db.rpc("admin_adjust_credits", { p_admin: g.user.id, p_user: user, p_delta: mode === "cong" ? amount : -amount, p_note: parsed.data.note });
  if (error) return error.message.includes("check") || error.code === "23514" ? { error: "Không trừ được nhiều hơn số lượt người này đang có." } : FAILED;
  revalidateUser(user);
  return { success: `Đã ${mode === "cong" ? "cộng" : "trừ"} ${amount} lượt. Số lượt hiện tại: ${data}.` };
}

/** Gia hạn gói tháng thêm N ngày, hoặc hủy gói tháng. */
export async function setUnlimited(_prev: FormState, form: FormData): Promise<FormState> {
  const g = await guard();
  if ("error" in g) return g;
  const parsed = z.object({
    user: userId,
    days: z.coerce.number().int("Số ngày phải là số nguyên.").min(0).max(3650, "Tối đa 3650 ngày mỗi lần."),
    note: note.min(3, "Ghi lý do (ít nhất 3 ký tự)."),
  }).safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { user, days } = parsed.data;
  const { error } = await g.db.rpc("admin_set_unlimited", { p_admin: g.user.id, p_user: user, p_days: days, p_note: parsed.data.note });
  if (error) return FAILED;
  revalidateUser(user);
  return { success: days === 0 ? "Đã hủy gói tháng." : `Đã gia hạn gói tháng thêm ${days} ngày.` };
}

export async function grantAdmin(_prev: FormState, form: FormData): Promise<FormState> {
  const g = await guard();
  if ("error" in g) return g;
  const parsed = z.string().trim().email("Email chưa đúng định dạng.").max(254).safeParse(form.get("email"));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { data, error } = await g.db.rpc("admin_grant", { p_admin: g.user.id, p_email: parsed.data });
  if (error) return FAILED;
  if (data === "not_found") return { error: "Chưa có tài khoản nào dùng email này. Người đó cần đăng ký trước." };
  if (data === "already") return { error: "Người này đã là quản trị viên." };
  revalidatePath("/admin", "layout");
  return { success: `Đã thêm ${parsed.data} làm quản trị viên.` };
}

export async function revokeAdmin(_prev: FormState, form: FormData): Promise<FormState> {
  const g = await guard();
  if ("error" in g) return g;
  const parsed = userId.safeParse(form.get("user"));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { data, error } = await g.db.rpc("admin_revoke", { p_admin: g.user.id, p_user: parsed.data });
  if (error) return FAILED;
  if (data === "self") return { error: "Không tự gỡ quyền của chính mình được. Nhờ quản trị viên khác làm." };
  if (data === "not_admin") return { error: "Người này không còn là quản trị viên." };
  revalidatePath("/admin", "layout");
  return { success: "Đã gỡ quyền quản trị." };
}

/** Hỏi lại cổng thanh toán trạng thái thật của một đơn đang chờ; đã trả tiền thì cộng lượt (chỉ một lần). */
export async function recheckOrder(_prev: FormState, form: FormData): Promise<FormState> {
  const g = await guard();
  if ("error" in g) return g;
  const code = Number(form.get("order"));
  if (!Number.isSafeInteger(code) || code <= 0) return { error: "Mã đơn không hợp lệ." };
  const status = await confirmOrder(code);
  revalidatePath("/admin", "layout");
  const text = { paid: "Đơn đã thanh toán, lượt đã được cộng.", pending: "Ngân hàng chưa báo nhận được tiền cho đơn này.", canceled: "Đơn đã bị hủy hoặc hết hạn.", "not-found": "Không tìm thấy đơn.", unavailable: "Thanh toán chưa được cấu hình." }[status];
  return status === "paid" || status === "canceled" ? { success: text } : { error: text };
}

/** Đánh dấu / bỏ đánh dấu tài khoản nội bộ (không tính vào Tổng quan). */
export async function setInternal(_prev: FormState, form: FormData): Promise<FormState> {
  const g = await guard();
  if ("error" in g) return g;
  const parsed = userId.safeParse(form.get("user"));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const on = form.get("on") === "1";
  const { error } = await g.db.rpc("admin_set_internal", { p_admin: g.user.id, p_user: parsed.data, p_internal: on });
  if (error) return FAILED;
  revalidateUser(parsed.data);
  return { success: on ? "Đã đánh dấu tài khoản nội bộ." : "Đã bỏ đánh dấu nội bộ." };
}

/** Đánh dấu / bỏ đánh dấu đơn test (không tính vào Tổng quan). Không đổi trạng thái hay số lượt của đơn. */
export async function setOrderTest(_prev: FormState, form: FormData): Promise<FormState> {
  const g = await guard();
  if ("error" in g) return g;
  const code = Number(form.get("order"));
  if (!Number.isSafeInteger(code) || code <= 0) return { error: "Mã đơn không hợp lệ." };
  const on = form.get("on") === "1";
  const { error } = await g.db.rpc("admin_set_order_test", { p_admin: g.user.id, p_order: code, p_test: on });
  if (error) return FAILED;
  revalidatePath("/admin", "layout");
  return { success: on ? "Đã đánh dấu đơn test." : "Đã bỏ đánh dấu đơn test." };
}
