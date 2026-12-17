import { pageMeta } from "@/config/site";
import { AuthPage } from "@/modules/account/components/auth-page";

export const metadata = pageMeta("Tạo tài khoản", "Để lưu hồ sơ của bạn và người thân, xem lại mà không phải nhập lại.", "/dang-ky", false);

export default function Page() {
  return <AuthPage title="Tạo tài khoản" lead="Để lưu hồ sơ của bạn và người thân, xem lại mà không phải nhập lại." mode="sign-up" />;
}
