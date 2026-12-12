import { pageMeta } from "@/config/site";
import { CompatResultPage } from "@/modules/tinh-duyen/components/result-page";

export const metadata = pageMeta("Kết quả tình duyên", "So tình duyên hai người.", "/tinh-duyen/ket-qua", false);

export default function Page() {
  return <CompatResultPage />;
}
