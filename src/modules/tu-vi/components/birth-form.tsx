"use client";

import { useRouter } from "next/navigation";
import { BirthForm as SharedBirthForm } from "@/components/shared/birth-form";
import { createReading } from "../services/actions";
import { useReading } from "./reading-context";

export function BirthForm() {
  const router = useRouter();
  const { setReading } = useReading();
  return (
    <SharedBirthForm
      personLegend="Người được lập lá số"
      submitLabel="Khởi lập lá số"
      pendingLabel="Đang an sao…"
      unknownHourNote="Cung Mệnh và phần lớn các sao phụ thuộc giờ sinh. Nếu không biết giờ, Kim Tuyền Thanh chỉ trả về ngày âm lịch, can chi và nạp âm, không đoán thay bạn."
      onValid={async (input) => {
        const result = await createReading(input);
        if (!result.ok) return result;
        setReading(result.reading);
        router.push("/tu-vi/ket-qua");
        return { ok: true };
      }}
    />
  );
}
