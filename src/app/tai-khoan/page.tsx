import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import { AccountSettings } from "@/modules/account/components/account-settings";

export const metadata = pageMeta("Cài đặt tài khoản", "Quản lý tài khoản Kim Tuyền Thanh.", "/tai-khoan", false);
export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await requireSession("/tai-khoan");
  if (!session) return <Page title="Cài đặt tài khoản"><NotConfigured /></Page>;
  const { data } = await session.supabase.from("profiles").select("display_name").eq("id", session.user.id).maybeSingle();
  return <Page title="Cài đặt tài khoản"><AccountSettings email={session.user.email ?? ""} displayName={data?.display_name ?? ""} /></Page>;
}
