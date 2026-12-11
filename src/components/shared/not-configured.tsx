import Link from "next/link";
import { Button } from "@/components/ui/button";

export function NotConfigured() {
  return (
    <div className="max-w-xl border-l-2 border-gold bg-umber/70 px-6 py-6">
      <h2 className="text-2xl">Tài khoản chưa được cấu hình</h2>
      <p className="mt-2 text-soft">Website này chưa kết nối nơi lưu trữ, nên chưa thể đăng ký, đăng nhập hay lưu hồ sơ. Bạn vẫn lập và đọc lá số bình thường.</p>
      <Button asChild className="mt-5"><Link href="/tu-vi/lap-la-so">Lập lá số tử vi</Link></Button>
    </div>
  );
}
