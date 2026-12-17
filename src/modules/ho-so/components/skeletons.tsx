import { PageSkeleton, Skeleton } from "@/components/ui/skeleton";

export function ProfileListSkeleton() {
  return (
    <PageSkeleton title="Hồ sơ của tôi">
      <div className="mt-4 max-w-prose space-y-2"><Skeleton className="h-5 w-full" /><Skeleton className="h-5 w-4/5" /></div>
      <Skeleton className="mt-10 h-11 w-36" />
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <li key={i} className="rounded-sm border border-line/70 bg-umber/40 p-5">
            <Skeleton className="h-7 w-1/2" />
            <Skeleton className="mt-3 h-4 w-4/5" />
            <div className="mt-5 flex flex-wrap gap-2">{["w-24", "w-36", "w-28", "w-40"].map((w) => <Skeleton key={w} className={`h-8 ${w}`} />)}</div>
          </li>
        ))}
      </ul>
    </PageSkeleton>
  );
}

export function ProfileDetailSkeleton() {
  return (
    <PageSkeleton>
      <Skeleton className="mt-5 h-5 w-3/4 max-w-xl" />
      <div className="mt-6 flex flex-wrap gap-2">{["w-24", "w-36", "w-28", "w-40"].map((w) => <Skeleton key={w} className={`h-8 ${w}`} />)}</div>
      {[4, 2].map((n, k) => (
        <div key={k} className="mt-12">
          <Skeleton className="h-7 w-48" />
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {Array.from({ length: n }, (_, i) => (
              <div key={i} className="rounded-sm border border-line/70 bg-umber/40 p-5">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="mt-3 h-4 w-5/6" />
                <Skeleton className="mt-5 h-9 w-36" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </PageSkeleton>
  );
}

export function ProfileFormSkeleton({ title }: { title: string }) {
  return (
    <PageSkeleton title={title}>
      <Skeleton className="mt-4 h-5 w-full max-w-prose" />
      <div className="mt-10 max-w-2xl space-y-7">
        {[0, 1, 2].map((r) => (
          <div key={r} className="grid gap-5 sm:grid-cols-2">
            {[0, 1].map((c) => <div key={c}><Skeleton className="h-4 w-24" /><Skeleton className="mt-2 h-12 w-full" /></div>)}
          </div>
        ))}
        <div className="sm:max-w-sm"><Skeleton className="h-4 w-32" /><Skeleton className="mt-2 h-12 w-full" /></div>
        <Skeleton className="h-12 w-40" />
      </div>
    </PageSkeleton>
  );
}
