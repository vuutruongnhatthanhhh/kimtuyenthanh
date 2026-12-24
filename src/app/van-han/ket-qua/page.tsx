import { pageMeta } from "@/config/site";
import { FortuneResultPage } from "@/modules/van-han/components/result-page";

export const metadata = pageMeta("Kết quả vận hạn", "Vận hạn năm cá nhân.", "/van-han/ket-qua", false);

export default function Page() {
  return <FortuneResultPage />;
}
