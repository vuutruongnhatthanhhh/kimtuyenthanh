/** Danh mục bài kiến thức Tình duyên. Tách khỏi nội dung để thanh tìm kiếm ở client không phải tải cả bài. */
export const COMPAT_ARTICLES = [
  { slug: "xem-tuoi-vo-chong", title: "Xem tuổi vợ chồng là gì?", summary: "Nguồn gốc, các phép xem phổ biến và cách đọc cho đúng tinh thần." },
  { slug: "tam-hop-luc-hop-tu-hanh-xung", title: "Tam hợp, lục hợp, tứ hành xung", summary: "Quan hệ giữa mười hai con giáp và ý nghĩa khi so hai tuổi." },
  { slug: "nap-am-sinh-khac", title: "Mệnh nạp âm và sinh khắc", summary: "Vì sao “Kim khắc Mộc” không có nghĩa là không thể sống cùng nhau." },
  { slug: "cung-phi-bat-trach", title: "Cung phi Bát trạch", summary: "Cách tính quẻ mệnh và tám sao khi ghép hai người." },
  { slug: "so-hop-bat-tu", title: "So hợp hai lá số Bát Tự", summary: "Nhật chủ, cung phối ngẫu và ngũ hành bổ trợ." },
  { slug: "kim-lau-tam-tai", title: "Kim Lâu, Tam tai và chọn năm cưới", summary: "Các kiêng kỵ dân gian khi cưới hỏi và cách nhìn nhận." },
] as const;

export type CompatArticleSlug = (typeof COMPAT_ARTICLES)[number]["slug"];
