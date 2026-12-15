import { serviceBySlug } from "./services";

export interface NavItem { label: string; href: string; icon: string; soon?: boolean }

const svc = (slug: string, icon: string, label?: string): NavItem => {
  const s = serviceBySlug(slug)!;
  return { label: label ?? s.name, href: `/${slug}`, icon, soon: s.status === "coming_soon" };
};

export const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: "Tổng quan",
    items: [
      { label: "Trang chủ", href: "/", icon: "home" },
      { label: "Hồ sơ của tôi", href: "/ho-so-cua-toi", icon: "users" },
      { label: "Báo cáo của tôi", href: "/bao-cao-cua-toi", icon: "scroll" },
      { label: "Lịch sử tra cứu", href: "/lich-su-tra-cuu", icon: "history" },
    ],
  },
  {
    title: "Huyền học",
    items: [svc("tu-vi", "sparkles"), svc("bat-tu", "columns"), svc("than-so-hoc", "hash"), svc("tinh-duyen", "heart"), svc("chiem-tinh", "orbit"), svc("tarot", "cards"), svc("kinh-dich", "menu")],
  },
  {
    title: "Phong thủy",
    items: [
      svc("phong-thuy", "house", "Phong thủy nhà cửa"), svc("phong-thuy-van-phong", "building"), { label: "Ngũ hành và cung mệnh", href: "/tra-cuu", icon: "flame" },
      svc("sim-so", "phone"), svc("bien-so-xe", "car"), svc("dat-ten", "pen"),
    ],
  },
  { title: "Tiện ích", items: [svc("lich-van-nien", "calendar"), svc("tro-ly-ai", "bot"), { label: "Kiến thức huyền học", href: "/kien-thuc", icon: "book" }] },
  { title: "Cửa hàng", items: [svc("cua-hang", "gem", "Vật phẩm phong thủy"), svc("gio-hang", "cart"), svc("don-hang", "package")] },
  { title: "Tài khoản", items: [svc("premium", "crown"), { label: "Cài đặt", href: "/tai-khoan", icon: "settings" }] },
];

export const FOOTER_LINKS = [
  { label: "Giới thiệu", href: "/gioi-thieu" },
  { label: "Điều khoản sử dụng", href: "/dieu-khoan" },
  { label: "Chính sách bảo mật", href: "/chinh-sach-bao-mat" },
  { label: "Chính sách thanh toán", href: "/chinh-sach-thanh-toan" },
  { label: "Giới hạn trách nhiệm", href: "/gioi-han-trach-nhiem" },
  { label: "Liên hệ", href: "/lien-he" },
];

/** Nhãn breadcrumb cho các đoạn URL không phải dịch vụ. */
export const SEGMENT_LABELS: Record<string, string> = {
  "lap-la-so": "Lập lá số", "ket-qua": "Kết quả", "kien-thuc": "Kiến thức", "tra-cuu": "Tra cứu nhanh", "dang-nhap": "Đăng nhập", "dang-ky": "Đăng ký",
  "quen-mat-khau": "Quên mật khẩu", "dat-lai-mat-khau": "Đặt lại mật khẩu", "tai-khoan": "Cài đặt tài khoản", "ho-so-cua-toi": "Hồ sơ của tôi",
  "bao-cao-cua-toi": "Báo cáo của tôi", "lich-su-tra-cuu": "Lịch sử tra cứu",
  tinh: "Tính", xem: "Xem tuổi", "lap-ban-do": "Lập bản đồ sao", "rut-bai": "Rút bài", bai: "78 lá bài", "gieo-que": "Gieo quẻ", que: "64 quẻ", "xem-huong": "Xem hướng", "nguyen-tac": "Bố trí từng phòng", "cung-menh": "Tra cung mệnh", "ban-lam-viec": "Bàn làm việc", "bo-tri": "Bố trí văn phòng", "cay-hop-menh": "Cây hợp mệnh", "xem-sim": "Xem sim", "y-nghia": "Ý nghĩa con số", "dau-so": "Đầu số nhà mạng", "xem-bien": "Xem biển số", "ma-tinh": "Mã tỉnh", "mau-xe": "Màu xe hợp mệnh", "goi-y": "Gợi ý tên", "phan-tich": "Phân tích tên", "tu-dien": "Từ điển tên", "xem-ngay": "Xem ngày", "ngay-tot": "Chọn ngày tốt", "tiet-khi": "24 tiết khí", "ngay-le": "Ngày lễ",
  ...Object.fromEntries(FOOTER_LINKS.map((l) => [l.href.slice(1), l.label])),
};
