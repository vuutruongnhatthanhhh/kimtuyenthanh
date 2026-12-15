/**
 * Bảng tra của lịch vạn sự truyền thống. Đây là quy ước dân gian để tham khảo,
 * không phải dự báo. Nguồn: các quy tắc phổ biến trong lịch vạn sự Á Đông
 * (Kiến Trừ thập nhị khách, Nhị thập bát tú, Hoàng đạo thập nhị thần).
 */

export interface Truc { name: string; han: string; good: string; avoid: string }
/** 12 trực, bắt đầu từ Kiến: ngày có chi trùng chi tháng (tính theo tiết khí). */
export const TRUC: Truc[] = [
  { name: "Kiến", han: "建", good: "Khởi đầu việc mới, xuất hành, nhậm chức.", avoid: "Động thổ, đào đất." },
  { name: "Trừ", han: "除", good: "Dọn dẹp, sửa sang, bỏ cái cũ, khám chữa bệnh.", avoid: "Cưới hỏi, đi xa." },
  { name: "Mãn", han: "满", good: "Khai trương, cầu tài, cúng lễ, nhập trạch.", avoid: "Kiện tụng, nhậm chức." },
  { name: "Bình", han: "平", good: "Việc thường ngày, sửa đường, san lấp.", avoid: "Khởi sự việc lớn." },
  { name: "Định", han: "定", good: "Cưới hỏi, ký kết, nhập học, mua bán.", avoid: "Kiện tụng, đi xa." },
  { name: "Chấp", han: "执", good: "Xây dựng, trồng cây, tuyển người.", avoid: "Xuất hành, dọn nhà." },
  { name: "Phá", han: "破", good: "Phá dỡ nhà cũ, dọn dẹp.", avoid: "Phần lớn việc trọng đại." },
  { name: "Nguy", han: "危", good: "Lễ bái, việc nhỏ cần cẩn trọng.", avoid: "Leo cao, đi thuyền, khởi sự lớn." },
  { name: "Thành", han: "成", good: "Hầu hết mọi việc: cưới hỏi, khai trương, nhập trạch.", avoid: "Kiện tụng." },
  { name: "Thu", han: "收", good: "Thu hoạch, thu nợ, nhập kho, mua sắm.", avoid: "Khai trương, an táng." },
  { name: "Khai", han: "开", good: "Khai trương, động thổ, nhập học, cưới hỏi.", avoid: "An táng." },
  { name: "Bế", han: "闭", good: "Đắp đê, lấp hố, việc cần đóng lại.", avoid: "Khai trương, đi xa, chữa mắt." },
];

export type Group = "dong" | "bac" | "tay" | "nam";
export interface Xiu { name: string; full: string; han: string; good: boolean; group: Group }
const XIU_ROWS: [string, string, string, boolean][] = [
  ["Giác", "Giác Mộc Giao", "角", true], ["Cang", "Cang Kim Long", "亢", false], ["Đê", "Đê Thổ Lạc", "氐", false], ["Phòng", "Phòng Nhật Thố", "房", true],
  ["Tâm", "Tâm Nguyệt Hồ", "心", false], ["Vĩ", "Vĩ Hỏa Hổ", "尾", true], ["Cơ", "Cơ Thủy Báo", "箕", true],
  ["Đẩu", "Đẩu Mộc Giải", "斗", true], ["Ngưu", "Ngưu Kim Ngưu", "牛", false], ["Nữ", "Nữ Thổ Bức", "女", false], ["Hư", "Hư Nhật Thử", "虚", false],
  ["Nguy", "Nguy Nguyệt Yến", "危", false], ["Thất", "Thất Hỏa Trư", "室", true], ["Bích", "Bích Thủy Du", "壁", true],
  ["Khuê", "Khuê Mộc Lang", "奎", false], ["Lâu", "Lâu Kim Cẩu", "娄", true], ["Vị", "Vị Thổ Trĩ", "胃", true], ["Mão", "Mão Nhật Kê", "昴", false],
  ["Tất", "Tất Nguyệt Ô", "毕", true], ["Chủy", "Chủy Hỏa Hầu", "觜", false], ["Sâm", "Sâm Thủy Viên", "参", true],
  ["Tỉnh", "Tỉnh Mộc Hãn", "井", true], ["Quỷ", "Quỷ Kim Dương", "鬼", false], ["Liễu", "Liễu Thổ Chương", "柳", false], ["Tinh", "Tinh Nhật Mã", "星", false],
  ["Trương", "Trương Nguyệt Lộc", "张", true], ["Dực", "Dực Hỏa Xà", "翼", false], ["Chẩn", "Chẩn Thủy Dẫn", "轸", true],
];
const GROUPS: Group[] = ["dong", "bac", "tay", "nam"];
/** 28 sao theo thứ tự, mỗi phương 7 sao. */
export const XIU: Xiu[] = XIU_ROWS.map(([name, full, han, good], i) => ({ name, full, han, good, group: GROUPS[Math.floor(i / 7)] }));
export const GROUP_NAMES: Record<Group, string> = { dong: "Thanh Long phương Đông", bac: "Huyền Vũ phương Bắc", tay: "Bạch Hổ phương Tây", nam: "Chu Tước phương Nam" };

