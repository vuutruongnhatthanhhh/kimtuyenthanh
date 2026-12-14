/** Danh mục bài kiến thức Sim số. */
export const SIM_ARTICLES = [
  { slug: "y-nghia-cac-con-so", title: "Ý nghĩa các con số", summary: "Vì sao 6 là lộc, 8 là phát: con số qua cách đọc Hán Việt và dân gian." },
  { slug: "que-kinh-dich-sim", title: "Lập quẻ Kinh Dịch từ số điện thoại", summary: "Cách chia dãy số thành thượng quái, hạ quái và hào động." },
  { slug: "ngu-hanh-con-so", title: "Ngũ hành của con số", summary: "Hà Đồ, hành của từng số và cách so với mệnh." },
  { slug: "am-duong-va-nut", title: "Âm dương và số nút", summary: "Số chẵn lẻ, tổng nút và những cách tính dân gian khác." },
  { slug: "cac-dang-sim-dep", title: "Các dạng sim đẹp", summary: "Tứ quý, tam hoa, số tiến, taxi, lặp, gánh, năm sinh." },
  { slug: "dau-so-nha-mang", title: "Đầu số các nhà mạng", summary: "Đầu số hiện nay, đợt đổi 11 số sang 10 số năm 2018 và chuyển mạng giữ số." },
  { slug: "chon-sim-tinh-tao", title: "Chọn sim tỉnh táo", summary: "Dễ nhớ, chính chủ, giá hợp lý và cẩn thận với lời hứa “cải vận”." },
] as const;

export type SimArticleSlug = (typeof SIM_ARTICLES)[number]["slug"];
