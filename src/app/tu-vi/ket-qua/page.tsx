import { pageMeta } from "@/config/site";
import { ResultPage } from "@/modules/tu-vi/components/result-page";

export const metadata = pageMeta("Kết quả lá số", "Lá số Tử Vi cá nhân.", "/tu-vi/ket-qua", false);

export default function Page() {
  return <ResultPage />;
}
