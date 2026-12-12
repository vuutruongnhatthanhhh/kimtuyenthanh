import { pageMeta } from "@/config/site";
import { BaziResultPage } from "@/modules/bat-tu/components/result-page";

export const metadata = pageMeta("Kết quả Bát Tự", "Lá số Bát Tự cá nhân.", "/bat-tu/ket-qua", false);

export default function Page() {
  return <BaziResultPage />;
}
