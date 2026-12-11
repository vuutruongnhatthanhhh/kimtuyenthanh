export interface WallClock { year: number; month: number; day: number; hour: number; minute: number }

/** Độ lệch UTC (phút) của một múi giờ IANA tại thời điểm UTC cho trước. */
function offsetAt(utcMs: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric",
  }).formatToParts(new Date(utcMs));
  const get = (type: string) => Number(parts.find((p) => p.type === type)!.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return Math.round((asUtc - utcMs) / 60000);
}

export function isValidTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

/** Độ lệch UTC (phút) ứng với giờ đồng hồ địa phương, theo lịch sử múi giờ trong CSDL IANA. */
export function localOffsetMinutes(w: WallClock, timeZone: string): number {
  const naive = Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute);
  return offsetAt(naive - offsetAt(naive, timeZone) * 60000, timeZone);
}

/** Đổi giờ địa phương sang giờ UTC+7 cố định. */
export function toUtc7(w: WallClock, timeZone: string): WallClock {
  const naive = Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute);
  const d = new Date(naive + (420 - localOffsetMinutes(w, timeZone)) * 60000);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes() };
}
