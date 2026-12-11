import { notFound } from "next/navigation";
import { z } from "zod";
import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import { ReadingView } from "@/modules/tu-vi/components/reading-view";
import { getSavedReading } from "@/modules/tu-vi/repositories/charts";

export const metadata = pageMeta("Báo cáo đã lưu", "Lá số cá nhân đã lưu.", "/bao-cao-cua-toi", false);
export const dynamic = "force-dynamic";

export default async function SavedReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const session = await requireSession(`/bao-cao-cua-toi/${id}`);
  if (!session) return <Page title="Báo cáo đã lưu"><NotConfigured /></Page>;
  const reading = await getSavedReading(session.supabase, id);
  if (!reading) notFound();
  return <ReadingView reading={reading} />;
}
