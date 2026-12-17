"use client";

import { BookmarkPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { openedFromProfile } from "./profile-runs";
import { useSetPrefill, type Prefill } from "./prefill-context";

/** Kết quả nhập tay (không mở từ hồ sơ): mời lưu người này vào Hồ sơ để mở lại lâu dài. */
export function SaveToProfile({ prefill }: { prefill: Prefill }) {
  const router = useRouter();
  const setPrefill = useSetPrefill();
  const [show, setShow] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setShow(!openedFromProfile()), []);
  if (!show) return null;
  return (
    <Button
      variant="outline"
      onClick={() => {
        setPrefill(prefill);
        router.push("/ho-so-cua-toi/them");
      }}
    >
      <BookmarkPlus className="size-4" aria-hidden="true" />Lưu vào Hồ sơ
    </Button>
  );
}
