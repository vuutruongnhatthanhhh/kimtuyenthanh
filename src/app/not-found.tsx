import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 pt-24 text-center">
      <h1 className="text-4xl">Không tìm thấy trang này</h1>
      <p className="mt-4 text-soft">Đường dẫn có thể đã đổi, hoặc nội dung không còn nữa.</p>
      <Button asChild className="mt-8"><Link href="/">Về Dashboard</Link></Button>
    </div>
  );
}
