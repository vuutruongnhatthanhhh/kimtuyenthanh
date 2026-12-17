"use client";

import { useEffect, useState } from "react";
import { createBazi } from "@/modules/bat-tu/services/actions";
import { computeNatal } from "@/modules/chiem-tinh/engine/chart";
import { computeNumerology } from "@/modules/than-so-hoc/engine/compute";
import { createCompatibility } from "@/modules/tinh-duyen/services/actions";
import { readingFromProfile } from "@/modules/tu-vi/services/actions";
import { toBirthInput, type Profile } from "../domain/profile";
import { profileForTools } from "../services/actions";

/** Cách lập kết quả từng module từ một hồ sơ. Dùng chung cho trang hồ sơ và trang kết quả (khi mở lại bằng ?ho-so=). */
export const runs = {
  tuVi: (id: string) => readingFromProfile(id),
  bazi: (p: Profile) => createBazi(toBirthInput(p)),
  numerology: (p: Profile) => computeNumerology({ fullName: p.name, ...p.solar }),
  astro: (p: Profile) => computeNatal({ name: p.name, ...p.solar, hour: p.hour, minute: p.hour === undefined ? undefined : p.minute, placeId: p.placeId }),
  compat: (a: Profile, b: Profile) => {
    const person = (p: Profile) => ({ name: p.name, gender: p.gender, ...p.solar, hour: p.hour });
    return createCompatibility({ a: person(a), b: person(b) });
  },
};

/** Đường dẫn trang kết quả khi mở từ hồ sơ: chỉ chứa mã hồ sơ, không chứa ngày sinh. */
export const fromProfile = (path: string, id: string, other?: string) => `${path}?ho-so=${id}${other ? `&voi=${other}` : ""}`;

const params = () => (typeof location === "undefined" ? null : new URLSearchParams(location.search));
/** Trang kết quả này có được mở từ hồ sơ không (đọc sau khi hydrate). */
export const openedFromProfile = () => !!params()?.get("ho-so");

/**
 * Khi trang kết quả mở bằng ?ho-so=… mà tab chưa có kết quả (tab mới, đã đóng tab cũ…), đọc hồ sơ rồi lập lại.
 * Trả "loading" trong lúc lập, "failed" nếu không đọc được hồ sơ (chưa đăng nhập, hồ sơ đã xóa…).
 */
export function useProfileRestore(ready: boolean, has: boolean, restore: (profiles: Profile[]) => Promise<boolean>) {
  const [state, setState] = useState<"idle" | "loading" | "failed">("idle");
  useEffect(() => {
    if (!ready || has) return;
    const q = params();
    const ids = [q?.get("ho-so"), q?.get("voi")].filter((x): x is string => !!x);
    if (ids.length === 0) return;
    let alive = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState("loading");
    Promise.all(ids.map((id) => profileForTools(id)))
      .then(async (list) => (list.every(Boolean) ? restore(list as Profile[]) : false))
      .catch(() => false)
      .then((ok) => alive && setState(ok ? "idle" : "failed"));
    return () => {
      alive = false;
    };
    // restore là hàm mới mỗi lần render; chỉ chạy lại khi trạng thái đọc bộ nhớ thay đổi.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, has]);
  return ready && !has && state !== "failed" && openedFromProfile() ? "loading" : state;
}
