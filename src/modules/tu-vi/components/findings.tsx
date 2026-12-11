import { PALACE_NAMES } from "../domain/palaces";
import { starName } from "../domain/stars";
import type { Finding } from "../interpretation/types";
import { SOURCES, ruleById } from "../rules/registry";

const TONE_MARK = { support: "bg-moc", challenge: "bg-hoa", neutral: "bg-line" } as const;
const TONE_LABEL = { support: "Nâng đỡ", challenge: "Thử thách", neutral: null } as const;

/** Một nhận định kèm cơ sở luận giải có thể mở ra. */
export function FindingItem({ f }: { f: Finding }) {
  const rules = f.basis.rules.map(ruleById).filter((r) => r !== undefined);
  return (
    <article className="relative pl-5">
      <span className={`absolute top-2 bottom-1 left-0 w-0.5 ${TONE_MARK[f.tone]}`} aria-hidden="true" />
      <h4 className="font-display text-lg text-ink">{f.title}{TONE_LABEL[f.tone] && <span className="sr-only"> ({TONE_LABEL[f.tone]})</span>}</h4>
      <p className="mt-1 max-w-[68ch] text-soft">{f.text}</p>
      <details className="no-print group mt-1.5 text-sm">
        <summary className="inline-flex cursor-pointer list-none py-1 text-muted underline decoration-line underline-offset-4 hover:text-gold-soft">Cơ sở luận giải</summary>
        <dl className="mt-2 grid max-w-[68ch] gap-x-4 gap-y-1.5 rounded-sm bg-deep/50 p-4 text-soft sm:grid-cols-[6rem_1fr]">
          <dt className="text-muted">Cung</dt><dd>{f.basis.palaces.map((p) => PALACE_NAMES[p]).join(", ")}</dd>
          {f.basis.stars.length > 0 && <><dt className="text-muted">Sao</dt><dd>{f.basis.stars.map(starName).join(", ")}</dd></>}
          <dt className="text-muted">Quy tắc</dt>
          <dd><ul className="space-y-1">{rules.map((r) => <li key={r.id}><span className="text-ink">{r.title}.</span> {r.statement}</li>)}</ul></dd>
          {f.basis.sources.length > 0 && <><dt className="text-muted">Nguồn</dt><dd>{f.basis.sources.map((s) => SOURCES[s]?.title ?? s).join(", ")}</dd></>}
          <dt className="text-muted">Thẩm định</dt><dd>{f.reviewStatus === "verified" ? "Đã thẩm định" : "Nội dung diễn giải đang chờ chuyên gia thẩm định"}</dd>
        </dl>
      </details>
    </article>
  );
}

export function HiddenNotice({ count }: { count: number }) {
  if (count === 0) return null;
  return <p className="border-l-2 border-gold/50 pl-5 text-sm text-muted">{count} nhận định đang chờ chuyên gia thẩm định nên chưa hiển thị. Vị trí cung và sao phía trên vẫn đầy đủ.</p>;
}