export interface Than { name: string; han: string; hoangDao: boolean }
/** 12 thần trực nhật, xoay vòng theo chi của ngày (hoặc của giờ). */
export const THAN: Than[] = [
  ["Thanh Long", "青龙", true], ["Minh Đường", "明堂", true], ["Thiên Hình", "天刑", false], ["Chu Tước", "朱雀", false],
  ["Kim Quỹ", "金匮", true], ["Bảo Quang", "天德", true], ["Bạch Hổ", "白虎", false], ["Ngọc Đường", "玉堂", true],
  ["Thiên Lao", "天牢", false], ["Huyền Vũ", "玄武", false], ["Tư Mệnh", "司命", true], ["Câu Trận", "勾陈", false],
].map(([name, han, hoangDao]) => ({ name: name as string, han: han as string, hoangDao: hoangDao as boolean }));

export interface Term { name: string; han: string; longitude: number; season: string; meaning: string }
/** 24 tiết khí theo thứ tự trong năm dương lịch, bắt đầu từ Tiểu hàn. */
export const TERMS: Term[] = [
  { name: "Tiểu hàn", han: "小寒", longitude: 285, season: "Đông", meaning: "Rét nhẹ. Bắt đầu những ngày lạnh nhất; miền Bắc thường có gió mùa đông bắc." },
  { name: "Đại hàn", han: "大寒", longitude: 300, season: "Đông", meaning: "Rét đậm. Cao điểm giá lạnh, cũng là lúc nhà nhà chuẩn bị Tết." },
  { name: "Lập xuân", han: "立春", longitude: 315, season: "Xuân", meaning: "Bắt đầu mùa xuân. Theo lịch tiết khí, năm mới tính từ đây; tháng Dần bắt đầu." },
  { name: "Vũ thủy", han: "雨水", longitude: 330, season: "Xuân", meaning: "Mưa ẩm. Mưa phùn xuân, cây cối đâm chồi." },
  { name: "Kinh trập", han: "惊蛰", longitude: 345, season: "Xuân", meaning: "Sâu nở. Sấm xuân đánh thức côn trùng ngủ đông." },
  { name: "Xuân phân", han: "春分", longitude: 0, season: "Xuân", meaning: "Giữa xuân. Ngày và đêm dài gần bằng nhau." },
  { name: "Thanh minh", han: "清明", longitude: 15, season: "Xuân", meaning: "Trời trong sáng. Mùa tảo mộ, đi chơi xuân (đạp thanh)." },
  { name: "Cốc vũ", han: "谷雨", longitude: 30, season: "Xuân", meaning: "Mưa rào. Mưa nuôi lúa mạ, thuận cho gieo trồng." },
  { name: "Lập hạ", han: "立夏", longitude: 45, season: "Hạ", meaning: "Bắt đầu mùa hè." },
  { name: "Tiểu mãn", han: "小满", longitude: 60, season: "Hạ", meaning: "Lũ nhỏ, hạt lúa bắt đầu chắc." },
  { name: "Mang chủng", han: "芒种", longitude: 75, season: "Hạ", meaning: "Chòm sao Tua Rua mọc; mùa gặt và gieo cấy vụ mới." },
  { name: "Hạ chí", han: "夏至", longitude: 90, season: "Hạ", meaning: "Giữa hè. Ngày dài nhất năm ở Bắc bán cầu." },
  { name: "Tiểu thử", han: "小暑", longitude: 105, season: "Hạ", meaning: "Nóng nhẹ. Mùa mưa bão bắt đầu." },
  { name: "Đại thử", han: "大暑", longitude: 120, season: "Hạ", meaning: "Nóng oi. Những ngày nóng nhất năm." },
  { name: "Lập thu", han: "立秋", longitude: 135, season: "Thu", meaning: "Bắt đầu mùa thu." },
  { name: "Xử thử", han: "处暑", longitude: 150, season: "Thu", meaning: "Hết nóng, mưa ngâu tháng Bảy." },
  { name: "Bạch lộ", han: "白露", longitude: 165, season: "Thu", meaning: "Nắng nhạt, sương sớm trắng trên lá." },
  { name: "Thu phân", han: "秋分", longitude: 180, season: "Thu", meaning: "Giữa thu. Ngày và đêm lại dài bằng nhau." },
  { name: "Hàn lộ", han: "寒露", longitude: 195, season: "Thu", meaning: "Mát mẻ, sương lạnh." },
  { name: "Sương giáng", han: "霜降", longitude: 210, season: "Thu", meaning: "Sương mù xuất hiện, trời se lạnh." },
  { name: "Lập đông", han: "立冬", longitude: 225, season: "Đông", meaning: "Bắt đầu mùa đông." },
  { name: "Tiểu tuyết", han: "小雪", longitude: 240, season: "Đông", meaning: "Tuyết xuất hiện ở xứ lạnh; miền Bắc hanh khô." },
  { name: "Đại tuyết", han: "大雪", longitude: 255, season: "Đông", meaning: "Tuyết dày ở xứ lạnh; trời rét." },
  { name: "Đông chí", han: "冬至", longitude: 270, season: "Đông", meaning: "Giữa đông. Đêm dài nhất năm; tháng Một âm lịch luôn chứa ngày này." },
];

