/** Danh mục bài kiến thức Tarot. Tách khỏi nội dung để thanh tìm kiếm ở client không phải tải cả bài. */
export const TAROT_ARTICLES = [
  { slug: "tarot-la-gi", title: "Tarot là gì?", summary: "Nguồn gốc bộ bài, cách hiểu hiện đại và giới hạn." },
  { slug: "cau-truc-bo-bai", title: "Cấu trúc 78 lá bài", summary: "22 lá Ẩn chính, 56 lá Ẩn phụ và hành trình của Kẻ Khờ." },
  { slug: "bon-bo-an-phu", title: "Bốn bộ Ẩn phụ", summary: "Gậy, Cốc, Kiếm, Tiền và ý nghĩa của từng bậc số." },
  { slug: "dat-cau-hoi", title: "Cách đặt câu hỏi", summary: "Vì sao câu hỏi mở hữu ích hơn câu hỏi có hay không." },
  { slug: "la-nguoc", title: "Đọc lá ngược", summary: "Lá ngược không phải lá xấu." },
  { slug: "cac-trai-bai", title: "Các kiểu trải bài", summary: "Một lá, ba lá, hai lựa chọn và Chữ thập Celtic." },
] as const;

export type TarotArticleSlug = (typeof TAROT_ARTICLES)[number]["slug"];
