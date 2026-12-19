/** Tương ứng chiêm tinh và con số của các lá. Dữ liệu nhỏ, dùng được cả ở trình duyệt. */

/**
 * Tương ứng chiêm tinh theo hệ Golden Dawn, nền tảng của bộ Rider–Waite–Smith.
 * Ẩn chính: hành tinh hoặc cung hoàng đạo. Ẩn phụ 2–10: một thập độ (10°) của một cung, kèm hành tinh cai quản.
 */
export const MAJOR_ASTRO = [
  "Thiên Vương tinh (nguyên tố Khí)", "Thủy tinh", "Mặt Trăng", "Kim tinh", "Bạch Dương", "Kim Ngưu", "Song Tử", "Cự Giải", "Sư Tử", "Xử Nữ", "Mộc tinh",
  "Thiên Bình", "Hải Vương tinh (nguyên tố Nước)", "Bọ Cạp", "Nhân Mã", "Ma Kết", "Hỏa tinh", "Bảo Bình", "Song Ngư", "Mặt Trời", "Diêm Vương tinh (nguyên tố Lửa)", "Thổ tinh",
];

const DECANS: Record<"gay" | "coc" | "kiem" | "tien", [sign: string, planets: [string, string, string]][]> = {
  gay: [["Bạch Dương", ["Hỏa tinh", "Mặt Trời", "Kim tinh"]], ["Sư Tử", ["Thổ tinh", "Mộc tinh", "Hỏa tinh"]], ["Nhân Mã", ["Thủy tinh", "Mặt Trăng", "Thổ tinh"]]],
  coc: [["Cự Giải", ["Kim tinh", "Thủy tinh", "Mặt Trăng"]], ["Bọ Cạp", ["Hỏa tinh", "Mặt Trời", "Kim tinh"]], ["Song Ngư", ["Thổ tinh", "Mộc tinh", "Hỏa tinh"]]],
  kiem: [["Thiên Bình", ["Mặt Trăng", "Thổ tinh", "Mộc tinh"]], ["Bảo Bình", ["Kim tinh", "Thủy tinh", "Mặt Trăng"]], ["Song Tử", ["Mộc tinh", "Hỏa tinh", "Mặt Trời"]]],
  tien: [["Ma Kết", ["Mộc tinh", "Hỏa tinh", "Mặt Trời"]], ["Kim Ngưu", ["Thủy tinh", "Mặt Trăng", "Thổ tinh"]], ["Xử Nữ", ["Mặt Trời", "Kim tinh", "Thủy tinh"]]],
};

/** Tương ứng chiêm tinh của lá Ẩn phụ ở bậc `rank` (0 = Át … 13 = Vua). Át và lá hoàng gia không gắn thập độ. */
export function minorAstro(suit: keyof typeof DECANS, rank: number): string | null {
  if (rank < 1 || rank > 9) return null;
  const [sign, planets] = DECANS[suit][Math.floor((rank - 1) / 3)];
  return `${planets[(rank - 1) % 3]} ở ${sign}`;
}

/** Ý nghĩa con số trong tarot (thần số học của các lá). */
export const NUMBER_MEANING: Record<number, string> = {
  0: "Số 0: tiềm năng thuần khiết, trước mọi khởi đầu.",
  1: "Số 1: khởi đầu, ý chí, sự tập trung.",
  2: "Số 2: đôi lứa, cân bằng, lựa chọn.",
  3: "Số 3: sáng tạo, phát triển, kết quả đầu tiên.",
  4: "Số 4: nền tảng, ổn định, cấu trúc.",
  5: "Số 5: biến động, thử thách, thay đổi.",
  6: "Số 6: hài hòa, trách nhiệm, cho và nhận.",
  7: "Số 7: suy ngẫm, đánh giá, thử lòng.",
  8: "Số 8: sức mạnh, chuyển động, làm chủ.",
  9: "Số 9: gần trọn vẹn, độ chín, trí tuệ.",
  10: "Số 10: hoàn tất một chu kỳ, chuẩn bị vòng mới.",
};

/** Số rút gọn (1–10) của lá Ẩn chính: 0 giữ 0; 11–21 cộng các chữ số (ví dụ 13 → 4, 19 → 10, 21 → 3). */
export const majorNumber = (n: number) => (n <= 10 ? n : String(n).split("").reduce((s, d) => s + Number(d), 0));