/** Hướng theo bát quái, như trong lịch vạn sự. */
export const DIRECTIONS = { "Đông Bắc": "Cấn", "Tây Bắc": "Càn", "Tây Nam": "Khôn", Nam: "Ly", "Đông Nam": "Tốn", Bắc: "Khảm", Đông: "Chấn", Tây: "Đoài" } as const;
export type Direction = keyof typeof DIRECTIONS;
/** Hỷ thần theo can ngày: Giáp Kỷ Đông Bắc, Ất Canh Tây Bắc, Bính Tân Tây Nam, Đinh Nhâm Nam, Mậu Quý Đông Nam. */
export const HY_THAN: Direction[] = ["Đông Bắc", "Tây Bắc", "Tây Nam", "Nam", "Đông Nam", "Đông Bắc", "Tây Bắc", "Tây Nam", "Nam", "Đông Nam"];
/** Tài thần theo can ngày. */
export const TAI_THAN: Direction[] = ["Đông Bắc", "Đông Bắc", "Tây Nam", "Tây Nam", "Bắc", "Bắc", "Đông", "Đông", "Nam", "Nam"];

/** Ngày âm lịch dân gian thường tránh khởi sự lớn. */
export const TAM_NUONG = [3, 7, 13, 18, 22, 27];
export const NGUYET_KY = [5, 14, 23];
/** Dương Công kỵ nhật: [tháng âm, ngày âm]. */
export const DUONG_CONG: [number, number][] = [[1, 13], [2, 11], [3, 9], [4, 7], [5, 5], [6, 3], [7, 8], [7, 29], [8, 27], [9, 25], [10, 23], [11, 21], [12, 19]];

export interface Task { id: string; name: string; truc: number[]; note: string }
/** Trực hợp cho từng việc, theo bảng Kiến Trừ ở trên. */
export const TASKS: Task[] = [
  { id: "cuoi-hoi", name: "Cưới hỏi", truc: [4, 8, 10], note: "Trực Định, Thành, Khai." },
  { id: "khai-truong", name: "Khai trương, mở hàng", truc: [2, 4, 8, 10], note: "Trực Mãn, Định, Thành, Khai." },
  { id: "dong-tho", name: "Động thổ, xây nhà", truc: [4, 5, 8, 10], note: "Trực Định, Chấp, Thành, Khai." },
  { id: "nhap-trach", name: "Về nhà mới", truc: [2, 4, 8, 10], note: "Trực Mãn, Định, Thành, Khai." },
  { id: "xuat-hanh", name: "Xuất hành, đi xa", truc: [0, 8, 10], note: "Trực Kiến, Thành, Khai." },
  { id: "ky-ket", name: "Ký kết, giao dịch", truc: [4, 5, 8, 10], note: "Trực Định, Chấp, Thành, Khai." },
  { id: "nhap-hoc", name: "Nhập học, thi cử", truc: [0, 4, 8, 10], note: "Trực Kiến, Định, Thành, Khai." },
];

