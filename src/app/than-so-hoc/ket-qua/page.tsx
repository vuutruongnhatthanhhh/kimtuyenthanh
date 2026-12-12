import { pageMeta } from "@/config/site";
import { NumerologyResultPage } from "@/modules/than-so-hoc/components/result-page";

export const metadata = pageMeta("Kết quả thần số học", "Các con số cá nhân.", "/than-so-hoc/ket-qua", false);

export default function Page() {
  return <NumerologyResultPage />;
}
