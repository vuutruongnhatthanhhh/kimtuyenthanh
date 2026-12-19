"use client";

import { LockKeyhole } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { rememberSession } from "@/lib/session-result";
import { trackInitiateCheckout } from "@/lib/tracking/meta-pixel";
import { checkUnlock, startCheckout, unlockResult } from "../actions";
import { formatVnd, hasUnlimited, packageById, type ModuleId, type UnlockStatus, type Wallet } from "../plans";

/** Chuỗi JSON ổn định (khóa sắp xếp) để cùng dữ liệu luôn cho cùng mã băm. */
function stable(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stable).join(",")}]`;
  if (v && typeof v === "object") {
    return `{${Object.keys(v as object).sort().filter((k) => (v as Record<string, unknown>)[k] !== undefined).map((k) => `${JSON.stringify(k)}:${stable((v as Record<string, unknown>)[k])}`).join(",")}}`;
  }
  return JSON.stringify(v ?? null);
}

/** SHA-256 của dữ liệu đã nhập, tính ngay trên trình duyệt. Chỉ mã này được gửi lên máy chủ. */
async function digest(module: string, data: unknown) {
  const bytes = new TextEncoder().encode(`${module}|${stable(data)}`);
  const buf = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Nhớ trong tab những kết quả đã mở để chuyển qua lại không phải hỏi máy chủ lại. */
const opened = new Set<string>();
const backTo = () => `${location.pathname}${location.search}`;

export type Gate = ReturnType<typeof useUnlock>;

/** Trạng thái mở của một kết quả. `data` là những gì xác định kết quả: cùng dữ liệu thì mở một lần là đủ. */
export function useUnlock(module: ModuleId, data: unknown) {
  const key = stable(data);
  const [hash, setHash] = useState<string>();
  const [state, setState] = useState<{ status: UnlockStatus; wallet?: Wallet; error?: string }>({ status: "checking" });
  const [pending, start] = useTransition();

  useEffect(() => {
    let alive = true;
    digest(module, JSON.parse(key)).then(async (h) => {
      if (!alive) return;
      setHash(h);
      if (opened.has(`${module}:${h}`)) return setState({ status: "unlocked" });
      const r = await checkUnlock(module, h).catch(() => ({ status: "unavailable" as const, error: "Không kết nối được máy chủ." }));
      if (!alive) return;
      // Mở nhờ gói tháng thì không nhớ: hết hạn là phải khóa lại, nên lần sau hỏi lại máy chủ.
      if (r.status === "unlocked" && !hasUnlimited(r.wallet)) opened.add(`${module}:${h}`);
      setState(r);
    });
    return () => {
      alive = false;
    };
  }, [module, key]);

  const unlock = () => {
    if (!hash) return;
    start(async () => {
      const r = await unlockResult(module, hash).catch(() => ({ status: "locked" as const, error: "Không kết nối được máy chủ. Vui lòng thử lại." }));
      if (r.status === "unlocked") opened.add(`${module}:${hash}`);
      setState(r);
    });
  };
  return { ...state, unlocked: state.status === "unlocked", pending, ready: !!hash, unlock };
}

const single = packageById("le-1")!;
const pack10 = packageById("goi-10")!;
const monthly = packageById("thang")!;
/** Tiết kiệm khi mua gói 10 lượt so với mua lẻ 10 lần, và số lượt mà gói tháng bắt đầu lợi hơn mua lẻ. */
const SAVE_10 = single.price * 10 - pack10.price;
const MONTHLY_BREAK_EVEN = Math.floor(monthly.price / single.price) + 1;

/** Mua ngay 1 lượt: tạo đơn payOS rồi chuyển thẳng sang trang thanh toán, xong quay lại được kết quả đang xem. */
function BuySingleButton() {
  const router = useRouter();
  const [busy, start] = useTransition();
  const [error, setError] = useState("");
  const buy = () => {
    setError("");
    start(async () => {
      const r = await startCheckout(single.id).catch(() => ({ ok: false as const, error: "Không kết nối được máy chủ. Vui lòng thử lại.", needLogin: false }));
      if (r.ok) {
        rememberSession("back", backTo());
        await trackInitiateCheckout(r.orderCode, r.amount);
        window.location.assign(r.url);
        return;
      }
      if (r.needLogin) return router.push(`/dang-nhap?tiep=${encodeURIComponent(backTo())}`);
      setError(r.error);
    });
  };
  return (
    <>
      <Button variant="gold" onClick={buy} disabled={busy}>{busy ? "Đang mở trang thanh toán…" : `Mua 1 lượt – ${formatVnd(single.price)}`}</Button>
      {error && <p role="alert" className="basis-full text-danger">{error}</p>}
    </>
  );
}

/** Khung mời mở phần còn lại. */
export function PaywallPanel({ gate, what = "phần luận giải còn lại" }: { gate: Gate; what?: string }) {
  if (gate.unlocked) return null;
  const balance = gate.wallet?.balance ?? 0;
  const unlimited = hasUnlimited(gate.wallet);
  const next = encodeURIComponent(typeof location === "undefined" ? "/" : backTo());
  return (
    <section aria-label="Phần cần mở bằng lượt xem" className="no-print relative mt-12">
      <div aria-hidden="true" className="space-y-3 opacity-60 blur-[3px] select-none">
        {["w-11/12", "w-full", "w-4/5", "w-full", "w-3/5"].map((w, i) => <Skeleton key={i} className={`h-4 ${w} animate-none`} />)}
      </div>
      <div className="relative -mt-16 rounded-sm border border-gold/40 bg-umber/95 p-6 shadow-xl sm:p-8">
        {gate.status === "checking" ? (
          <div role="status" className="space-y-3"><span className="sr-only">Đang kiểm tra…</span><Skeleton className="h-6 w-2/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-10 w-44" /></div>
        ) : (
          <>
            <div className="flex items-start gap-3">
              <LockKeyhole className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium tracking-wide text-gold uppercase">Kết quả mới hiển thị một phần</p>
                <h2 className="mt-1 font-display text-2xl">Dùng lượt để xem đầy đủ kết quả</h2>
                <p className="mt-2 text-soft">Phần chưa mở: <strong className="font-medium text-ink">{what}</strong>.</p>
                {gate.status === "guest" && <p className="mt-2 text-soft">Tạo tài khoản miễn phí để xem tiếp. Tài khoản mới được tặng 1 lượt, đủ để mở kết quả này. Kết quả đang xem vẫn được giữ khi bạn quay lại trong tab này.</p>}
                {gate.status === "locked" && balance > 0 && <p className="mt-2 text-soft">Bạn còn <strong className="text-ink">{balance} lượt</strong>. Mở kết quả này dùng 1 lượt; xem lại sau đó với đúng thông tin này không tốn thêm lượt.</p>}
                {gate.status === "locked" && balance === 0 && !unlimited && <p className="mt-2 text-soft">Bạn đã dùng hết lượt. Mua 1 lượt ({formatVnd(single.price)}) để mở ngay kết quả này, thanh toán xong bạn quay lại đúng trang này.</p>}
                {gate.status === "unavailable" && <p className="mt-2 text-soft">{gate.error ?? "Chức năng này chưa sẵn sàng."}</p>}
                {gate.error && gate.status === "locked" && <p role="alert" className="mt-2 text-danger">{gate.error}</p>}
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {gate.status === "guest" && (
                <>
                  <Button asChild><Link href={`/dang-ky?tiep=${next}`}>Tạo tài khoản, nhận 1 lượt</Link></Button>
                  <Button asChild variant="outline"><Link href={`/dang-nhap?tiep=${next}`}>Đăng nhập</Link></Button>
                </>
              )}
              {gate.status === "locked" && balance > 0 && <Button onClick={gate.unlock} disabled={gate.pending || !gate.ready}>{gate.pending ? "Đang mở…" : "Xem thêm (dùng 1 lượt)"}</Button>}
              {gate.status === "locked" && balance === 0 && !unlimited && <BuySingleButton />}
              {gate.status === "locked" && (
                <Button asChild variant="outline">
                  <Link href="/premium" onClick={() => rememberSession("back", backTo())}>{balance > 0 ? "Mua thêm lượt" : "Xem gói ưu đãi hơn"}</Link>
                </Button>
              )}
            </div>
            {gate.status === "locked" && balance === 0 && !unlimited && (
              <ul className="mt-4 space-y-1 text-sm text-muted">
                <li><strong className="font-medium text-gold-soft">{pack10.name} {formatVnd(pack10.price)}</strong>: {formatVnd(pack10.price / 10)} mỗi lượt, tiết kiệm {formatVnd(SAVE_10)} so với mua lẻ 10 lần.</li>
                <li><strong className="font-medium text-gold-soft">{monthly.name} {formatVnd(monthly.price)}</strong>: xem không giới hạn trong 30 ngày, lợi hơn mua lẻ nếu bạn xem từ {MONTHLY_BREAK_EVEN} kết quả trở lên.</li>
              </ul>
            )}
          </>
        )}
      </div>
    </section>
  );
}

/**
 * Bọc phần nội dung cần lượt. Phần xem trước đặt BÊN NGOÀI; chưa mở thì phần bên trong không được dựng ra trang.
 */
export function Paywall({ module, data, children, what }: { module: ModuleId; data: unknown; children: ReactNode; what?: string }) {
  const gate = useUnlock(module, data);
  return gate.unlocked ? <>{children}</> : <PaywallPanel gate={gate} what={what} />;
}