export interface Holiday { day: number; month: number; name: string; note?: string; off?: boolean }
/** Ngày lễ, kỷ niệm theo dương lịch. `off`: ngày nghỉ theo Bộ luật Lao động 2019 (Điều 112). */
export const SOLAR_HOLIDAYS: Holiday[] = [
  { day: 1, month: 1, name: "Tết Dương lịch", off: true },
  { day: 3, month: 2, name: "Ngày thành lập Đảng Cộng sản Việt Nam" },
  { day: 14, month: 2, name: "Lễ Tình nhân" },
  { day: 27, month: 2, name: "Ngày Thầy thuốc Việt Nam" },
  { day: 8, month: 3, name: "Ngày Quốc tế Phụ nữ" },
  { day: 26, month: 3, name: "Ngày thành lập Đoàn TNCS Hồ Chí Minh" },
  { day: 21, month: 4, name: "Ngày Sách và Văn hóa đọc Việt Nam" },
  { day: 30, month: 4, name: "Ngày Giải phóng miền Nam, thống nhất đất nước", off: true },
  { day: 1, month: 5, name: "Ngày Quốc tế Lao động", off: true },
  { day: 7, month: 5, name: "Chiến thắng Điện Biên Phủ" },
  { day: 19, month: 5, name: "Ngày sinh Chủ tịch Hồ Chí Minh" },
  { day: 1, month: 6, name: "Ngày Quốc tế Thiếu nhi" },
  { day: 28, month: 6, name: "Ngày Gia đình Việt Nam" },
  { day: 27, month: 7, name: "Ngày Thương binh – Liệt sĩ" },
  { day: 19, month: 8, name: "Cách mạng tháng Tám" },
  { day: 2, month: 9, name: "Quốc khánh", note: "Nghỉ thêm một ngày liền kề theo công bố hằng năm.", off: true },
  { day: 10, month: 10, name: "Ngày Giải phóng Thủ đô" },
  { day: 13, month: 10, name: "Ngày Doanh nhân Việt Nam" },
  { day: 20, month: 10, name: "Ngày Phụ nữ Việt Nam" },
  { day: 20, month: 11, name: "Ngày Nhà giáo Việt Nam" },
  { day: 22, month: 12, name: "Ngày thành lập Quân đội nhân dân Việt Nam" },
  { day: 24, month: 12, name: "Lễ Giáng sinh" },
];
/** Ngày lễ, tết theo âm lịch. Ngày 30 tháng Chạp được xử lý riêng (tháng thiếu thì là 29). */
export const LUNAR_HOLIDAYS: Holiday[] = [
  { day: 1, month: 1, name: "Tết Nguyên Đán", note: "Nghỉ Tết theo lịch Chính phủ công bố mỗi năm.", off: true },
  { day: 2, month: 1, name: "Mồng hai Tết", off: true },
  { day: 3, month: 1, name: "Mồng ba Tết", off: true },
  { day: 15, month: 1, name: "Tết Nguyên Tiêu (Rằm tháng Giêng)" },
  { day: 3, month: 3, name: "Tết Hàn thực", note: "Ngày làm bánh trôi, bánh chay." },
  { day: 10, month: 3, name: "Giỗ Tổ Hùng Vương", off: true },
  { day: 15, month: 4, name: "Lễ Phật đản" },
  { day: 5, month: 5, name: "Tết Đoan ngọ", note: "Tục ăn rượu nếp, hoa quả đầu mùa." },
  { day: 15, month: 7, name: "Lễ Vu Lan, Rằm tháng Bảy" },
  { day: 15, month: 8, name: "Tết Trung thu" },
  { day: 9, month: 9, name: "Tết Trùng cửu" },
  { day: 10, month: 10, name: "Tết Thường tân (cơm mới)" },
  { day: 15, month: 10, name: "Tết Hạ nguyên" },
  { day: 23, month: 12, name: "Ông Công Ông Táo về trời" },
];
