import Link from "next/link";
import { Page } from "@/components/shared/page";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import { getWallet } from "@/modules/billing/actions";
import { BackToResult } from "@/modules/billing/components/back-to-result";
import { WalletCard } from "@/modules/billing/components/wallet-card";
import { confirmOrder, type OrderStatus } from "@/modules/billing/server/orders";
import { paidOrderForTracking } from "@/lib/tracking/purchase.server";
import { PurchaseEvent } from "@/modules/billing/components/purchase-event";
import { NotConfigured } from "@/components/shared/not-configured";

export const metadata = pageMeta("Kết quả thanh toán", "Trạng thái đơn mua lượt xem.", "/premium/ket-qua", false);
export const dynamic = "force-dynamic";

const TEXT: Record<OrderStatus, { title: string; body: string }> = {
  paid: { title: "Thanh toán thành công", body: "Lượt xem đã được cộng vào tài khoản của bạn." },
  pending: { title: "Đang chờ thanh toán", body: "Ngân hàng chưa báo nhận được tiền. Nếu bạn đã chuyển khoản, hãy đợi một lát rồi tải lại trang này; lượt sẽ được cộng tự động." },
  canceled: { title: "Đơn đã hủy", body: "Bạn chưa bị trừ tiền. Có thể chọn gói và thanh toán lại bất cứ lúc nào." },
  "not-found": { title: "Không tìm thấy đơn", body: "Mã đơn không đúng hoặc không thuộc tài khoản đang đăng nhập." },
  unavailable: { title: "Chưa kiểm tra được", body: "Không kết nối được cổng thanh toán. Vui lòng tải lại trang sau ít phút; nếu đã trả tiền, lượt sẽ được cộng khi kiểm tra lại." },
};

export default async function PaymentResultPage({ searchParams }: { searchParams: Promise<{ ma?: string }> }) {
  const { ma } = await searchParams;
  const session = await requireSession(`/premium/ket-qua${ma ? `?ma=${encodeURIComponent(ma)}` : ""}`);
  if (!session) return <Page title="Kết quả thanh toán"><NotConfigured /></Page>;
  const code = ma && /^\d{1,19}$/.test(ma) ? Number(ma) : NaN;
  const status: OrderStatus = Number.isSafeInteger(code) ? await confirmOrder(code, session.user.id) : "not-found";
  const [wallet, purchase] = await Promise.all([getWallet(), status === "paid" ? paidOrderForTracking(code, session.user.id) : null]);
  const t = TEXT[status];
  return (
    <Page title={t.title}>
      {purchase && <PurchaseEvent orderCode={purchase.orderCode} amount={purchase.amount} />}
      <div className="max-w-2xl space-y-8">
        <p role="status" className="text-lg text-soft">{t.body}</p>
        {status !== "not-found" && <p className="text-sm text-muted">Mã đơn: <span className="font-mono text-soft">KTT{code}</span>. Cần hỗ trợ, hãy gửi mã này qua <Link href="/lien-he" className="underline underline-offset-2 hover:text-ink">trang Liên hệ</Link>.</p>}
        {wallet && <WalletCard wallet={wallet} />}
        <div className="flex flex-wrap gap-3">
          {status === "paid" ? <BackToResult /> : <Button asChild><Link href="/premium">Về bảng giá</Link></Button>}
          {status === "pending" && <Button asChild variant="outline"><Link href={`/premium/ket-qua?ma=${code}`}>Kiểm tra lại</Link></Button>}
        </div>
      </div>
    </Page>
  );
}
