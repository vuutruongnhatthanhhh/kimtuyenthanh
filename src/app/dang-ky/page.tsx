import { pageMeta } from "@/config/site";
import { AuthPage } from "@/modules/account/components/auth-page";
import { safePath } from "@/modules/account/safe-path";

const LEAD = "Lưu hồ sơ của bạn và người thân, xem lại mà không phải nhập lại. Tài khoản mới được tặng 1 lượt xem đầy đủ một kết quả.";
export const metadata = pageMeta("Tạo tài khoản", LEAD, "/dang-ky", false);

export default async function Page({ searchParams }: { searchParams: Promise<{ tiep?: string }> }) {
  const { tiep } = await searchParams;
  return <AuthPage title="Tạo tài khoản" lead={LEAD} mode="sign-up" next={tiep ? safePath(tiep) : undefined} />;
}
