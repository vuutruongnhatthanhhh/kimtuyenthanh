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
  { slug: "tu-vi", name: "Tử Vi Đẩu Số", category: "huyen-hoc", status: "active", onDashboard: true, short: "Lập lá số 12 cung và đọc luận giải có cơ sở rõ ràng.", about: "" },
  { slug: "bat-tu", name: "Bát Tự – Tứ Trụ", category: "huyen-hoc", status: "active", onDashboard: true, short: "Bốn trụ năm, tháng, ngày, giờ và tương quan ngũ hành.", about: "" },
  { slug: "than-so-hoc", name: "Thần số học", category: "huyen-hoc", status: "active", onDashboard: true, short: "Ý nghĩa các con số từ ngày sinh và họ tên.", about: "" },
  { slug: "tinh-duyen", name: "Tình duyên – Hôn nhân", category: "huyen-hoc", status: "active", onDashboard: true, short: "Đặt hai lá số cạnh nhau để cùng suy ngẫm.", about: "" },
  { slug: "phong-thuy", name: "Phong thủy", category: "phong-thuy", status: "active", onDashboard: true, short: "Hướng nhà, bố cục và không gian sống.", about: "" },
  soon("lich-van-nien", "Lịch vạn niên", "tien-ich", "Lịch âm dương và can chi từng ngày.", "Lịch tháng đầy đủ âm dương, kèm tiết khí. Trong lúc chờ, bạn có thể đổi ngày âm dương ở trang Tra cứu nhanh."),
  soon("dat-ten", "Đặt tên", "phong-thuy", "Gợi ý tên theo ngũ hành và nghĩa Hán Việt.", "Tra nghĩa Hán Việt của tên và tương quan ngũ hành với năm sinh."),
  { slug: "chiem-tinh", name: "Chiêm tinh học", category: "huyen-hoc", status: "active", onDashboard: true, short: "Bản đồ sao phương Tây lúc bạn chào đời.", about: "" },
  { slug: "kinh-dich", name: "Kinh Dịch", category: "huyen-hoc", status: "active", onDashboard: true, short: "Sáu mươi tư quẻ và lời khuyên của người xưa.", about: "" },
  { slug: "tarot", name: "Tarot", category: "huyen-hoc", status: "active", onDashboard: true, short: "Bảy mươi tám lá bài để tự đối thoại.", about: "" },
  soon("tro-ly-ai", "Trợ lý AI", "tien-ich", "Hỏi đáp dựa trên lá số bạn đã lập.", "Trợ lý chỉ diễn đạt lại dữ liệu lá số đã tính, không tự thêm sao hay tự tạo dự đoán."),
  soon("cua-hang", "Cửa hàng phong thủy", "cua-hang", "Trầm hương, đá tự nhiên và vật phẩm trang trí.", "Vật phẩm văn hóa và trang trí. Mệnh An không bán vật phẩm như cách ngăn tai họa."),
  soon("phong-thuy-van-phong", "Phong thủy văn phòng", "phong-thuy", "Bố trí bàn làm việc và văn phòng.", "Gợi ý bố trí nơi làm việc theo quan niệm truyền thống.", false),
  soon("sim-so", "Sim số", "phong-thuy", "Ý nghĩa dãy số điện thoại.", "Đọc ý nghĩa dãy số theo quan niệm dân gian.", false),
  soon("bien-so-xe", "Biển số xe", "phong-thuy", "Ý nghĩa biển số xe.", "Đọc ý nghĩa biển số theo quan niệm dân gian.", false),
  soon("gio-hang", "Giỏ hàng", "cua-hang", "", "Giỏ hàng mở cùng Cửa hàng phong thủy.", false),
  soon("don-hang", "Đơn hàng của tôi", "cua-hang", "", "Đơn hàng mở cùng Cửa hàng phong thủy.", false),
  soon("premium", "Thành viên Premium", "tien-ich", "", "Gói thành viên với báo cáo chuyên sâu và nhiều hồ sơ. Hiện mọi nội dung trên Mệnh An đều miễn phí.", false),
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const comingSoonServices = SERVICES.filter((s) => s.status === "coming_soon");
