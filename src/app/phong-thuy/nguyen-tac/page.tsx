import Link from "next/link";
import { Page } from "@/components/shared/page";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { ROOMS } from "@/modules/phong-thuy/data/principles";

export const metadata = pageMeta("Nguyên tắc bố trí phong thủy từng phòng", "Nguyên tắc phong thủy cho cửa chính, phòng khách, phòng ngủ, bếp, nhà vệ sinh, bàn thờ, cầu thang và góc làm việc, kèm lý do thực tế.", "/phong-thuy/nguyen-tac");

export default function PrinciplesPage() {
  return (
    <Page title="Bố trí theo từng phòng" lead="Quan niệm truyền thống đặt cạnh lý do thực tế. Không có điều nào bắt buộc.">
      <nav aria-label="Các không gian" className="mb-10">
        <ul className="flex flex-wrap gap-2">
          {ROOMS.map((r) => <li key={r.id}><a href={`#${r.id}`} className="inline-block rounded-sm border border-line/70 px-3 py-1.5 text-soft hover:border-gold/60 hover:text-gold-soft">{r.name}</a></li>)}
        </ul>
      </nav>
      <div className="space-y-16">
        {ROOMS.map((r) => (
          <section key={r.id} id={r.id} aria-labelledby={`${r.id}-h`} className="scroll-mt-24">
            <h2 id={`${r.id}-h`} className="text-3xl">{r.name}</h2>
            <p className="mt-2 max-w-[68ch] text-soft">{r.intro}</p>
            <ul className="mt-5 space-y-5">
              {r.items.map((p) => (
                <li key={p.title} className="border-t border-line/70 pt-4">
                  <h3 className="font-display text-xl text-ink">{p.title}</h3>
                  <dl className="mt-2 grid max-w-[68ch] gap-x-5 gap-y-1 sm:grid-cols-[6.5rem_1fr]">
                    <dt className="text-sm text-gold-soft">Quan niệm</dt><dd className="text-soft">{p.belief}</dd>
                    <dt className="text-sm text-moc">Thực tế</dt><dd className="text-soft">{p.practical}</dd>
                  </dl>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-16 flex flex-wrap items-center gap-4">
        <Button asChild><Link href="/phong-thuy/xem-huong">Xem hướng hợp tuổi bạn</Link></Button>
        <p className="text-sm text-muted">Các hướng tốt cụ thể phụ thuộc cung phi của từng người.</p>
      </div>
    </Page>
  );
}
