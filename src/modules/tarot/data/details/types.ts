/**
 * Nội dung chi tiết của một lá bài. Ban biên soạn Kim Tuyền Thanh tự viết, dựa trên cách hiểu phổ biến của tarot hiện đại
 * và biểu tượng của bộ bài truyền thống Rider–Waite–Smith (1909). Đây là gợi ý để tự suy ngẫm, không phải lời tiên đoán.
 * Mỗi cặp [xuôi, ngược].
 */
export interface CardDetail {
  /** Hình ảnh và biểu tượng trong bộ bài truyền thống. */
  sym: string;
  /** Ý nghĩa lá xuôi, mỗi phần tử một đoạn. */
  up: string[];
  /** Ý nghĩa lá ngược, mỗi phần tử một đoạn. */
  rev: string[];
  love: [string, string];
  work: [string, string];
  money: [string, string];
  /** Bản thân: tinh thần, cảm xúc, sự phát triển cá nhân. */
  self: [string, string];
  advice: string;
  /** Câu hỏi để tự suy ngẫm. */
  ask: string[];
}
