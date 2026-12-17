import { PageSkeleton, Skeleton } from "@/components/ui/skeleton";

function WalletSkeleton() {
  return (
    <div className="grid gap-4 rounded-sm border border-line/70 bg-umber/50 p-5 sm:grid-cols-2">
      {[0, 1].map((i) => (
        <div key={i} className="space-y-2"><Skeleton className="h-4 w-28" /><Skeleton className="h-8 w-40" /></div>
      ))}
    </div>
  );
}

/** Khung chờ trang Mua lượt xem: cùng bố cục với trang thật. */
export function PricingSkeleton() {
  return (
    <PageSkeleton title="Mua lượt xem">
      <div className="mt-4 max-w-prose space-y-2"><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-3/4" /></div>
      <div className="mt-10 space-y-12">
        <WalletSkeleton />
        <div className="grid gap-5 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-4 rounded-sm border border-line/70 bg-umber/50 p-6">
              <Skeleton className="h-7 w-24" />
              <Skeleton className="h-10 w-40" />
              <Skeleton className="h-4 w-3/4" />
              <div className="space-y-2 pt-3"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /><Skeleton className="h-4 w-2/3" /></div>
              <Skeleton className="mt-4 h-10 w-full" />
            </div>
          ))}
        </div>
      </div>
    </PageSkeleton>
  );
}

/** Khung chờ trang kết quả thanh toán (đang hỏi payOS). */
export function PaymentResultSkeleton() {
  return (
    <PageSkeleton>
      <div className="mt-10 max-w-2xl space-y-8">
        <p className="text-lg text-soft">Đang kiểm tra trạng thái thanh toán với payOS…</p>
        <WalletSkeleton />
        <Skeleton className="h-10 w-52" />
      </div>
    </PageSkeleton>
  );
}
