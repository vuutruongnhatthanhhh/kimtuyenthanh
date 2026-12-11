"use client";

import Link from "next/link";
import { useUser } from "@/components/layout/use-user";
import { Button } from "@/components/ui/button";

/** Phần hồ sơ trên Dashboard. Dữ liệu thật nằm ở các trang hồ sơ, đọc từ Supabase. */
export function ProfileInvite() {
  const user = useUser();
  const links = [
    { href: "/ho-so-cua-toi", label: "Hồ sơ ngày sinh" },
    { href: "/bao-cao-cua-toi", label: "Lá số và báo cáo đã lưu" },
    { href: "/lich-su-tra-cuu", label: "Lịch sử tra cứu" },
  ];
  return (
    <section className="candle mt-20 grid gap-8 border-y border-gold/30 bg-umber/70 px-6 py-10 [--candle-x:15%] sm:px-10 md:grid-cols-[1.3fr_1fr] md:items-center">
      <div>
        <h2 className="text-3xl">{user ? "Chào bạn trở lại" : "Giữ lá số cho lần đọc sau"}</h2>
        <p className="mt-3 max-w-prose text-soft">
          {user ? "Các hồ sơ và báo cáo của bạn được lưu riêng tư, chỉ tài khoản này xem được." : "Tạo hồ sơ để lưu lá số của bạn và người thân, mở lại bất cứ lúc nào. Không đăng nhập vẫn lập lá số được bình thường."}
        </p>
      </div>
      {user ? (
        <ul className="divide-y divide-line/70">
          {links.map((l) => <li key={l.href}><Link href={l.href} className="block py-3 text-gold-soft hover:text-ink">{l.label}</Link></li>)}
        </ul>
      ) : (
        <div className="flex flex-wrap gap-3 md:justify-end">
          <Button asChild><Link href="/dang-ky">Tạo tài khoản</Link></Button>
          <Button asChild variant="outline"><Link href="/dang-nhap">Đăng nhập</Link></Button>
        </div>
      )}
    </section>
  );
}
