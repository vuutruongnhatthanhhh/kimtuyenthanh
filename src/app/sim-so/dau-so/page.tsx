import Link from "next/link";
import { Table } from "@/components/shared/article-parts";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { CARRIERS, PREFIX_CHANGES } from "@/modules/sim-so/data/numbers";

export const metadata = pageMeta("Đầu số các nhà mạng di động", "Bảng đầu số Viettel, Vinaphone, MobiFone, Vietnamobile, Gmobile, Itelecom, Reddi và bảng đổi đầu số 11 số sang 10 số năm 2018.", "/sim-so/dau-so");

export default function PrefixPage() {
  return (
    <Page title="Đầu số nhà mạng" lead="Ba số đầu cho biết nhà mạng cấp số ban đầu. Vì có chuyển mạng giữ số, nhà mạng hiện tại có thể khác.">
      <ul className="grid gap-3 sm:grid-cols-2">
        {CARRIERS.map((c) => (
          <li key={c.name} className="rounded-sm border border-line/70 bg-umber/50 p-4">
            <h2 className="font-display text-2xl text-gold-soft">{c.name}</h2>
            <p className="mt-2 flex flex-wrap gap-1.5">{c.prefixes.map((p) => <span key={p} className="rounded-sm border border-line px-2 py-0.5 text-sm text-ink">{p}</span>)}</p>
          </li>
        ))}
      </ul>
      <section aria-labelledby="doi-dau-so" className="mt-16">
        <h2 id="doi-dau-so" className="text-3xl">Đổi 11 số sang 10 số (2018)</h2>
        <p className="mt-2 max-w-[68ch] text-soft">Từ tháng 9 năm 2018, thuê bao 11 số được đổi đầu số, giữ nguyên phần đuôi. Nếu danh bạ cũ còn số 11 số, đây là bảng để đổi lại.</p>
        <Table head={["Nhà mạng", "Đầu số cũ → mới"]} rows={PREFIX_CHANGES.map(([a, b, c]) => [a, [b, c].filter(Boolean).join(", ")])} />
      </section>
      <p className="mt-10 text-sm text-muted">Danh sách do Kim Tuyền Thanh tổng hợp, có thể chưa cập nhật khi nhà mạng cấp đầu số mới. Đọc thêm: <Link href="/sim-so/kien-thuc/dau-so-nha-mang" className="text-gold-soft underline-offset-4 hover:underline">Đầu số các nhà mạng</Link>.</p>
    </Page>
  );
}
