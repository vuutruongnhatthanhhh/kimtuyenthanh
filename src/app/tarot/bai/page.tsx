import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { CardFace } from "@/modules/tarot/components/card-face";
import { DECK } from "@/modules/tarot/data/deck";
import { SUITS } from "@/modules/tarot/data/minor";

export const metadata = pageMeta("Ý nghĩa 78 lá bài Tarot", "Ý nghĩa chi tiết 78 lá tarot: hình ảnh, biểu tượng, nghĩa xuôi và ngược, tình cảm, công việc, tài chính, bản thân và câu hỏi tự suy ngẫm.", "/tarot/bai");

const GROUPS = [
  { title: "Ẩn chính", lead: "22 lá về những chủ đề lớn của đời người.", cards: DECK.filter((c) => c.arcana === "major") },
  ...SUITS.map((s) => ({ title: `Bộ ${s.name}`, lead: s.about, cards: DECK.filter((c) => c.suit === s.id) })),
];

export default function CardsPage() {
  return (
    <Page title="Ý nghĩa 78 lá bài" lead="Chọn một lá để đọc hình ảnh và biểu tượng, ý nghĩa xuôi và ngược, gợi ý cho tình cảm, công việc, tài chính, bản thân và những câu hỏi để tự suy ngẫm.">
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
