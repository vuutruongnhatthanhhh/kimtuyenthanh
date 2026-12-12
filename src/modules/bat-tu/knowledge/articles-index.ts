/** Danh mục bài kiến thức Bát Tự. Tách khỏi nội dung để thanh tìm kiếm ở client không phải tải cả bài. */
export const BAZI_ARTICLES = [
  { slug: "bat-tu-la-gi", title: "Bát Tự là gì?", summary: "Tám chữ can chi, nguồn gốc Tử Bình và cách đọc một lá số." },
  { slug: "tiet-khi", title: "Tiết khí và lịch Bát Tự", summary: "Vì sao năm đổi tại Lập Xuân và tháng đổi theo mười hai tiết." },
  { slug: "nhat-chu", title: "Mười Nhật chủ", summary: "Từ cây đại thụ Giáp Mộc tới giọt sương Quý Thủy." },
  { slug: "thap-than", title: "Thập thần", summary: "Mười vai trò của các chữ đối với Nhật chủ." },
  { slug: "tang-can", title: "Tàng can trong địa chi", summary: "Những thiên can ẩn trong mười hai địa chi." },
  { slug: "suc-manh-nhat-chu", title: "Vượng tướng hưu tù tử", summary: "Mùa sinh và cách đánh giá Nhật chủ mạnh hay yếu." },
  { slug: "hop-xung-hinh-hai", title: "Hợp, xung, hình, hại", summary: "Các quan hệ giữa can với can, chi với chi." },
  { slug: "dai-van-luu-nien", title: "Đại vận và lưu niên", summary: "Chu kỳ mười năm và chủ đề của từng năm." },
] as const;

export type BaziArticleSlug = (typeof BAZI_ARTICLES)[number]["slug"];
