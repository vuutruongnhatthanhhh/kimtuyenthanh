import type { ReviewStatus } from "../knowledge/types";

export interface Rule { id: string; title: string; statement: string; sources: string[]; status: ReviewStatus }

const r = (id: string, title: string, statement: string, sources: string[], status: ReviewStatus = "verified"): Rule => ({ id, title, statement, sources, status });

/** Cơ sở của từng bước tính. `verified` nghĩa là đã kiểm thử tự động hoặc đối chiếu với ít nhất một nguồn độc lập dẫn ra được; các quy ước chỉ có nguồn phổ thông để `pending_review`. */
export const RULES: Rule[] = [
  r("cal.lunar", "Đổi ngày âm lịch", "Mồng một là ngày chứa thời điểm trăng mới theo UTC+7; tháng 11 chứa Đông chí; tháng đầu tiên không có trung khí trong kỳ 13 tháng là tháng nhuận.", ["meeus", "lunar-ts"]),
  r("cal.zi", "Xác định giờ địa chi", "Mỗi giờ địa chi dài hai giờ đồng hồ, giờ Tý bắt đầu lúc 23:00. Mặc định từ 23:00 tính sang ngày mới.", ["tu-vi-web"], "pending_review"),
  r("cal.leap", "Xử lý tháng nhuận", "Mặc định tháng nhuận an sao theo chính số tháng đó. Có thể chọn cách từ ngày 16 tính sang tháng kế tiếp.", ["tu-vi-web"], "pending_review"),
  r("cal.pillars", "Can chi năm, tháng, ngày, giờ", "Năm đổi tại mồng một tháng Giêng âm lịch, tháng theo ngũ hổ độn, ngày theo số ngày Julius, giờ theo ngũ thử độn. Đây là quy ước Tử Vi; Bát Tự đổi năm và tháng theo tiết khí.", ["lunar-ts"]),
  r("cal.napam", "Ngũ hành nạp âm", "Tra can chi năm sinh trong 30 nạp âm của lục thập hoa giáp.", ["lunar-ts"]),
  r("palace.menh", "An cung Mệnh", "Từ cung Dần kể là tháng Giêng, đếm thuận đến tháng sinh; từ đó kể là giờ Tý, đếm nghịch đến giờ sinh.", ["iztro", "dotholangvan"]),
  r("palace.than", "An cung Thân", "Từ cung Dần đếm thuận đến tháng sinh; từ đó kể là giờ Tý, đếm thuận đến giờ sinh.", ["iztro"]),
  r("palace.stem", "Can của mười hai cung", "Ngũ hổ độn theo can năm: cung Dần mang can của tháng Giêng, lần lượt đếm thuận.", ["iztro"]),
  r("palace.cuc", "Ngũ hành cục", "Lấy nạp âm của can chi cung Mệnh: Thủy 2, Mộc 3, Kim 4, Thổ 5, Hỏa 6.", ["iztro"]),
  r("star.tuvi", "An nhóm Tử Vi", "Lấy ngày sinh chia số cục để định cung Tử Vi, rồi đếm nghịch an Thiên Cơ, Thái Dương, Vũ Khúc, Thiên Đồng, Liêm Trinh.", ["iztro"]),
  r("star.thienphu", "An nhóm Thiên Phủ", "Thiên Phủ đối xứng Tử Vi qua trục Dần – Thân, rồi đếm thuận an Thái Âm, Tham Lang, Cự Môn, Thiên Tướng, Thiên Lương, Thất Sát, Phá Quân.", ["iztro"]),
  r("star.minor", "An phụ tinh", "An theo can năm, chi năm, tháng, ngày và giờ sinh tùy từng sao.", ["iztro", "dotholangvan"]),
  r("star.hoalinh", "An Hỏa Tinh, Linh Tinh", "Khởi theo nhóm tam hợp tuổi. Dương Nam, Âm Nữ: Hỏa thuận, Linh nghịch đến giờ sinh; Âm Nam, Dương Nữ ngược lại.", ["hoctuvi", "dotholangvan"]),
  r("star.tuhoa", "An Tứ Hóa", "Tra can năm sinh. Can Mậu, Canh, Nhâm có dị bản giữa các phái.", ["iztro", "dotholangvan", "tu-hoa-web"]),
  r("star.tuantriet", "An Tuần, Triệt", "Tuần theo tuần Giáp của can chi năm; Triệt theo can năm.", ["lasotuvi", "dotholangvan"]),
  r("star.rings", "Vòng Thái Tuế, Bác Sĩ, Tràng Sinh", "Thái Tuế khởi từ chi năm; Bác Sĩ khởi từ Lộc Tồn; Tràng Sinh khởi theo cục. Hai vòng sau đi thuận với Dương Nam, Âm Nữ.", ["lasotuvi", "dotholangvan"]),
  r("cycle.decade", "Khung tuổi đại vận", "Cung Mệnh khởi từ số cục, mỗi cung mười năm, Dương Nam và Âm Nữ đi thuận. Chỉ hiển thị khung tuổi, chưa luận giải.", ["iztro"]),
  r("rel.tamphuong", "Tam phương tứ chính", "Một cung luôn được xét cùng hai cung tam hợp và cung xung chiếu.", ["tu-vi-web"], "pending_review"),
  r("rel.vochinhdieu", "Cung vô chính diệu", "Cung không có chính tinh được xét theo chính tinh của cung xung chiếu, với mức ảnh hưởng nhẹ hơn.", ["tu-vi-web"], "pending_review"),
];
export const ruleById = (id: string) => RULES.find((x) => x.id === id);

