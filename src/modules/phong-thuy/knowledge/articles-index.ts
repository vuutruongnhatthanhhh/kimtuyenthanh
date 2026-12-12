/** Danh mục bài kiến thức Phong thủy. Tách khỏi nội dung để thanh tìm kiếm ở client không phải tải cả bài. */
export const FENGSHUI_ARTICLES = [
  { slug: "phong-thuy-la-gi", title: "Phong thủy là gì?", summary: "Gió, nước và cách người xưa chọn chỗ ở." },
  { slug: "bat-trach", title: "Bát Trạch và tám sao", summary: "Sinh Khí, Thiên Y, Diên Niên, Phục Vị và bốn hướng kém." },
  { slug: "dong-tay-tu-menh", title: "Đông tứ mệnh, Tây tứ mệnh", summary: "Cách tính cung phi theo năm sinh và giới tính." },
  { slug: "xac-dinh-huong-nha", title: "Cách xác định hướng nhà", summary: "Đo la bàn, 24 sơn và những lỗi thường gặp." },
  { slug: "tuoi-lam-nha", title: "Tuổi làm nhà", summary: "Kim Lâu, Hoang Ốc, Tam Tai và tục mượn tuổi." },
  { slug: "mau-sac-ngu-hanh", title: "Màu sắc theo ngũ hành", summary: "Màu bản mệnh, màu tương sinh và màu nên dùng ít." },
  { slug: "ngoi-nha-tot", title: "Phong thủy và một ngôi nhà tốt", summary: "Khi quan niệm cũ gặp kiến trúc hiện đại." },
] as const;

export type FengShuiArticleSlug = (typeof FENGSHUI_ARTICLES)[number]["slug"];
