import { NotConfigured } from "@/components/shared/not-configured";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { requireSession } from "@/lib/supabase/server";
import { ProfileForm } from "@/modules/ho-so/components/profile-form";

export const metadata = pageMeta("Thêm hồ sơ", "Thêm hồ sơ ngày sinh.", "/ho-so-cua-toi/them", false);
export const dynamic = "force-dynamic";

export default async function NewProfilePage() {
  const session = await requireSession("/ho-so-cua-toi/them");
  return (
    <Page title="Thêm hồ sơ" lead="Nhập một lần, dùng cho mọi công cụ. Chưa biết giờ hay nơi sinh thì cứ để trống, bổ sung sau cũng được.">
      {session ? <ProfileForm /> : <NotConfigured />}
    </Page>
  );
}
