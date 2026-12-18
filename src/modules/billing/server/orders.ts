import "server-only";
import { randomInt } from "node:crypto";
import { after } from "next/server";
import { maskAccount, notifyAdmin, vnTime } from "@/lib/notify/telegram";
import { SITE } from "@/config/site";
import { getBillingDb } from "@/lib/supabase/admin";
import { formatVnd, packageById, type PackageId } from "../plans";
import { getPayOS } from "./payos";

/**
 * Mã đơn ~1,7×10^15 (mili giây × 1000 + số ngẫu nhiên): khác dải mã ~10^14 của tjguard-app
 * nên hai dự án dùng chung tài khoản payOS không trùng mã.
 */
const newOrderCode = () => Date.now() * 1000 + randomInt(1000);

export type CheckoutResult = { ok: true; url: string; orderCode: number; amount: number } | { ok: false; error: string };

export async function createOrder(userId: string, pkgId: PackageId): Promise<CheckoutResult> {
  const pkg = packageById(pkgId);
  const db = getBillingDb();
  const payos = getPayOS();
  if (!pkg) return { ok: false, error: "Gói không hợp lệ." };
  if (!db || !payos) return { ok: false, error: "Thanh toán chưa được cấu hình trên website này." };

  let orderCode = newOrderCode();
  let inserted = false;
  for (let i = 0; i < 3 && !inserted; i++) {
    const { error } = await db.from("billing_orders").insert({ order_code: orderCode, user_id: userId, package: pkg.id, amount: pkg.price });
    if (!error) inserted = true;
    else if (error.code === "23505") orderCode = newOrderCode();
    else return { ok: false, error: "Chưa tạo được đơn. Vui lòng thử lại." };
  }
  if (!inserted) return { ok: false, error: "Chưa tạo được đơn. Vui lòng thử lại." };

  const back = `${SITE.url}/premium/ket-qua?ma=${orderCode}`;
  try {
    const link = await payos.paymentRequests.create({
      orderCode,
      amount: pkg.price,
      description: `KTT${orderCode}`.slice(0, 25),
      items: [{ name: pkg.name, quantity: 1, price: pkg.price }],
      returnUrl: back,
      cancelUrl: back,
    });
    return { ok: true, url: link.checkoutUrl, orderCode, amount: pkg.price };
  } catch (e) {
    await db.from("billing_orders").delete().eq("order_code", orderCode).eq("status", "pending");
    console.error("Không tạo được link payOS:", (e as { code?: string })?.code ?? "unknown");
    return { ok: false, error: "Chưa kết nối được cổng thanh toán. Vui lòng thử lại sau." };
  }
}

export type OrderStatus = "paid" | "pending" | "canceled" | "not-found" | "unavailable";

/**
 * Hỏi payOS trạng thái thật của đơn rồi ghi nhận. Dùng chung cho webhook và trang kết quả thanh toán,
 * nên vẫn cộng lượt đúng kể cả khi webhook đang trỏ về dự án khác. grant_order chỉ cộng một lần.
 */
export async function confirmOrder(orderCode: number, userId?: string): Promise<OrderStatus> {
  const db = getBillingDb();
  const payos = getPayOS();
  if (!db || !payos) return "unavailable";
  let q = db.from("billing_orders").select("order_code, user_id, package, amount, status").eq("order_code", orderCode);
  if (userId) q = q.eq("user_id", userId);
  const { data: order } = await q.maybeSingle();
  if (!order) return "not-found";
  if (order.status !== "pending") return order.status;

  let link;
  try {
    link = await payos.paymentRequests.get(orderCode);
  } catch {
    return "pending";
  }
  if (link.status === "PAID" && link.amountPaid >= order.amount) {
    const { data: granted, error } = await db.rpc("grant_order", { p_order_code: orderCode });
    if (error) return "pending";
    // grant_order chỉ trả true đúng một lần cho mỗi đơn, nên webhook và trang kết quả không báo trùng.
    if (granted === true) after(() => notifyPaid(db, order, link));
    return "paid";
  }
  if (link.status === "CANCELLED" || link.status === "EXPIRED" || link.status === "FAILED") {
    await db.from("billing_orders").update({ status: "canceled" }).eq("order_code", orderCode).eq("status", "pending");
    return "canceled";
  }
  return "pending";
}

type Db = NonNullable<ReturnType<typeof getBillingDb>>;
type PaymentLink = Awaited<ReturnType<NonNullable<ReturnType<typeof getPayOS>>["paymentRequests"]["get"]>>;

/** Báo Telegram: đơn đã thanh toán, kèm nội dung chuyển khoản payOS trả về. */
async function notifyPaid(db: Db, order: { order_code: number; user_id: string; package: string; amount: number }, link: PaymentLink) {
  const [{ data: u }, { data: internal }] = await Promise.all([
    db.auth.admin.getUserById(order.user_id),
    db.from("internal_accounts").select("user_id").eq("user_id", order.user_id).maybeSingle(),
  ]);
  const pkg = packageById(order.package);
  const tx = link.transactions?.at(-1);
  await notifyAdmin([
    `💰 ${SITE.name}: thanh toán thành công`,
    `Mã đơn: KTT${order.order_code}`,
    `Email: ${u?.user?.email ?? order.user_id}`,
    internal && "(Tài khoản nội bộ)",
    `Gói: ${pkg?.name ?? order.package} – ${formatVnd(order.amount)}`,
    `Đã nhận: ${formatVnd(link.amountPaid)}`,
    tx && `Nội dung CK: ${tx.description}`,
    tx && `Mã giao dịch: ${tx.reference}`,
    tx && (tx.counterAccountName || tx.counterAccountBankName) && `Người chuyển: ${[tx.counterAccountName, tx.counterAccountBankName, maskAccount(tx.counterAccountNumber)].filter(Boolean).join(" – ")}`,
    `Lúc: ${tx ? vnTime(tx.transactionDateTime) : vnTime()}`,
    link.transactions && link.transactions.length > 1 && `(${link.transactions.length} giao dịch cho đơn này)`,
  ]);
}
