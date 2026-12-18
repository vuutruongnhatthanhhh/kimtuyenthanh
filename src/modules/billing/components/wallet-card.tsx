import { hasUnlimited, type Wallet } from "../plans";

const fmtDate = (iso: string) => new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

/** Số lượt còn lại và hạn gói tháng. */
export function WalletCard({ wallet }: { wallet: Wallet }) {
  const unlimited = hasUnlimited(wallet);
  return (
    <dl className="grid gap-4 rounded-sm border border-line/70 bg-umber/50 p-5 sm:grid-cols-2">
      <div>
        <dt className="text-sm text-muted">Lượt xem còn lại</dt>
        <dd className="mt-1 font-display text-3xl text-gold-soft">{wallet.balance} lượt</dd>
      </div>
      <div>
        <dt className="text-sm text-muted">Gói tháng</dt>
        <dd className="mt-1 text-soft">{unlimited ? <>Không giới hạn số lượt xem đến <strong className="text-ink">{fmtDate(wallet.unlimitedUntil!)}</strong></> : "Chưa có gói tháng đang dùng"}</dd>
      </div>
    </dl>
  );
}
