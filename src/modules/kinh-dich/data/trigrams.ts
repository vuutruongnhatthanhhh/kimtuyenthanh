/**
 * Bát quái. `bits` đọc từ hào dưới lên: bit 0 là hào dưới cùng, 1 là hào dương.
 * `xian` là số Tiên Thiên (dùng trong Mai Hoa Dịch Số), phương vị theo Hậu Thiên.
 */
export type TrigramId = "qian" | "dui" | "li" | "zhen" | "xun" | "kan" | "gen" | "kun";

export interface Trigram {
  id: TrigramId;
  name: string;
  han: string;
  bits: number;
  xian: number;
  image: string;
  element: "Kim" | "Mộc" | "Thủy" | "Hỏa" | "Thổ";
  family: string;
  quality: string;
  direction: string;
  body: string;
  animal: string;
  about: string;
}

export const TRIGRAMS: Trigram[] = [
  { id: "qian", name: "Càn", han: "乾", bits: 0b111, xian: 1, image: "Trời", element: "Kim", family: "Cha", quality: "Cương kiện, sáng tạo", direction: "Tây Bắc", body: "Đầu", animal: "Ngựa", about: "Ba hào dương: sức mạnh thuần khiết, chủ động, bền bỉ không ngừng như trời vận hành." },
  { id: "dui", name: "Đoài", han: "兌", bits: 0b011, xian: 2, image: "Đầm", element: "Kim", family: "Con gái út", quality: "Vui vẻ, cởi mở", direction: "Tây", body: "Miệng", animal: "Dê", about: "Một hào âm nằm trên hai hào dương: mềm mại bên ngoài, vững bên trong; niềm vui, lời nói, sự trao đổi." },
  { id: "li", name: "Ly", han: "離", bits: 0b101, xian: 3, image: "Lửa", element: "Hỏa", family: "Con gái giữa", quality: "Sáng suốt, bám dựa", direction: "Nam", body: "Mắt", animal: "Chim trĩ", about: "Âm ở giữa hai dương: rỗng bên trong, sáng bên ngoài. Lửa phải bám vào vật mới cháy; trí tuệ cần nền tảng." },
  { id: "zhen", name: "Chấn", han: "震", bits: 0b001, xian: 4, image: "Sấm", element: "Mộc", family: "Con trai trưởng", quality: "Chuyển động, khởi phát", direction: "Đông", body: "Chân", animal: "Rồng", about: "Một hào dương dưới hai hào âm: năng lượng bật lên từ dưới, cú hích đầu tiên, sự thức tỉnh." },
  { id: "xun", name: "Tốn", han: "巽", bits: 0b110, xian: 5, image: "Gió", element: "Mộc", family: "Con gái trưởng", quality: "Thâm nhập, mềm mỏng", direction: "Đông Nam", body: "Đùi", animal: "Gà", about: "Một hào âm dưới hai hào dương: như gió, như rễ cây, len lỏi từ từ mà thấm sâu." },
  { id: "kan", name: "Khảm", han: "坎", bits: 0b010, xian: 6, image: "Nước", element: "Thủy", family: "Con trai giữa", quality: "Hiểm trở, sâu", direction: "Bắc", body: "Tai", animal: "Lợn", about: "Dương ở giữa hai âm: cứng bên trong, mềm bên ngoài. Nước chảy qua chỗ hiểm mà không mất mình." },
  { id: "gen", name: "Cấn", han: "艮", bits: 0b100, xian: 7, image: "Núi", element: "Thổ", family: "Con trai út", quality: "Dừng lại, tĩnh", direction: "Đông Bắc", body: "Tay", animal: "Chó", about: "Một hào dương trên hai hào âm: như núi chặn lại, biết dừng đúng chỗ." },
  { id: "kun", name: "Khôn", han: "坤", bits: 0b000, xian: 8, image: "Đất", element: "Thổ", family: "Mẹ", quality: "Thuận theo, nuôi dưỡng", direction: "Tây Nam", body: "Bụng", animal: "Trâu", about: "Ba hào âm: tiếp nhận, bao dung, chở che muôn vật như đất." },
];

export const trigramById = (id: TrigramId) => TRIGRAMS.find((t) => t.id === id)!;
export const trigramByBits = (bits: number) => TRIGRAMS.find((t) => t.bits === bits)!;
export const trigramByXian = (n: number) => TRIGRAMS.find((t) => t.xian === n)!;
