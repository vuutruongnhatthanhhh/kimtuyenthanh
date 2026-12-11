/** Danh mục bài kiến thức. Tách khỏi nội dung để thanh tìm kiếm ở client không phải tải cả bài. */
export const ARTICLES = [
  { slug: "tu-vi-la-gi", title: "Tử Vi Đẩu Số là gì?", summary: "Nguồn gốc, cách một lá số được dựng và giới hạn của phương pháp." },
  { slug: "12-cung", title: "Ý nghĩa 12 cung", summary: "Mười hai lĩnh vực đời sống trên một lá số." },
  { slug: "14-chinh-tinh", title: "Hệ thống 14 chính tinh", summary: "Hai chòm Tử Vi và Thiên Phủ, tính chất từng sao." },
  { slug: "can-chi", title: "Thiên can và địa chi", summary: "Mười can, mười hai chi và vòng sáu mươi hoa giáp." },
  { slug: "ngu-hanh", title: "Ngũ hành", summary: "Năm hành, tương sinh, tương khắc và những chỗ hay nhầm." },
  { slug: "am-duong", title: "Âm dương", summary: "Vì sao có Dương Nam, Âm Nữ và điều đó đổi gì trên lá số." },
  { slug: "ngu-hanh-cuc", title: "Ngũ hành cục", summary: "Con số từ 2 đến 6 quyết định vị trí sao Tử Vi." },
  { slug: "tu-vi-va-bat-tu", title: "Phân biệt Tử Vi và Bát Tự", summary: "Hai hệ thống cùng dùng can chi nhưng khác lịch, khác cách đọc." },
] as const;

export type ArticleSlug = (typeof ARTICLES)[number]["slug"];
