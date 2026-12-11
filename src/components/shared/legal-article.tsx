import type { LegalPage } from "@/config/legal";
import { Page } from "./page";

export function LegalArticle({ page }: { page: LegalPage }) {
  return (
    <Page title={page.title} lead={page.lead} width="max-w-3xl">
      <div className="space-y-9">
        {page.sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-2xl">{s.h}</h2>
            {s.p.map((p) => <p key={p} className="mt-3 text-soft">{p}</p>)}
          </section>
        ))}
      </div>
    </Page>
  );
}
