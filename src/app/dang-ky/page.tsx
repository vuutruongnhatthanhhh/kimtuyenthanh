import { pageMeta } from "@/config/site";
import { AuthPage } from "@/modules/account/components/auth-page";

export const metadata = pageMeta("Tạo tài khoản", "Để lưu lá số và mở lại khi cần.", "/dang-ky", false);

export default function Page() {
  return <AuthPage title="Tạo tài khoản" lead="Để lưu lá số và mở lại khi cần." mode="sign-up" />;
}
