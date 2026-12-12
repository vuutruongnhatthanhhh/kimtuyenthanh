import { pageMeta } from "@/config/site";
import { AstroResultPage } from "@/modules/chiem-tinh/components/result-page";

export const metadata = pageMeta("Bản đồ sao", "Bản đồ sao cá nhân.", "/chiem-tinh/ket-qua", false);

export default function Page() {
  return <AstroResultPage />;
}
