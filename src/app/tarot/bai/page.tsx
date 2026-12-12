import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { CardFace } from "@/modules/tarot/components/card-face";
import { DECK } from "@/modules/tarot/data/deck";
import { SUITS } from "@/modules/tarot/data/minor";

export const metadata = pageMeta("Ý nghĩa 78 lá bài Tarot", "Ý nghĩa xuôi và ngược của 22 lá Ẩn chính và 56 lá Ẩn phụ, trong tình cảm, công việc và lời khuyên.", "/tarot/bai");

const GROUPS = [
  { title: "Ẩn chính", lead: "22 lá về những chủ đề lớn của đời người.", cards: DECK.filter((c) => c.arcana === "major") },
  ...SUITS.map((s) => ({ title: `Bộ ${s.name}`, lead: s.about, cards: DECK.filter((c) => c.suit === s.id) })),
];

export default function CardsPage() {
  return (
    <Page title="Ý nghĩa 78 lá bài" lead="Chọn một lá để đọc ý nghĩa xuôi, ngược và gợi ý theo chủ đề.">
      <div className="space-y-14">
        {GROUPS.map((g) => (
          <section key={g.title} aria-labelledby={`g-${g.title}`}>
            <h2 id={`g-${g.title}`} className="text-3xl">{g.title}</h2>
            <p className="mt-1 max-w-prose text-soft">{g.lead}</p>
            <ul className="mt-5 grid grid-cols-3 gap-3 text-xs sm:grid-cols-5 sm:text-sm lg:grid-cols-7">
              {g.cards.map((c) => (
                <li key={c.slug}>
                  <Link href={`/tarot/bai/${c.slug}`} className="group block" aria-label={c.name}>
                    <CardFace card={c} className="transition-transform group-hover:-translate-y-1 motion-reduce:transition-none" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Page>
  );
}
