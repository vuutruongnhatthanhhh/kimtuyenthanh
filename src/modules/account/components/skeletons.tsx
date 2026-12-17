import { PageSkeleton, Skeleton } from "@/components/ui/skeleton";

function FieldSkeleton() {
  return <div className="space-y-2"><Skeleton className="h-4 w-32" /><Skeleton className="h-10 w-full" /></div>;
}

/** Khung chờ trang Cài đặt tài khoản: lượt xem, hồ sơ, đổi mật khẩu. */
export function AccountSkeleton() {
  return (
    <PageSkeleton title="Cài đặt tài khoản">
      <div className="mt-10 max-w-2xl space-y-14">
        <div className="flex items-center justify-between gap-4 rounded-sm border border-line/70 bg-umber/50 px-5 py-4">
          <Skeleton className="h-5 w-56" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-8 w-36" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-10 w-36" />
        </div>
        <div className="space-y-5">
          <Skeleton className="h-8 w-48" />
          <FieldSkeleton />
          <FieldSkeleton />
          <Skeleton className="h-10 w-28" />
        </div>
        <div className="space-y-5">
          <Skeleton className="h-8 w-40" />
          <FieldSkeleton />
          <FieldSkeleton />
          <FieldSkeleton />
        </div>
      </div>
    </PageSkeleton>
  );
}
