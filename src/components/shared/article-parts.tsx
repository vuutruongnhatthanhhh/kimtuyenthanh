import type { ReactNode } from "react";

/** Các khối chữ dùng chung cho bài kiến thức. */
export const P = ({ children }: { children: ReactNode }) => <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-soft">{children}</p>;
export const H = ({ children }: { children: ReactNode }) => <h2 className="mt-12 text-3xl">{children}</h2>;

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-6 overflow-x-auto" role="region" aria-label="Bảng tra" tabIndex={0}>
      <table className="w-full min-w-104 text-left">
        <thead><tr className="border-b border-gold/50 text-sm text-muted">{head.map((h) => <th key={h} scope="col" className="py-2 pr-6 font-medium">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.join()} className="border-b border-line/60">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2.5 pr-6 text-ink" : "py-2.5 pr-6 text-soft"}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
