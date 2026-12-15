"use client";

import { useRouter } from "next/navigation";
import { BirthForm } from "@/components/shared/birth-form";
import { createBazi } from "../services/actions";
import { useBazi } from "./bazi-context";

export function BaziForm() {
  const router = useRouter();
  const { setChart } = useBazi();
  return (
    <BirthForm
      personLegend="Người được lập Bát Tự"
      submitLabel="Lập Bát Tự"
      pendingLabel="Đang tính tứ trụ…"
      showLeapRule={false}
      ziNextDayLabel="Tính sang ngày hôm sau (giờ Tý sớm)"
      ziSameDayLabel="Giữ trụ ngày cũ (giờ Tý đêm)"
      unknownHourNote="Không có giờ sinh thì chỉ lập được ba trụ năm, tháng, ngày. Phần lớn nội dung vẫn đọc được vì Nhật chủ nằm ở trụ ngày; Kim Tuyền Thanh không đoán giờ thay bạn."
      onValid={async (input) => {
        const result = await createBazi(input);
        if (!result.ok) return result;
        setChart(result.chart);
        router.push("/bat-tu/ket-qua");
        return { ok: true };
      }}
    />
  );
}
