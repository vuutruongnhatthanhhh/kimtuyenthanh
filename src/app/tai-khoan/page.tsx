import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AccountSettings } from "@/modules/account/components/account-settings";
import { getWallet } from "@/modules/billing/actions";
import { WalletCard } from "@/modules/billing/components/wallet-card";

export const metadata = pageMeta("Cài đặt tài khoản", "Quản lý tài khoản Kim Tuyền Thanh.", "/tai-khoan", false);
export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await requireSession("/tai-khoan");
  if (!session) return <Page title="Cài đặt tài khoản"><NotConfigured /></Page>;
  const [{ data }, wallet] = await Promise.all([
    session.supabase.from("profiles").select("display_name").eq("id", session.user.id).maybeSingle(),
    getWallet(),
  ]);
  return (
    <Page title="Cài đặt tài khoản">
      {wallet && (
        <section aria-labelledby="luot-xem" className="mb-14 max-w-2xl">
          <h2 id="luot-xem" className="mb-4 text-3xl">Lượt xem</h2>
          <WalletCard wallet={wallet} />
          <Button asChild variant="outline" className="mt-4"><Link href="/premium">Mua thêm lượt</Link></Button>
        </section>
      )}
      <AccountSettings email={session.user.email ?? ""} displayName={data?.display_name ?? ""} />
    </Page>
  );
}
