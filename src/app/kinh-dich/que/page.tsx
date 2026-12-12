import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { LinesFigure } from "@/modules/kinh-dich/components/figure";
import { HEXAGRAMS } from "@/modules/kinh-dich/data/hexagrams";

export const metadata = pageMeta("64 quẻ Kinh Dịch", "Danh sách đủ 64 quẻ Kinh Dịch theo thứ tự Văn Vương, mỗi quẻ có lời quẻ, lời tượng, sáu lời hào và diễn giải.", "/kinh-dich/que");

export default function HexagramsPage() {
  return (
    <Page title="64 quẻ Kinh Dịch" lead="Theo thứ tự Văn Vương, từ Càn (trời) đến Vị Tế (chưa xong).">
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {HEXAGRAMS.map((h) => (
          <li key={h.n}>
            <Link href={`/kinh-dich/que/${h.slug}`} className="group flex h-full items-center gap-4 rounded-sm border border-line/70 bg-umber/50 p-4 transition-colors hover:border-gold/60">
              <LinesFigure bits={h.bits} className="w-10 shrink-0" />
              <span>
                <span className="block text-sm text-muted">{h.n}</span>
                <span className="block font-display text-xl text-ink group-hover:text-gold-soft">{h.name}</span>
                <span className="block text-xs text-soft">{h.key}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
