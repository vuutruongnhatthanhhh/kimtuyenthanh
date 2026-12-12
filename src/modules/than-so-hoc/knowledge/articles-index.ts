/** Danh mục bài kiến thức Thần số học. Tách khỏi nội dung để thanh tìm kiếm ở client không phải tải cả bài. */
export const NUMEROLOGY_ARTICLES = [
  { slug: "than-so-hoc-la-gi", title: "Thần số học là gì?", summary: "Nguồn gốc Pythagoras, ý tưởng chính và giới hạn của môn này." },
  { slug: "con-so-chu-dao", title: "Con số chủ đạo", summary: "Cách tính số đường đời và ý nghĩa mười hai con số." },
  { slug: "so-chu-dao-11-22-33", title: "Số Master 11, 22, 33", summary: "Vì sao ba con số này được giữ nguyên khi rút gọn." },
  { slug: "con-so-tu-ten", title: "Các con số từ họ tên", summary: "Sứ mệnh, Linh hồn, Nhân cách và cách tính với tên tiếng Việt." },
  { slug: "bieu-do-ngay-sinh", title: "Biểu đồ ngày sinh và các mũi tên", summary: "Lưới 3×3, ý nghĩa từng ô và tám trục đầy, trục trống." },
  { slug: "dinh-cao-thu-thach", title: "Bốn đỉnh cao và bốn thử thách", summary: "Bốn giai đoạn của đời người và bài học đi kèm." },
  { slug: "nam-ca-nhan", title: "Năm cá nhân và chu kỳ chín năm", summary: "Chủ đề của từng năm và cách dùng để lên kế hoạch." },
] as const;

export type NumerologyArticleSlug = (typeof NUMEROLOGY_ARTICLES)[number]["slug"];
