/** Danh mục bài kiến thức Biển số xe. */
export const PLATE_ARTICLES = [
  { slug: "cau-tao-bien-so", title: "Cấu tạo biển số xe", summary: "Mã tỉnh, sê-ri, số thứ tự và ý nghĩa màu nền biển." },
  { slug: "cach-xem-bien-so", title: "Cách xem biển số theo dân gian", summary: "Số nút, cặp số, âm dương và những điều người xem biển hay để ý." },
  { slug: "cac-dang-bien-dep", title: "Các dạng biển số đẹp", summary: "Ngũ quý, tứ quý, tam hoa, sảnh tiến, lặp, kép, gánh." },
  { slug: "que-kinh-dich-bien-so", title: "Lập quẻ Kinh Dịch từ biển số", summary: "Chia dãy số thành hai nửa, tìm thượng quái, hạ quái và hào động." },
  { slug: "mau-xe-hop-menh", title: "Màu xe hợp mệnh", summary: "Chọn màu xe theo ngũ hành và theo những điều thực tế." },
  { slug: "bien-dinh-danh-va-dau-gia", title: "Biển số định danh và đấu giá", summary: "Biển số gắn với chủ xe và cách người mua biển đẹp ngày nay." },
  { slug: "binh-an-tren-duong", title: "Bình an trên đường", summary: "Tục cúng xe mới và những việc thực sự giữ an toàn." },
] as const;

export type PlateArticleSlug = (typeof PLATE_ARTICLES)[number]["slug"];
