/** Danh mục bài kiến thức Tarot. Tách khỏi nội dung để thanh tìm kiếm ở client không phải tải cả bài. */
export const TAROT_ARTICLES = [
  { slug: "tarot-la-gi", title: "Tarot là gì?", summary: "Nguồn gốc bộ bài, cách hiểu hiện đại và giới hạn." },
  { slug: "cau-truc-bo-bai", title: "Cấu trúc 78 lá bài", summary: "22 lá Ẩn chính, 56 lá Ẩn phụ và hành trình của Kẻ Khờ." },
  { slug: "bon-bo-an-phu", title: "Bốn bộ Ẩn phụ", summary: "Gậy, Cốc, Kiếm, Tiền và ý nghĩa của từng bậc số." },
  { slug: "dat-cau-hoi", title: "Cách đặt câu hỏi", summary: "Vì sao câu hỏi mở hữu ích hơn câu hỏi có hay không." },
  { slug: "la-nguoc", title: "Đọc lá ngược", summary: "Lá ngược không phải lá xấu." },
  { slug: "cac-trai-bai", title: "Các kiểu trải bài", summary: "Một lá, ba lá, hai lựa chọn và Chữ thập Celtic." },
  { slug: "hanh-trinh-ke-kho", title: "Hành trình của Kẻ Khờ", summary: "Đọc 22 lá Ẩn chính như một câu chuyện ba chặng, từ khởi đầu tới trọn vẹn." },
  { slug: "y-nghia-con-so", title: "Ý nghĩa con số trong tarot", summary: "Mười con số và cách ghép số với bộ để hiểu 40 lá Ẩn phụ." },
  { slug: "la-hoang-gia", title: "16 lá hoàng gia", summary: "Tiểu Đồng, Hiệp Sĩ, Nữ Hoàng, Vua: một người, một phần của bạn hay một lời khuyên." },
  { slug: "nguyen-to-chiem-tinh", title: "Nguyên tố và chiêm tinh trong tarot", summary: "Bốn nguyên tố, hành tinh và cung hoàng đạo của từng lá theo hệ Golden Dawn." },
  { slug: "tarot-tinh-yeu", title: "Tarot cho câu hỏi tình cảm", summary: "Cách hỏi, kiểu trải ba lá cho tình cảm và những lá thường gặp." },
  { slug: "doc-ket-hop", title: "Đọc kết hợp các lá", summary: "Nhìn tổng thể, đọc theo vị trí và tìm mối nối giữa các lá." },
  { slug: "tu-hoc-tarot", title: "Tự học tarot", summary: "Lộ trình ba tháng, rút một lá mỗi ngày và cách ghi nhật ký tarot." },
] as const;

export type TarotArticleSlug = (typeof TAROT_ARTICLES)[number]["slug"];
