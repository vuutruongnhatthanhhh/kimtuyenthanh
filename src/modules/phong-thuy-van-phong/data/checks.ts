/**
 * Phiếu tự kiểm tra chỗ ngồi. Mỗi câu có một hoặc vài câu trả lời được coi là ổn;
 * câu trả lời khác dẫn tới gợi ý điều chỉnh, kèm quan niệm và lý do thực tế. Không chấm điểm.
 */
export interface CheckOption { value: string; label: string; ok: boolean }
export interface Check {
  id: string;
  question: string;
  options: CheckOption[];
  good: string;
  belief: string;
  fix: string;
}

const yesGood = (): CheckOption[] => [{ value: "co", label: "Có", ok: true }, { value: "khong", label: "Không", ok: false }];
const noGood = (): CheckOption[] => [{ value: "co", label: "Có", ok: false }, { value: "khong", label: "Không", ok: true }];

export const CHECKS: Check[] = [
  { id: "lung-tua", question: "Sau lưng bạn là tường hoặc vách chắc?", options: yesGood(), good: "Có chỗ dựa sau lưng.", belief: "Phía sau là Huyền Vũ, cần vững như núi tựa.", fix: "Nếu sau lưng là lối đi hay cửa sổ, đặt tủ thấp, kệ sách hoặc dùng ghế tựa lưng cao." },
  { id: "thay-cua", question: "Ngồi ở bàn, bạn nhìn thấy cửa ra vào mà không cần quay đầu?", options: yesGood(), good: "Thấy được cửa ra vào.", belief: "Vị trí thấy cửa mà không đối thẳng cửa gọi là vị trí chủ động.", fix: "Xoay bàn chéo góc để thấy cửa, hoặc đặt một chiếc gương nhỏ trên bàn để nhìn thấy phía sau." },
  { id: "quay-lung-cua", question: "Bạn ngồi quay lưng ra cửa ra vào?", options: noGood(), good: "Không quay lưng ra cửa.", belief: "Quay lưng ra cửa là thiếu chỗ dựa, dễ bị “đâm sau lưng”.", fix: "Người đi vào từ phía sau làm ta giật mình và mất tập trung. Đổi hướng bàn nếu được; nếu không, đặt vách ngăn thấp phía sau." },
  { id: "doi-cua", question: "Bàn của bạn nằm thẳng trục cửa ra vào (mở cửa là thấy ngay)?", options: noGood(), good: "Bàn lệch khỏi trục cửa.", belief: "Ngồi thẳng cửa thì luồng khí xộc thẳng vào người.", fix: "Lối đi, tiếng ồn và gió lùa dồn vào chỗ ngồi. Dịch bàn sang một bên hoặc đặt cây, kệ làm bình phong." },
  { id: "tren-dau", question: "Trên đầu có xà ngang, đèn treo nặng hay máy lạnh thổi thẳng xuống?", options: noGood(), good: "Phía trên thoáng.", belief: "Xà ngang đè đầu gây cảm giác áp lực.", fix: "Máy lạnh thổi thẳng dễ khô mắt, mỏi người. Dịch chỗ ngồi hoặc lắp tấm chắn gió." },
  { id: "goc-nhon", question: "Có góc cột, góc tủ chĩa thẳng vào chỗ ngồi?", options: noGood(), good: "Không có góc nhọn chĩa vào.", belief: "Góc nhọn chĩa vào gọi là sát khí.", fix: "Góc nhọn sát người dễ va chạm. Đặt một chậu cây che góc hoặc dịch bàn." },
  { id: "ve-sinh", question: "Bàn đặt sát hoặc đối diện cửa nhà vệ sinh?", options: noGood(), good: "Xa nhà vệ sinh.", belief: "Khu vệ sinh là nơi ô uế, không nên ở cạnh chỗ làm việc.", fix: "Mùi và tiếng người qua lại làm khó tập trung. Xin đổi chỗ, hoặc giữ cửa luôn đóng và có quạt hút." },
  { id: "anh-sang", question: "Ánh sáng tự nhiên chiếu tới chỗ bạn từ phía nào?", options: [
    { value: "trai", label: "Bên trái", ok: true },
    { value: "phai", label: "Bên phải", ok: true },
    { value: "truoc", label: "Trước mặt", ok: false },
    { value: "sau", label: "Sau lưng", ok: false },
    { value: "khong", label: "Không có", ok: false },
  ], good: "Ánh sáng chiếu từ bên cạnh.", belief: "Chỗ ngồi sáng sủa là nơi dương khí đầy đủ.", fix: "Nắng trước mặt gây chói mắt, sau lưng thì phản chiếu lên màn hình. Xoay bàn để cửa sổ ở bên cạnh, dùng rèm mỏng; nếu không có ánh sáng tự nhiên, dùng đèn bàn ánh sáng trung tính." },
  { id: "trai-phai", question: "Đồ cao (tủ hồ sơ, đèn, cây) ở bên trái, còn bên phải thấp và gọn?", options: yesGood(), good: "Bên trái cao, bên phải thấp.", belief: "Bên trái là Thanh Long, nên cao và vững; bên phải là Bạch Hổ, nên thấp và yên.", fix: "Dời tủ, kệ, đèn sang trái; bên phải chỉ để những thứ hay dùng như điện thoại, cốc nước." },
  { id: "phia-truoc", question: "Phía trước mặt bàn có khoảng trống thoáng?", options: yesGood(), good: "Phía trước thoáng.", belief: "Phía trước là Chu Tước (minh đường), nên rộng và sáng để tầm nhìn xa.", fix: "Ngồi sát mặt tường dễ bí bách. Nếu không đổi được, treo một bức tranh phong cảnh có chiều sâu trước mặt." },
  { id: "gon-gang", question: "Mặt bàn thường gọn, ít giấy tờ tồn đọng?", options: yesGood(), good: "Bàn gọn gàng.", belief: "Đồ tồn đọng làm khí trì trệ.", fix: "Bàn bừa bộn làm khó tìm đồ và khó tập trung. Mỗi chiều dọn 5 phút; dùng khay, hộp để phân loại." },
  { id: "cay-xanh", question: "Có cây xanh sống trong tầm mắt?", options: yesGood(), good: "Có cây xanh.", belief: "Cây sống mang sinh khí; cây héo nên thay.", fix: "Một chậu cây nhỏ làm dịu mắt và tạo cảm giác dễ chịu. Xem gợi ý cây hợp mệnh bên dưới." },
];
