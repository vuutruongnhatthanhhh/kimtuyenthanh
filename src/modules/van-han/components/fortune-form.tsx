"use client";

import { useRouter } from "next/navigation";
import { BirthForm } from "@/components/shared/birth-form";
import { useBazi } from "@/modules/bat-tu/components/bazi-context";
import { createBazi } from "@/modules/bat-tu/services/actions";

/** Dùng chung bộ nhớ lá số với Bát Tự: lập ở đâu thì xem được ở cả hai nơi trong cùng thẻ trình duyệt. */
export function FortuneForm() {
  const router = useRouter();
  const { setChart } = useBazi();
  return (
    <BirthForm
      personLegend="Người xem vận hạn"
      submitLabel="Xem vận hạn 2027"
      pendingLabel="Đang tính vận hạn…"
      showLeapRule={false}
      ziNextDayLabel="Tính sang ngày hôm sau (giờ Tý sớm)"
      ziSameDayLabel="Giữ trụ ngày cũ (giờ Tý đêm)"
      unknownHourNote="Không biết giờ sinh vẫn xem được: vận hạn năm chủ yếu dựa vào ngày sinh. Chỉ phần liên quan trụ giờ (con cái, kế hoạch dài hạn) sẽ không được xét."
      onValid={async (input) => {
        const result = await createBazi(input);
        if (!result.ok) return result;
        setChart(result.chart);
        router.push("/van-han/ket-qua");
        return { ok: true };
      }}
    />
  );
}
