import type { Metadata } from "next";
import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { articleLd, jsonLdHtml } from "@/lib/seo";
import { CardFace } from "@/modules/tarot/components/card-face";
import { NUMBER_MEANING, majorNumber } from "@/modules/tarot/data/correspondences";
import { DECK, cardBySlug, type TarotCard } from "@/modules/tarot/data/deck";
import { detailOf } from "@/modules/tarot/data/details";
import { RANKS, SUITS } from "@/modules/tarot/data/minor";

export const dynamicParams = false;
export const generateStaticParams = () => DECK.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };

const title = (c: TarotCard) => `${c.name} (${c.en}): ý nghĩa lá bài Tarot`;
const description = (c: TarotCard) => `Ý nghĩa lá ${c.name} (${c.en}) xuôi và ngược: ${c.up.toLowerCase()}. Gợi ý cho tình cảm, công việc, tài chính, bản thân và câu hỏi tự suy ngẫm.`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = cardBySlug(slug)!;
  return pageMeta(title(c), description(c), `/tarot/bai/${slug}`);
}

/** Con số của lá (1–10), dùng để nối các lá cùng số giữa Ẩn chính và Ẩn phụ. Lá hoàng gia không có. */
const numberOf = (c: TarotCard) => (c.arcana === "major" ? majorNumber(c.id) : c.rank! <= 9 ? c.rank! + 1 : null);

/** Những lá liên quan: cùng con số (Ẩn chính ↔ Ẩn phụ), hoặc cùng bậc hoàng gia, và các lá cùng bộ. */
function related(c: TarotCard) {
  const n = numberOf(c);
  const groups: { title: string; cards: TarotCard[] }[] = [];
  if (n !== null && n > 0) {
    const same = DECK.filter((x) => x.id !== c.id && numberOf(x) === n);
    if (same.length) groups.push({ title: `Các lá cùng số ${n}`, cards: same });
  }
  if (c.arcana === "minor" && c.rank! >= 10) groups.push({ title: `${RANKS[c.rank!].name} của các bộ khác`, cards: DECK.filter((x) => x.rank === c.rank && x.id !== c.id) });
  if (c.suit) groups.push({ title: `Các lá khác của bộ ${SUITS.find((s) => s.id === c.suit)!.name}`, cards: DECK.filter((x) => x.suit === c.suit && x.id !== c.id) });
  return groups;
}

const TOPICS = [["Tình cảm", "love"], ["Công việc", "work"], ["Tài chính", "money"], ["Bản thân", "self"]] as const;

