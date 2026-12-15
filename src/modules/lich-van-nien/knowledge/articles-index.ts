/** Danh mục bài kiến thức Lịch vạn niên. */
export const CALENDAR_ARTICLES = [
  { slug: "am-lich-viet-nam", title: "Âm lịch Việt Nam tính thế nào", summary: "Tuần trăng, Đông chí, tháng nhuận và vì sao Tết Việt có năm khác Tết Trung Quốc." },
  { slug: "can-chi", title: "Can chi của ngày, tháng, năm", summary: "Mười can, mười hai chi, vòng sáu mươi và nạp âm." },
  { slug: "24-tiet-khi", title: "24 tiết khí", summary: "Lịch mùa vụ theo vị trí Mặt Trời, nằm ngay trong âm lịch." },
  { slug: "hoang-dao-hac-dao", title: "Ngày và giờ hoàng đạo", summary: "Mười hai thần trực nhật và cách lịch cũ chia ngày tốt, ngày xấu." },
  { slug: "thap-nhi-truc", title: "Mười hai trực", summary: "Kiến, Trừ, Mãn, Bình… mỗi trực hợp với việc gì." },
  { slug: "nhi-thap-bat-tu", title: "Nhị thập bát tú", summary: "Hai mươi tám chòm sao trên đường đi của Mặt Trăng và vòng 28 ngày." },
  { slug: "ngay-kieng-dan-gian", title: "Ngày kiêng trong dân gian", summary: "Tam nương, Nguyệt kỵ, Dương Công kỵ: từ đâu ra và nên hiểu thế nào." },
  { slug: "le-tet-co-truyen", title: "Lễ tết cổ truyền theo âm lịch", summary: "Từ Tết Nguyên Đán đến ông Công ông Táo: một năm lễ tết của người Việt." },
] as const;

export type CalendarArticleSlug = (typeof CALENDAR_ARTICLES)[number]["slug"];
