import Link from "next/link";
import { ConfirmDelete } from "@/components/ui/confirm-delete";
import { Button } from "@/components/ui/button";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";
import type { BirthInput } from "../domain/chart";
import { listCharts } from "../repositories/charts";
import { removeChart } from "../services/actions";

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="max-w-xl">
      <p className="text-soft">{text}</p>
      <Button asChild className="mt-5"><Link href="/tu-vi/lap-la-so">Lập lá số</Link></Button>
    </div>
  );
}

export async function SavedCharts({ db }: { db: SupabaseClient<Database> }) {
  const charts = await listCharts(db);
  if (charts.length === 0) return <EmptyState text="Chưa có lá số nào được lưu. Lập một lá số rồi chọn Lưu lá số." />;
  return (
    <ul className="divide-y divide-line/70 border-y border-line/70">
      {charts.map((c) => {
        const input = c.input_snapshot as unknown as BirthInput;
        return (
          <li key={c.id} className="flex items-center justify-between gap-4 py-4">
            <Link href={`/bao-cao-cua-toi/${c.id}`} className="group min-w-0">
              <span className="block truncate font-display text-xl group-hover:text-gold-soft">{input.name || "Lá số Tử Vi"}</span>
              <span className="text-sm text-muted">Sinh {input.day}/{input.month}/{input.year} {input.calendar === "lunar" ? "âm lịch" : "dương lịch"}, lưu ngày {new Date(c.created_at).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</span>
            </Link>
            <ConfirmDelete id={c.id} label="Xóa lá số" action={removeChart} />
          </li>
        );
      })}
    </ul>
  );
}
