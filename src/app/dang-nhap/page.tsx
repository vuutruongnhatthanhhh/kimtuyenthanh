import { pageMeta } from "@/config/site";
import { AuthPage } from "@/modules/account/components/auth-page";
import { safePath } from "@/modules/account/safe-path";

export const metadata = pageMeta("Đăng nhập", "Mở lại các hồ sơ đã lưu.", "/dang-nhap", false);

export default async function Page({ searchParams }: { searchParams: Promise<{ tiep?: string; loi?: string }> }) {
  const { tiep, loi } = await searchParams;
  const lead = loi === "google" ? "Chưa đăng nhập được bằng Google (có thể bạn đã bấm hủy). Hãy thử lại." : loi ? "Liên kết đã hết hạn hoặc đã được dùng. Hãy đăng nhập hoặc yêu cầu liên kết mới." : "Mở lại các hồ sơ đã lưu.";
  return <AuthPage title="Đăng nhập" lead={lead} mode="sign-in" next={safePath(tiep)} />;
}
