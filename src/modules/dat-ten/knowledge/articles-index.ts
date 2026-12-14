/** Danh mục bài kiến thức Đặt tên. */
export const NAMING_ARTICLES = [
  { slug: "ho-ten-nguoi-viet", title: "Họ tên người Việt", summary: "Họ, chữ đệm, tên và những thay đổi qua thời gian." },
  { slug: "han-viet-trong-ten", title: "Chữ Hán Việt trong tên", summary: "Một âm nhiều nghĩa: chọn chữ để tên mang đúng ý." },
  { slug: "ngu-hanh-trong-ten", title: "Ngũ hành trong tên", summary: "Hành của chữ theo bộ thủ và cách so với mệnh của con." },
  { slug: "am-dieu-cua-ten", title: "Âm điệu của tên", summary: "Thanh bằng, thanh trắc và cách đọc thử một cái tên." },
  { slug: "kieng-huy", title: "Tục kiêng húy", summary: "Tránh trùng tên người lớn trong họ và chuyện tên gọi ở nhà." },
  { slug: "phap-luat-ve-ten", title: "Pháp luật về họ tên", summary: "Những điều Bộ luật Dân sự quy định khi đặt và đổi tên." },
  { slug: "dat-ten-thoi-nay", title: "Đặt tên thời nay", summary: "Dễ đọc, dễ viết, đi được xa: những điều thực tế nên cân nhắc." },
] as const;

export type NamingArticleSlug = (typeof NAMING_ARTICLES)[number]["slug"];
