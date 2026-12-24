export type ServiceStatus = "active" | "coming_soon" | "disabled";
export type ServiceCategory = "huyen-hoc" | "phong-thuy" | "tien-ich" | "cua-hang";

export interface Service {
  slug: string;
  name: string;
  short: string;
  /** Dùng cho trang "sắp ra mắt": dịch vụ sẽ làm gì. */
  about: string;
  category: ServiceCategory;
  status: ServiceStatus;
  /** Có mặt trong lưới 12 danh mục ở Dashboard. */
  onDashboard: boolean;
}

const soon = (slug: string, name: string, category: ServiceCategory, short: string, about: string, onDashboard = true): Service => ({ slug, name, category, short, about, status: "coming_soon", onDashboard });

/** Nguồn dữ liệu cục bộ cho danh mục dịch vụ; cấu trúc khớp bảng `services` trên Supabase. */
export const SERVICES: Service[] = [
  { slug: "van-han", name: "Vận hạn 2027", category: "huyen-hoc", status: "active", onDashboard: true, short: "Năm Đinh Mùi của riêng bạn: sự nghiệp, tiền bạc, tình cảm, sức khỏe và từng tháng.", about: "" },
  { slug: "tu-vi", name: "Tử Vi Đẩu Số", category: "huyen-hoc", status: "active", onDashboard: true, short: "Lập lá số 12 cung và đọc luận giải có cơ sở rõ ràng.", about: "" },
  { slug: "bat-tu", name: "Bát Tự – Tứ Trụ", category: "huyen-hoc", status: "active", onDashboard: true, short: "Bốn trụ năm, tháng, ngày, giờ và tương quan ngũ hành.", about: "" },
  { slug: "than-so-hoc", name: "Thần số học", category: "huyen-hoc", status: "active", onDashboard: true, short: "Ý nghĩa các con số từ ngày sinh và họ tên.", about: "" },
  { slug: "tinh-duyen", name: "Tình duyên – Hôn nhân", category: "huyen-hoc", status: "active", onDashboard: true, short: "Đặt hai lá số cạnh nhau để cùng suy ngẫm.", about: "" },
  { slug: "phong-thuy", name: "Phong thủy", category: "phong-thuy", status: "active", onDashboard: true, short: "Hướng nhà, bố cục và không gian sống.", about: "" },
  { slug: "lich-van-nien", name: "Lịch vạn niên", category: "tien-ich", status: "active", onDashboard: true, short: "Lịch âm dương, can chi, ngày giờ hoàng đạo và chọn ngày tốt.", about: "" },
  { slug: "dat-ten", name: "Đặt tên", category: "phong-thuy", status: "active", onDashboard: true, short: "Gợi ý tên theo ngũ hành và nghĩa Hán Việt.", about: "" },
  { slug: "chiem-tinh", name: "Chiêm tinh học", category: "huyen-hoc", status: "active", onDashboard: true, short: "Bản đồ sao phương Tây lúc bạn chào đời.", about: "" },
  { slug: "kinh-dich", name: "Kinh Dịch", category: "huyen-hoc", status: "active", onDashboard: true, short: "Sáu mươi tư quẻ và lời khuyên của người xưa.", about: "" },
  { slug: "tarot", name: "Tarot", category: "huyen-hoc", status: "active", onDashboard: true, short: "Bảy mươi tám lá bài để tự đối thoại.", about: "" },
  soon("tro-ly-ai", "Trợ lý AI", "tien-ich", "Hỏi đáp dựa trên lá số bạn đã lập.", "Trợ lý chỉ diễn đạt lại dữ liệu lá số đã tính, không tự thêm sao hay tự tạo dự đoán."),
  soon("cua-hang", "Cửa hàng phong thủy", "cua-hang", "Trầm hương, đá tự nhiên và vật phẩm trang trí.", "Vật phẩm văn hóa và trang trí. Kim Tuyền Thanh không bán vật phẩm như cách ngăn tai họa."),
  { slug: "phong-thuy-van-phong", name: "Phong thủy văn phòng", category: "phong-thuy", status: "active", onDashboard: false, short: "Bố trí bàn làm việc và văn phòng.", about: "" },
  { slug: "sim-so", name: "Sim số", category: "phong-thuy", status: "active", onDashboard: false, short: "Ý nghĩa dãy số điện thoại.", about: "" },
  { slug: "bien-so-xe", name: "Biển số xe", category: "phong-thuy", status: "active", onDashboard: false, short: "Ý nghĩa biển số xe.", about: "" },
  soon("gio-hang", "Giỏ hàng", "cua-hang", "", "Giỏ hàng mở cùng Cửa hàng phong thủy.", false),
  soon("don-hang", "Đơn hàng của tôi", "cua-hang", "", "Đơn hàng mở cùng Cửa hàng phong thủy.", false),
  { slug: "premium", name: "Mua lượt xem", category: "tien-ich", status: "active", onDashboard: false, short: "Mua lượt để xem kết quả đầy đủ.", about: "" },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const comingSoonServices = SERVICES.filter((s) => s.status === "coming_soon");
