import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AccountSettings } from "@/modules/account/components/account-settings";
import { SignOutButton } from "@/modules/account/components/sign-out-button";
import { getWallet } from "@/modules/billing/actions";
import { WalletCard } from "@/modules/billing/components/wallet-card";
import { isCurrentUserAdmin } from "@/modules/admin/server/guard";

export const metadata = pageMeta("Cài đặt tài khoản", "Quản lý tài khoản Kim Tuyền Thanh.", "/tai-khoan", false);
export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await requireSession("/tai-khoan");
  if (!session) return <Page title="Cài đặt tài khoản"><NotConfigured /></Page>;
  const [{ data }, wallet, isAdmin] = await Promise.all([
    session.supabase.from("profiles").select("display_name").eq("id", session.user.id).maybeSingle(),
    getWallet(),
    isCurrentUserAdmin(),
  ]);
  return (
    <Page title="Cài đặt tài khoản">
      <div className="mb-14 flex max-w-2xl flex-wrap items-center justify-between gap-4 rounded-sm border border-line/70 bg-umber/50 px-5 py-4">
        <p className="text-soft">Đăng nhập bằng <span className="text-ink">{session.user.email}</span></p>
        <div className="flex flex-wrap items-center gap-3">
          {isAdmin && <Button asChild variant="outline"><Link href="/admin">Trang quản trị</Link></Button>}
          <SignOutButton />
        </div>
      </div>
      {wallet && (
        <section aria-labelledby="luot-xem" className="mb-14 max-w-2xl">
          <h2 id="luot-xem" className="mb-4 text-3xl">Lượt xem</h2>
          <WalletCard wallet={wallet} />
          <Button asChild variant="outline" className="mt-4"><Link href="/premium">Mua thêm lượt</Link></Button>
        </section>
      )}
      <AccountSettings email={session.user.email ?? ""} displayName={data?.display_name ?? ""} hasPassword={(session.user.identities ?? []).some((i) => i.provider === "email") || !session.user.identities?.length} />
    </Page>
  );
}
