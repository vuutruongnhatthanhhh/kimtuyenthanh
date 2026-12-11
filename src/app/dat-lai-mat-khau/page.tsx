import { pageMeta } from "@/config/site";
import { AuthPage } from "@/modules/account/components/auth-page";

export const metadata = pageMeta("Đặt lại mật khẩu", "Chọn mật khẩu mới cho tài khoản.", "/dat-lai-mat-khau", false);

export default function Page() {
  return <AuthPage title="Đặt lại mật khẩu" lead="Chọn mật khẩu mới cho tài khoản." mode="reset" />;
}
