/** Danh mục bài kiến thức Kinh Dịch. Tách khỏi nội dung để thanh tìm kiếm ở client không phải tải cả bài. */
export const ICHING_ARTICLES = [
  { slug: "kinh-dich-la-gi", title: "Kinh Dịch là gì?", summary: "Từ sách bói thời Chu đến kinh điển triết học phương Đông." },
  { slug: "am-duong-va-hao", title: "Âm dương và sáu hào", summary: "Vạch liền, vạch đứt và vị trí của từng hào trong quẻ." },
  { slug: "bat-quai", title: "Bát quái", summary: "Tám quẻ đơn: tượng, ngũ hành, gia đình và phương vị." },
  { slug: "cach-gieo-que", title: "Cách gieo quẻ bằng đồng xu", summary: "Ba đồng xu, sáu lần gieo, và vì sao có hào động." },
  { slug: "hao-dong-bien-que", title: "Hào động, biến quẻ, hỗ quẻ", summary: "Đọc quẻ thế nào khi có một, hai hay cả sáu hào động." },
  { slug: "mai-hoa-dich-so", title: "Mai Hoa Dịch Số", summary: "Lập quẻ từ thời gian theo phép của Thiệu Ung." },
  { slug: "64-que", title: "Bảng 64 quẻ", summary: "Tra quẻ nhanh từ thượng quái và hạ quái." },
] as const;

export type IchingArticleSlug = (typeof ICHING_ARTICLES)[number]["slug"];