export const SOURCES: Record<string, { title: string; note: string; url?: string }> = {
  meeus: { title: "Jean Meeus, Astronomical Algorithms, 2nd ed.", note: "Công thức trăng mới và kinh độ Mặt Trời." },
  "lunar-ts": { title: "lunar-typescript (MIT)", note: "Thư viện lịch độc lập, chỉ dùng để đối chiếu trong kiểm thử.", url: "https://github.com/6tail/lunar-typescript" },
  iztro: { title: "iztro (MIT)", note: "Thư viện Tử Vi độc lập, chỉ dùng để đối chiếu các quy tắc chung giữa các phái trong kiểm thử.", url: "https://github.com/SylarLong/iztro" },
  lasotuvi: { title: "doanguyen/lasotuvi (MIT)", note: "Mã nguồn lập lá số Việt Nam, đối chiếu bằng cách đọc mã.", url: "https://github.com/doanguyen/lasotuvi" },
  dotholangvan: { title: "Hướng dẫn cách an sao Tử Vi", note: "Bài hướng dẫn phổ thông bằng tiếng Việt.", url: "https://dotholangvan.com/cach-an-sao-tu-vi/" },
  hoctuvi: { title: "Học Tử Vi: Cách an sao Hỏa Tinh và Linh Tinh", note: "Tổng hợp các cách an khác nhau.", url: "http://hoctuvi.blogspot.com/2014/02/cach-sao-hoa-tinh-va-linh-tinh.html" },
  "tu-hoa-web": { title: "Bảng Tứ Hóa theo thiên can", note: "Dùng để nhận diện dị bản ở can Canh và Nhâm.", url: "https://amlichvietnam.vn/kien-thuc/tu-vi/bang-tu-hoa-thien-can" },
  "tu-vi-web": { title: "Quy ước phổ biến trong Tử Vi Việt Nam", note: "Kiến thức phổ thông, chưa trích dẫn ấn bản cụ thể." },
  "bien-soan": { title: "Ban biên soạn Kim Tuyền Thanh", note: "Diễn đạt lại ý nghĩa truyền thống phổ biến. Đang chờ chuyên gia đối chiếu với sách gốc." },
};

export const UNIMPLEMENTED = [
  "Trạng thái miếu, vượng, đắc, bình, hãm: các nguồn tham khảo mâu thuẫn nhau nên chưa hiển thị.",
  "Luận giải đại vận, tiểu hạn, lưu niên, lưu nguyệt, lưu tinh: đang phát triển. Lá số chỉ ghi khung tuổi đại vận.",
  "Các sao Ân Quang, Thiên Quý, Thiên Quan, Thiên Phúc, Lưu Hà, Thiên Trù, Đẩu Quân, Thiên Giải, Địa Giải, Thiên Y, Phá Toái, Kiếp Sát: chưa đưa vào vì cách an chưa thống nhất hoặc chưa đối chiếu đủ.",
];
