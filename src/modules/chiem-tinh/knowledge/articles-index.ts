/** Danh mục bài kiến thức Chiêm tinh. Tách khỏi nội dung để thanh tìm kiếm ở client không phải tải cả bài. */
export const ASTRO_ARTICLES = [
  { slug: "chiem-tinh-la-gi", title: "Chiêm tinh học là gì?", summary: "Bản đồ sao, hoàng đạo nhiệt đới và giới hạn của môn này." },
  { slug: "12-cung-hoang-dao", title: "Mười hai cung hoàng đạo", summary: "Ngày tháng, nguyên tố, tính chất và chủ tinh của từng cung." },
  { slug: "cac-hanh-tinh", title: "Mười hành tinh", summary: "Mỗi hành tinh tượng trưng cho một phần trong con người bạn." },
  { slug: "cung-moc", title: "Cung mọc và bộ ba chính", summary: "Vì sao cần giờ sinh, và Mặt Trời, Mặt Trăng, cung mọc khác nhau thế nào." },
  { slug: "12-nha", title: "Mười hai nhà", summary: "Mười hai lĩnh vực đời sống và các hệ chia nhà." },
  { slug: "goc-chieu", title: "Góc chiếu", summary: "Giao hội, lục hợp, vuông góc, tam hợp, đối đỉnh." },
  { slug: "nguyen-to-tinh-chat", title: "Bốn nguyên tố, ba tính chất", summary: "Lửa, Đất, Khí, Nước và Tiên phong, Kiên định, Linh hoạt." },
] as const;

export type AstroArticleSlug = (typeof ASTRO_ARTICLES)[number]["slug"];