export default async function CardPage({ params }: Props) {
  const { slug } = await params;
  const c = cardBySlug(slug)!;
  const d = detailOf(c.id);
  const suit = c.suit ? SUITS.find((s) => s.id === c.suit)! : null;
  const n = numberOf(c);
  const prev = DECK[(c.id + 77) % 78], next = DECK[(c.id + 1) % 78];
  const jsonLd = articleLd({ path: `/tarot/bai/${slug}`, title: title(c), description: description(c) });
  const facts: [string, string][] = [
    ["Nhóm", c.arcana === "major" ? `Ẩn chính, lá số ${c.label}` : `Ẩn phụ, bộ ${suit!.name} (${suit!.en})`],
    ...(suit ? [["Nguyên tố", `${suit.element}: ${suit.domain}`] as [string, string]] : []),
    ...(c.astro ? [["Chiêm tinh", c.astro] as [string, string]] : []),
    ...(n !== null ? [["Con số", NUMBER_MEANING[n]] as [string, string]] : []),
    ...(c.arcana === "minor" ? [["Bậc", `${RANKS[c.rank!].name} (${RANKS[c.rank!].en}): ${RANKS[c.rank!].theme}`] as [string, string]] : []),
  ];

  return (
    <article className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <div className="grid gap-10 sm:grid-cols-[13rem_1fr]">
        <CardFace card={c} className="mx-auto w-48 text-base sm:w-full" />
        <div>
          <p className="text-sm text-muted">{c.arcana === "major" ? `Ẩn chính, lá số ${c.label}` : `Ẩn phụ, bộ ${suit!.name} (${suit!.element})`}</p>
          <h1 className="mt-1 text-4xl sm:text-5xl">{c.name}</h1>
          <p className="mt-1 font-display text-xl text-gold-soft italic">{c.en}</p>
          <dl className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-[6rem_1fr]">
            <dt className="text-muted">Xuôi</dt><dd className="text-soft">{c.up}</dd>
            <dt className="text-muted">Ngược</dt><dd className="text-soft">{c.rev}</dd>
          </dl>
          <p className="mt-6 border-l-2 border-gold/60 pl-4 font-display text-lg text-ink italic">{d.advice}</p>
        </div>
      </div>

      <nav aria-label="Mục lục" className="mt-10 rounded-sm border border-line/60 bg-umber/40 p-5">
        <p className="text-sm font-medium text-muted">Trong bài</p>
        <ol className="mt-2 grid gap-x-6 gap-y-1 text-soft sm:grid-cols-2">
          {[["hinh-anh", "Hình ảnh và biểu tượng"], ["xuoi", "Ý nghĩa lá xuôi"], ["nguoc", "Ý nghĩa lá ngược"], ["chu-de", "Theo từng chủ đề"], ["suy-ngam", "Câu hỏi tự suy ngẫm"], ["thong-tin", "Thông tin lá bài"]].map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className="hover:text-gold-soft">{label}</a></li>
          ))}
        </ol>
      </nav>

      <h2 id="hinh-anh" className="mt-12 scroll-mt-24 text-3xl">Hình ảnh và biểu tượng</h2>
      <p className="mt-3 max-w-[68ch] text-lg leading-relaxed text-soft">{d.sym}</p>
      <p className="mt-2 max-w-[68ch] text-sm text-muted">Mô tả theo hình vẽ của bộ bài truyền thống Rider–Waite–Smith (1909). Hình lá bài trên trang này do Kim Tuyền Thanh tự thiết kế.</p>

      <h2 id="xuoi" className="mt-12 scroll-mt-24 text-3xl">Ý nghĩa lá {c.name} xuôi</h2>
      {d.up.map((p) => <p key={p} className="mt-3 max-w-[68ch] text-lg leading-relaxed text-soft">{p}</p>)}

      <h2 id="nguoc" className="mt-12 scroll-mt-24 text-3xl">Ý nghĩa lá {c.name} ngược</h2>
      {d.rev.map((p) => <p key={p} className="mt-3 max-w-[68ch] text-lg leading-relaxed text-soft">{p}</p>)}

      <h2 id="chu-de" className="mt-12 scroll-mt-24 text-3xl">Theo từng chủ đề</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {TOPICS.map(([label, key]) => (
          <section key={key} aria-labelledby={`t-${key}`} className="rounded-sm border border-line/60 bg-umber/40 p-5">
            <h3 id={`t-${key}`} className="font-display text-2xl text-ink">{label}</h3>
            <p className="mt-3 text-sm font-medium text-moc">Xuôi</p>
            <p className="mt-1 text-soft">{d[key][0]}</p>
            <p className="mt-3 text-sm font-medium text-hoa">Ngược</p>
            <p className="mt-1 text-soft">{d[key][1]}</p>
          </section>
        ))}
      </div>

      <h2 id="suy-ngam" className="mt-12 scroll-mt-24 text-3xl">Câu hỏi tự suy ngẫm</h2>
      <p className="mt-3 max-w-[68ch] text-soft">Lá bài không trả lời thay bạn. Hãy dùng những câu hỏi dưới đây để tự nhìn lại hoàn cảnh của mình, có thể viết ra giấy.</p>
      <ul className="mt-4 max-w-[68ch] space-y-2">
        {d.ask.map((q) => <li key={q} className="flex gap-3 text-lg text-ink"><span aria-hidden="true" className="text-gold">✦</span>{q}</li>)}
      </ul>

      <h2 id="thong-tin" className="mt-12 scroll-mt-24 text-3xl">Thông tin lá bài</h2>
      <dl className="mt-4 grid max-w-[68ch] gap-x-6 gap-y-3 sm:grid-cols-[7rem_1fr]">
        {facts.map(([k, v]) => <div key={k} className="contents"><dt className="text-ink">{k}</dt><dd className="text-soft">{v}</dd></div>)}
      </dl>
      {suit && <p className="mt-6 max-w-[68ch] text-soft">{suit.about}</p>}
      {c.astro && <p className="mt-3 max-w-[68ch] text-sm text-muted">Tương ứng chiêm tinh theo hệ Golden Dawn, nền tảng của bộ Rider–Waite–Smith. Xem thêm bài <Link href="/tarot/kien-thuc/nguyen-to-chiem-tinh" className="underline hover:text-gold-soft">Nguyên tố và chiêm tinh trong tarot</Link>.</p>}

      {related(c).map((g) => (
        <section key={g.title} aria-label={g.title} className="mt-12">
          <h2 className="text-2xl">{g.title}</h2>
          <ul className="mt-4 grid grid-cols-4 gap-3 text-xs sm:grid-cols-6 lg:grid-cols-7">
            {g.cards.map((x) => (
              <li key={x.slug}>
                <Link href={`/tarot/bai/${x.slug}`} className="group block" aria-label={x.name}>
                  <CardFace card={x} className="transition-transform group-hover:-translate-y-1 motion-reduce:transition-none" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-12 text-sm text-muted">Ý nghĩa do Kim Tuyền Thanh biên soạn theo cách hiểu phổ biến của tarot hiện đại, dùng như gợi ý để tự suy ngẫm, không phải lời tiên đoán.</p>
      <CloudDivider className="mt-10" />
      <nav aria-label="Lá trước và lá sau" className="mt-8 flex flex-wrap items-center justify-between gap-5">
        <Link href={`/tarot/bai/${prev.slug}`} className="hover:text-gold-soft"><span className="block text-sm text-muted">Lá trước</span>{prev.name}</Link>
        <Button asChild><Link href="/tarot/rut-bai">Rút bài</Link></Button>
        <Link href={`/tarot/bai/${next.slug}`} className="text-right hover:text-gold-soft"><span className="block text-sm text-muted">Lá sau</span>{next.name}</Link>
      </nav>
    </article>
  );
}
