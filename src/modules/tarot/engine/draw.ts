/**
 * Xáo và rút bài. Tarot vốn là phép rút ngẫu nhiên nên đây là phần duy nhất của Kim Tuyền Thanh dùng số ngẫu nhiên;
 * nguồn ngẫu nhiên là crypto.getRandomValues (không dùng Math.random), có thể thay bằng hàm khác khi kiểm thử.
 */
export type RandomInt = (n: number) => number;

/** Số nguyên đều trong [0, n) từ crypto, loại bỏ phần dư để không lệch. */
export const cryptoInt: RandomInt = (n) => {
  const limit = Math.floor(0x100000000 / n) * n;
  const buf = new Uint32Array(1);
  for (;;) {
    crypto.getRandomValues(buf);
    if (buf[0] < limit) return buf[0] % n;
  }
};

/** Fisher–Yates. Trả về hoán vị của 0..n-1. */
export function shuffle(n: number, rand: RandomInt = cryptoInt): number[] {
  const a = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface Position { name: string; about: string }
export interface Spread { id: string; name: string; summary: string; positions: Position[] }

export const SPREADS: Spread[] = [
  { id: "mot-la", name: "Một lá", summary: "Một thông điệp ngắn cho hôm nay hoặc cho câu hỏi của bạn.", positions: [{ name: "Thông điệp", about: "Điều đáng để bạn suy ngẫm lúc này." }] },
  {
    id: "ba-la-thoi-gian", name: "Ba lá: dòng thời gian", summary: "Nhìn câu chuyện qua ba chặng: điều đã qua, hiện tại và hướng đang mở ra.",
    positions: [
      { name: "Điều đã qua", about: "Nền tảng hoặc ảnh hưởng từ quá khứ." },
      { name: "Hiện tại", about: "Năng lượng chính của tình huống bây giờ." },
      { name: "Hướng đi", about: "Xu hướng có thể mở ra nếu mọi thứ tiếp tục như hiện tại. Bạn luôn có thể đổi hướng." },
    ],
  },
  {
    id: "ba-la-loi-khuyen", name: "Ba lá: tình huống và lời khuyên", summary: "Hiểu tình huống, nhận ra trở ngại và tìm một gợi ý hành động.",
    positions: [
      { name: "Tình huống", about: "Bản chất của điều bạn đang hỏi." },
      { name: "Trở ngại", about: "Điều đang cản trở hoặc cần lưu ý." },
      { name: "Lời khuyên", about: "Một hướng hành động đáng cân nhắc." },
    ],
  },
  {
    id: "hai-lua-chon", name: "Năm lá: hai lựa chọn", summary: "Khi phân vân giữa hai hướng: mỗi hướng mang lại gì và điều gì quan trọng với bạn.",
    positions: [
      { name: "Bạn lúc này", about: "Trạng thái của bạn khi đứng trước lựa chọn." },
      { name: "Lựa chọn A", about: "Bản chất của hướng thứ nhất." },
      { name: "A mang lại", about: "Điều hướng thứ nhất có thể đem đến cho bạn." },
      { name: "Lựa chọn B", about: "Bản chất của hướng thứ hai." },
      { name: "B mang lại", about: "Điều hướng thứ hai có thể đem đến cho bạn." },
    ],
  },
  {
    id: "celtic-cross", name: "Mười lá: Chữ thập Celtic", summary: "Trải bài kinh điển, nhìn một vấn đề từ mười góc độ.",
    positions: [
      { name: "Trung tâm", about: "Bản chất của vấn đề." },
      { name: "Thử thách", about: "Điều đang cắt ngang, cản trở." },
      { name: "Gốc rễ", about: "Nền tảng sâu xa, thường là điều chưa ý thức hết." },
      { name: "Gần đây", about: "Điều vừa đi qua." },
      { name: "Mục tiêu", about: "Điều bạn mong muốn hoặc hướng tới." },
      { name: "Sắp tới", about: "Điều có thể đến trong thời gian gần." },
      { name: "Bản thân", about: "Thái độ và cách bạn đang nhìn vấn đề." },
      { name: "Môi trường", about: "Người xung quanh và hoàn cảnh bên ngoài." },
      { name: "Hy vọng và lo lắng", about: "Điều bạn mong và điều bạn sợ, thường đi cùng nhau." },
      { name: "Hướng đi", about: "Xu hướng chung nếu mọi thứ tiếp tục như hiện tại. Bạn luôn có thể đổi hướng." },
    ],
  },
];

export type Topic = "chung" | "tinh-cam" | "cong-viec" | "ban-than";
export const TOPICS: { id: Topic; name: string }[] = [
  { id: "chung", name: "Chung" }, { id: "tinh-cam", name: "Tình cảm" }, { id: "cong-viec", name: "Công việc" }, { id: "ban-than", name: "Bản thân" },
];

export interface DrawnCard { card: number; reversed: boolean }

/** Lấy các lá ở những vị trí người dùng chọn trong bộ đã xáo; mỗi lá có xác suất ngược 1/2 nếu bật. */
export function drawAt(order: number[], picks: number[], allowReversed: boolean, rand: RandomInt = cryptoInt): DrawnCard[] {
  return picks.map((p) => ({ card: order[p], reversed: allowReversed && rand(2) === 1 }));
}
