import Link from "next/link";
import { Page } from "@/components/shared/page";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { OFFICE_SPACES } from "@/modules/phong-thuy-van-phong/data/spaces";

export const metadata = pageMeta("Bố trí văn phòng theo phong thủy", "Nguyên tắc phong thủy cho cửa và quầy lễ tân, phòng giám đốc, khu làm việc chung, phòng họp, bàn cá nhân, cây xanh và góc làm việc tại nhà, kèm lý do thực tế.", "/phong-thuy-van-phong/bo-tri");

export default function OfficeLayoutPage() {
  return (
    <Page title="Bố trí văn phòng" lead="Quan niệm truyền thống đặt cạnh lý do thực tế. Không có điều nào bắt buộc.">
      <nav aria-label="Các không gian" className="mb-10">
        <ul className="flex flex-wrap gap-2">
          {OFFICE_SPACES.map((r) => <li key={r.id}><a href={`#${r.id}`} className="inline-block rounded-sm border border-line/70 px-3 py-1.5 text-soft hover:border-gold/60 hover:text-gold-soft">{r.name}</a></li>)}
        </ul>
      </nav>
      <div className="space-y-16">
        {OFFICE_SPACES.map((r) => (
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
        <Button asChild><Link href="/phong-thuy-van-phong/ban-lam-viec">Xem hướng ngồi hợp tuổi</Link></Button>
        <p className="text-sm text-muted">Mỗi người ngồi một bàn, nên hướng tốt tính theo từng người.</p>
      </div>
    </Page>
  );
}
