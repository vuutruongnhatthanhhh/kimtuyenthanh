import { NextResponse, type NextRequest } from "next/server";
import { confirmOrder } from "@/modules/billing/server/orders";
import { getPayOS } from "@/modules/billing/server/payos";

/** payOS gọi GET để kiểm tra địa chỉ webhook. */
export function GET() {
  return NextResponse.json({ ok: true });
}

/**
 * Webhook payOS: kiểm tra chữ ký, rồi hỏi lại payOS trạng thái thật (confirmOrder) chứ không tin nội dung webhook.
 * Đơn không thuộc Kim Tuyền Thanh thì bỏ qua và trả 200. Không ghi log nội dung thanh toán.
 */
export async function POST(req: NextRequest) {
  const payos = getPayOS();
  if (!payos) return NextResponse.json({ error: "NOT_CONFIGURED" }, { status: 503 });
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }
  let data: { orderCode?: number };
  try {
    data = await payos.webhooks.verify(body as Parameters<typeof payos.webhooks.verify>[0]);
  } catch {
    return NextResponse.json({ error: "INVALID_SIGNATURE" }, { status: 401 });
  }
  const orderCode = Number(data?.orderCode);
  if (!Number.isSafeInteger(orderCode) || orderCode <= 0) return NextResponse.json({ ok: true });
  const status = await confirmOrder(orderCode);
  // Lỗi tạm thời (chưa hỏi được payOS) thì trả 500 để payOS gửi lại.
  if (status === "unavailable") return NextResponse.json({ error: "RETRY" }, { status: 500 });
  return NextResponse.json({ ok: true });
}
