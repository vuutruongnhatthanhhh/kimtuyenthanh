import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageSkeleton, Skeleton } from "@/components/ui/skeleton";

/** Đang đọc kết quả đã giữ trong tab hoặc đang lập lại từ hồ sơ. */
export function ResultLoading() {
  return (
    <PageSkeleton width="max-w-6xl">
      <Skeleton className="mt-4 h-5 w-1/2" />
      <div className="mt-10 grid gap-6 md:grid-cols-2">{[0, 1].map((i) => <Skeleton key={i} className="h-72 w-full" />)}</div>
      <div className="mt-10 space-y-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-4 w-full" />)}</div>
    </PageSkeleton>
  );
}

/** Chưa có kết quả trong tab: mời nhập lại. */
export function EmptyResult({ title, href, label, failed }: { title: string; href: string; label: string; failed?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl px-4 pt-20 text-center sm:px-6">
      <h1 className="text-4xl">{title}</h1>
      <p className="mt-4 text-soft">
        {failed
          ? "Không mở được hồ sơ này. Có thể bạn chưa đăng nhập hoặc hồ sơ đã bị xóa."
          : "Kết quả chỉ được giữ trong tab đang mở: tải lại trang vẫn còn, đóng tab là mất. Nhập lại thông tin để xem, hoặc mở từ Hồ sơ của tôi."}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg"><Link href={href}>{label}</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/ho-so-cua-toi">Hồ sơ của tôi</Link></Button>
      </div>
    </div>
  );
}
