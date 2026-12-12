/** Lời diễn ý cho một quẻ. `lines` từ hào dưới (Sơ) lên hào trên (Thượng): [lời hào, gợi ý]. */
export interface HexText {
  key: string;
  judgment: string;
  image: string;
  reading: string;
  lines: [string, string][];
  /** Dụng cửu (Càn) hoặc dụng lục (Khôn): đọc khi cả sáu hào cùng động. */
  all?: [string, string];
}
