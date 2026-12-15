import type { SolarDate } from "@/modules/lich/lunar";

/** Ngày hôm nay theo giờ Việt Nam. */
export function todayVn(now = new Date()): SolarDate {
  const [year, month, day] = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(now).split("-").map(Number);
  return { year, month, day };
}
