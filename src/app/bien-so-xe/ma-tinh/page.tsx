import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { PROVINCE_GROUPS, PROVINCES } from "@/modules/bien-so-xe/data/plates";

export const metadata = pageMeta("Mã tỉnh trên biển số xe", "Bảng mã biển số xe của 63 tỉnh, thành phố: Hà Nội 29–33, 40; TP. Hồ Chí Minh 41, 50–59; Đà Nẵng 43 và các tỉnh khác.", "/bien-so-xe/ma-tinh");

export default function ProvincePage() {
  const sorted = [...PROVINCE_GROUPS].sort((a, b) => a.name.localeCompare(b.name, "vi"));
  return (
    <Page title="Mã tỉnh trên biển số" lead="Hai số đầu của biển số cho biết nơi đăng ký xe. Bảng theo 63 tỉnh, thành trước đợt sắp xếp đơn vị hành chính năm 2025.">
      <section aria-labelledby="theo-ma">
        <h2 id="theo-ma" className="text-3xl">Theo mã số</h2>
        <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {PROVINCES.map(([code, name]) => (
            <li key={code} className="flex items-baseline gap-3 rounded-sm border border-line/60 px-3 py-2">
              <span className="font-display text-2xl text-gold-soft">{code}</span><span className="text-sm text-soft">{name}</span>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="theo-tinh" className="mt-16">
        <h2 id="theo-tinh" className="text-3xl">Theo tỉnh, thành</h2>
        <dl className="mt-5 grid gap-x-10 gap-y-2 sm:grid-cols-2">
          {sorted.map((g) => (
            <div key={g.name} className="flex justify-between gap-4 border-b border-line/50 py-1.5">
              <dt className="text-soft">{g.name}</dt><dd className="text-ink">{g.codes.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <p className="mt-10 text-sm text-muted">Mã 80 dùng cho xe của một số cơ quan trung ương. Danh sách do Kim Tuyền Thanh tổng hợp để tra cứu nhanh; thông tin chính thức thuộc về cơ quan đăng ký xe. Đọc thêm: <Link href="/bien-so-xe/kien-thuc/cau-tao-bien-so" className="text-gold-soft underline-offset-4 hover:underline">Cấu tạo biển số xe</Link>.</p>
    </Page>
  );
}
