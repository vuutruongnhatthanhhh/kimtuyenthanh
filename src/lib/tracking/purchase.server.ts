import "server-only";
import { getBillingDb } from "@/lib/supabase/admin";

/**
 * Dữ liệu cho sự kiện Purchase của Meta Pixel: chỉ khi đơn đã được ghi nhận thanh toán (status = paid) trong cơ sở dữ liệu,
 * thuộc đúng người đang đăng nhập, thanh toán trong 24 giờ qua (mở lại trang cũ không gửi lại), không phải đơn test
 * và không thuộc tài khoản nội bộ. Số tiền lấy từ đơn.
 */
export async function paidOrderForTracking(orderCode: number, userId: string): Promise<{ orderCode: number; amount: number } | null> {
  const db = getBillingDb();
  if (!db) return null;
  const { data: order, error } = await db.from("billing_orders").select("order_code, amount, status, paid_at, is_test").eq("order_code", orderCode).eq("user_id", userId).maybeSingle();
  if (error || !order || order.status !== "paid" || order.is_test || !order.paid_at) return null;
  if (Date.now() - Date.parse(order.paid_at) > 24 * 3600_000) return null;
  const { data: internal, error: internalError } = await db.from("internal_accounts").select("user_id").eq("user_id", userId).maybeSingle();
  if (internalError || internal) return null;
  return { orderCode: order.order_code, amount: order.amount };
}
