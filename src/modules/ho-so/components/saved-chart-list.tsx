import Link from "next/link";
import { ConfirmDelete } from "@/components/ui/confirm-delete";
import type { BirthInput } from "@/modules/tu-vi/domain/chart";
import { removeChart } from "@/modules/tu-vi/services/actions";

interface ChartRow { id: string; created_at: string; input_snapshot: unknown }

/** Danh sách lá số Tử Vi đã lưu (snapshot, không tính lại). */
export function SavedChartList({ charts }: { charts: ChartRow[] }) {
  return (
    <ul className="divide-y divide-line/70 border-y border-line/70">
      {charts.map((c) => {
        const input = c.input_snapshot as BirthInput;
        return (
          <li key={c.id} className="flex items-center justify-between gap-4 py-4">
            <Link href={`/bao-cao-cua-toi/${c.id}`} className="group min-w-0">
              <span className="block truncate font-display text-lg group-hover:text-gold-soft">{input.name || "Lá số Tử Vi"}</span>
              <span className="text-sm text-muted">Lưu ngày {new Date(c.created_at).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</span>
            </Link>
            <ConfirmDelete id={c.id} label="Xóa lá số đã lưu" action={removeChart} />
          </li>
        );
      })}
    </ul>
  );
}
