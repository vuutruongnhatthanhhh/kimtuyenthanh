import Link from "next/link";
import { Table } from "@/components/shared/article-parts";
import { Page } from "@/components/shared/page";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { COMBOS, DIGITS, PATTERN_INFO } from "@/modules/sim-so/data/numbers";

export const metadata = pageMeta("Ý nghĩa các con số trong sim", "Ý nghĩa số 0 đến 9 theo Hán Việt và dân gian, các cặp số lộc phát, thần tài, ông địa, và các dạng sim đẹp: tứ quý, tam hoa, số tiến, taxi, lặp, gánh.", "/sim-so/y-nghia");

const TONE: Record<Element, string> = { kim: "text-kim", moc: "text-moc", thuy: "text-thuy", hoa: "text-hoa", tho: "text-tho" };

export default function MeaningPage() {
  return (
    <Page title="Ý nghĩa con số" lead="Cách người Việt đọc các con số: phần lớn từ âm Hán Việt và thói quen buôn bán. Mỗi ý nghĩa là một cách hiểu, không phải quy luật.">
      <nav aria-label="Các phần" className="mb-10">
        <ul className="flex flex-wrap gap-2">
          {[["tung-so", "Từ 0 đến 9"], ["cap-so", "Cặp số"], ["dang-duoi", "Dạng đuôi"]].map(([id, name]) => <li key={id}><a href={`#${id}`} className="inline-block rounded-sm border border-line/70 px-3 py-1.5 text-soft hover:border-gold/60 hover:text-gold-soft">{name}</a></li>)}
        </ul>
      </nav>

      <section id="tung-so" aria-labelledby="tung-so-h" className="scroll-mt-24">
        <h2 id="tung-so-h" className="text-3xl">Từ 0 đến 9</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {DIGITS.map((d) => (
            <li key={d.d} className="grid grid-cols-[3.5rem_1fr] gap-3 rounded-sm border border-line/70 bg-umber/50 p-4">
              <span className={cn("font-display text-5xl leading-none", TONE[d.element])}>{d.d}</span>
              <span>
                <span className="block font-display text-xl text-ink">{d.han} · {d.word}</span>
                <span className="block text-xs text-muted">Hành {ELEMENT_NAMES[d.element]}, {d.d % 2 ? "dương" : "âm"}</span>
                <span className="mt-1 block text-sm text-soft">{d.folk}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="cap-so" aria-labelledby="cap-so-h" className="mt-16 scroll-mt-24">
        <h2 id="cap-so-h" className="text-3xl">Cặp số và cụm số</h2>
        <p className="mt-2 max-w-[68ch] text-soft">Những cách gọi quen thuộc trên thị trường sim. Thần tài và ông địa là cách gọi bắt nguồn từ giới buôn bán người Hoa.</p>
        <Table head={["Số", "Tên gọi", "Giải thích"]} rows={COMBOS.map((c) => [c.code, c.name, c.about])} />
      </section>

      <section id="dang-duoi" aria-labelledby="dang-duoi-h" className="mt-16 scroll-mt-24">
        <h2 id="dang-duoi-h" className="text-3xl">Dạng đuôi số</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PATTERN_INFO.map((p) => (
            <li key={p.id} className="rounded-sm border border-line/70 bg-umber/50 p-4">
              <span className="block font-display text-xl text-gold-soft">{p.name}</span>
              <span className="block text-sm text-ink">{p.example}</span>
              <span className="mt-1 block text-sm text-soft">{p.about}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16 flex flex-wrap items-center gap-4">
        <Button asChild><Link href="/sim-so/xem-sim">Xem ý nghĩa số của bạn</Link></Button>
        <Link href="/sim-so/kien-thuc/y-nghia-cac-con-so" className="text-soft underline-offset-4 hover:text-gold-soft hover:underline">Vì sao con số có ý nghĩa</Link>
      </div>
    </Page>
  );
}
