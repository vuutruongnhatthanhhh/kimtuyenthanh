import { pageMeta } from "@/config/site";
import { AuthPage } from "@/modules/account/components/auth-page";

export const metadata = pageMeta("Quên mật khẩu", "Nhập email, chúng tôi sẽ gửi liên kết đặt lại.", "/quen-mat-khau", false);

export default function Page() {
  return <AuthPage title="Quên mật khẩu" lead="Nhập email, chúng tôi sẽ gửi liên kết đặt lại." mode="forgot" />;
}
