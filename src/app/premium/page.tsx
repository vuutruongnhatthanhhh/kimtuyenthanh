import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { getSession } from "@/lib/supabase/server";
import { getWallet } from "@/modules/billing/actions";
import { Pricing } from "@/modules/billing/components/pricing";
import { WalletCard } from "@/modules/billing/components/wallet-card";

export const metadata = pageMeta("Mua lượt xem", "Bảng giá lượt xem kết quả đầy đủ trên Kim Tuyền Thanh: 1 lượt, 10 lượt hoặc gói tháng không giới hạn số lượt xem trong 30 ngày.", "/premium");
export const dynamic = "force-dynamic";

export default async function PremiumPage() {
  const { user } = await getSession();
  const wallet = user ? await getWallet() : null;
  return (
    <Page
      title="Mua lượt xem"
      lead="Nhập thông tin và xem phần tóm tắt luôn miễn phí. Mỗi lượt mở đầy đủ một kết quả; mở rồi thì xem lại với đúng thông tin đó không tốn thêm lượt."
    >
      <div className="space-y-12">
        {wallet && <WalletCard wallet={wallet} />}
        {!user && <p className="text-soft">Tài khoản mới được tặng 1 lượt. <Link href="/dang-ky?tiep=%2Fpremium" className="text-gold-soft underline underline-offset-4">Tạo tài khoản miễn phí</Link></p>}
        <Pricing signedIn={!!user} />
        <section aria-labelledby="luu-y" className="max-w-[68ch] space-y-2 text-sm text-muted">
          <h2 id="luu-y" className="font-display text-xl text-soft">Lưu ý</h2>
          <p>Thanh toán bằng chuyển khoản ngân hàng qua mã VietQR: mở ứng dụng ngân hàng, quét mã là xong. Kim Tuyền Thanh không nhận và không lưu thông tin thẻ hay tài khoản ngân hàng của bạn.</p>
          <p>Lượt được cộng tự động ngay khi thanh toán thành công. Gói tháng: trong 30 ngày kể từ lúc thanh toán, bạn mở bao nhiêu kết quả cũng được mà không bị trừ lượt; mua thêm khi còn hạn thì cộng nối tiếp 30 ngày.</p>
          <p>Nội dung trên Kim Tuyền Thanh mang tính văn hóa và tham khảo. Xem <Link href="/chinh-sach-thanh-toan" className="underline underline-offset-4 hover:text-soft">Chính sách thanh toán</Link>.</p>
        </section>
      </div>
    </Page>
  );
}
