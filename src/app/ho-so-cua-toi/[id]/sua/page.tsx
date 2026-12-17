import { notFound } from "next/navigation";
import { z } from "zod";
import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import { dmy, timeText } from "@/modules/ho-so/domain/profile";
import { ProfileForm } from "@/modules/ho-so/components/profile-form";
import { getProfile } from "@/modules/ho-so/repositories/profiles";

export const metadata = pageMeta("Sửa hồ sơ", "Sửa hồ sơ ngày sinh.", "/ho-so-cua-toi", false);
export const dynamic = "force-dynamic";

export default async function EditProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const session = await requireSession(`/ho-so-cua-toi/${id}/sua`);
  if (!session) return <Page title="Sửa hồ sơ"><NotConfigured /></Page>;
  const p = await getProfile(session.supabase, id);
  if (!p) notFound();
  return (
    <Page title="Sửa hồ sơ" lead="Thay đổi được áp dụng cho mọi lần xem sau. Lá số đã lưu trước đó giữ nguyên như lúc lưu.">
      <ProfileForm
        id={p.id}
        initial={{ name: p.name, relationship: p.relationship ?? "", gender: p.gender, calendar: p.calendar, date: dmy(p.input), isLeapMonth: p.input.isLeapMonth, time: timeText(p) ?? "", placeId: p.placeId ?? "" }}
      />
    </Page>
  );
}
