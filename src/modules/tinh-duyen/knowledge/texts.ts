/**
 * Nội dung diễn giải cho phần so tình duyên. Ban biên soạn Kim Tuyền Thanh diễn đạt lại quan niệm phổ biến,
 * mang tính gợi ý để hai người trò chuyện với nhau, không phải lời phán hợp hay không hợp.
 */
import type { ElementRelation } from "@/modules/lich/can-chi";
import type { BranchRelation, KuaStar } from "../engine/compute";

export type Tone = "thuan" | "luu-y" | "trung-tinh";

export const BRANCH_REL_TEXT: Record<BranchRelation, { name: string; tone: Tone; year: string; day: string }> = {
  "dong-chi": {
    name: "Cùng con giáp", tone: "trung-tinh",
    year: "Hai người cùng tuổi con giáp nên dễ hiểu nhịp sống và cách nghĩ của nhau. Mặt kia của sự giống nhau là hai người có thể cùng mạnh và cùng hụt ở những điểm như nhau, nên cần ai đó chủ động bù chỗ trống.",
    day: "Cung phối ngẫu (địa chi ngày) giống nhau: hai người mong đợi ở đời sống chung những điều khá tương đồng.",
  },
  "tam-hop": {
    name: "Tam hợp", tone: "thuan",
    year: "Hai tuổi nằm trong cùng một nhóm tam hợp, được dân gian xem là cặp tuổi dễ đồng lòng: cùng hướng, cùng nhịp, dễ cùng nhau làm việc lớn.",
    day: "Địa chi ngày nằm trong cùng nhóm tam hợp: trong sách Tử Bình, đây là dấu hiệu hai người dễ đồng điệu trong đời sống thường ngày.",
  },
  "luc-hop": {
    name: "Lục hợp (nhị hợp)", tone: "thuan",
    year: "Hai tuổi là một cặp lục hợp, kiểu “bù trừ cho nhau” như hai mảnh ghép: mỗi người có thứ người kia thiếu.",
    day: "Địa chi ngày lục hợp: được xem là dấu hiệu gắn bó, dễ thân mật và dễ nhường nhịn nhau.",
  },
  "luc-xung": {
    name: "Lục xung", tone: "luu-y",
    year: "Hai tuổi đối xung (nằm đối diện trên vòng mười hai con giáp). Dân gian hay e ngại cặp này, nhưng ý nghĩa gốc của xung là chuyển động: hai cá tính mạnh, hai nhịp sống khác nhau. Nhiều cặp xung tuổi vẫn sống tốt khi biết chia vai rõ ràng và tôn trọng khác biệt.",
    day: "Địa chi ngày xung nhau: hai người có thể có kỳ vọng khác nhau về nếp sống chung (giờ giấc, không gian riêng, cách nghỉ ngơi). Nói ra sớm và thỏa thuận cụ thể giúp tránh va chạm lặp đi lặp lại.",
  },
  "luc-hai": {
    name: "Lục hại", tone: "luu-y",
    year: "Hai tuổi thuộc một cặp lục hại: theo quan niệm, đây là kiểu khó chịu ngấm ngầm hơn là va chạm thẳng. Lời nhắc ở đây là đừng để hiểu lầm tích lại, có gì nói rõ.",
    day: "Địa chi ngày tương hại: dễ có những bực bội nhỏ không nói ra. Thói quen hỏi lại “ý em/anh là gì?” rất có ích.",
  },
  "tuong-pha": {
    name: "Tương phá", tone: "luu-y",
    year: "Hai tuổi tương phá, mức nhẹ: kế hoạch chung đôi khi bị gián đoạn vì ưu tiên khác nhau. Có phương án dự phòng là đủ.",
    day: "Địa chi ngày tương phá: thói quen sinh hoạt có lúc lệch nhau, cần linh hoạt.",
  },
  "tam-hinh": {
    name: "Tương hình", tone: "luu-y",
    year: "Hai tuổi nằm trong một nhóm tam hình (Dần Tỵ Thân hoặc Sửu Tuất Mùi). Truyền thống xem đây là lời nhắc về sự cứng nhắc và tranh hơn thua; chừng mực và nhường nhau một bước là chìa khóa.",
    day: "Địa chi ngày tương hình: dễ căng khi cả hai đều muốn giữ quan điểm. Đặt luật chơi chung (ví dụ không tranh luận lúc mệt) giúp nhiều.",
  },
  "vo-le-hinh": {
    name: "Tý Mão tương hình", tone: "luu-y",
    year: "Tý và Mão tương hình (vô lễ chi hình): lời nhắc về sự tôn trọng trong lời ăn tiếng nói, nhất là khi đã quá thân.",
    day: "Địa chi ngày Tý Mão: càng thân càng cần giữ phép lịch sự với nhau.",
  },
  "tu-hinh": {
    name: "Tự hình", tone: "trung-tinh",
    year: "Cùng một chi thuộc nhóm tự hình (Thìn, Ngọ, Dậu, Hợi): hai người có thể cùng khắt khe với chính mình. Nhắc nhau nghỉ ngơi và bớt tự trách.",
    day: "Cùng địa chi ngày thuộc nhóm tự hình: cả hai dễ cùng ôm việc và tự tạo áp lực.",
  },
};

export const NONE_BRANCH_TEXT = {
  year: "Hai tuổi không nằm trong các nhóm hợp, xung, hình, hại. Dân gian gọi là “bình hòa”: không có lực hút đặc biệt cũng không có lực đẩy, mọi thứ do hai người tự vun đắp.",
  day: "Địa chi ngày không hợp không xung: cung phối ngẫu trung tính.",
};

/** Quan hệ ngũ hành, viết theo chiều từ người thứ nhất sang người thứ hai. */
export function elementRelText(rel: ElementRelation, a: string, b: string, ea: string, eb: string): { name: string; tone: Tone; text: string } {
  switch (rel) {
    case "same": return { name: "Bình hòa (cùng hành)", tone: "thuan", text: `Hai người cùng hành ${ea}. Dễ đồng cảm vì cùng “chất liệu”; nhưng cũng dễ cùng thừa, cùng thiếu một thứ, nên cần cùng nhau mở rộng.` };
    case "generates": return { name: "Tương sinh", tone: "thuan", text: `${ea} của ${a} sinh ${eb} của ${b}: ${a} thường là người nuôi dưỡng, nâng đỡ; ${b} được tiếp sức. Quan hệ thuận chiều, chỉ cần để ý đừng để một người cho mãi mà quên nhận.` };
    case "generated-by": return { name: "Tương sinh", tone: "thuan", text: `${eb} của ${b} sinh ${ea} của ${a}: ${b} thường là người nuôi dưỡng, nâng đỡ; ${a} được tiếp sức. Quan hệ thuận chiều, chỉ cần để ý đừng để một người cho mãi mà quên nhận.` };
    case "controls": return { name: "Tương khắc", tone: "luu-y", text: `${ea} của ${a} khắc ${eb} của ${b}. Khắc trong ngũ hành là chế ngự, không phải hủy diệt: ${a} có xu hướng định hướng, đặt khuôn khổ; ${b} có thể thấy bị gò bó. Khi ${a} biết mềm và ${b} được tôn trọng, khắc lại thành sự bổ sung kỷ luật.` };
    case "controlled-by": return { name: "Tương khắc", tone: "luu-y", text: `${eb} của ${b} khắc ${ea} của ${a}. Khắc trong ngũ hành là chế ngự, không phải hủy diệt: ${b} có xu hướng định hướng, đặt khuôn khổ; ${a} có thể thấy bị gò bó. Khi ${b} biết mềm và ${a} được tôn trọng, khắc lại thành sự bổ sung kỷ luật.` };
  }
}

export const STEM_REL_TEXT = {
  hop: { name: "Thiên can ngũ hợp", tone: "thuan" as Tone, year: "Can năm hai người là một cặp ngũ hợp: theo quan niệm, đây là lực hút tự nhiên, dễ cảm mến nhau.", day: "Nhật can hai người ngũ hợp: trong sách Tử Bình, đây là một trong những dấu hiệu gắn bó được nhắc tới nhiều nhất khi so hai lá số. Hai người dễ thấy “có duyên” với nhau." },
  xung: { name: "Thiên can tương xung", tone: "luu-y" as Tone, year: "Can năm hai người xung nhau: hai cách nhìn khác chiều. Thường biểu hiện ở việc lớn như tiền bạc, nơi ở, cách nuôi dạy; nên bàn kỹ trước khi quyết.", day: "Nhật can hai người xung nhau: tính cách cốt lõi ngược chiều. Đây cũng là cơ hội học hỏi nhiều nhất từ nhau nếu chịu lắng nghe." },
  "dong-can": { name: "Cùng thiên can", tone: "trung-tinh" as Tone, year: "Hai người cùng can năm: cùng khí chất của năm sinh.", day: "Hai người cùng Nhật chủ: rất hiểu nhau, nhưng cũng dễ “đụng hàng” khi cả hai cùng muốn một vai." },
};

export const KUA_STAR_TEXT: Record<KuaStar, { name: string; tone: Tone; text: string }> = {
  "sinh-khi": { name: "Sinh Khí", tone: "thuan", text: "Cặp cung được xếp vào nhóm tốt nhất theo Bát trạch: năng lượng hướng lên, cùng nhau phát triển." },
  "thien-y": { name: "Thiên Y", tone: "thuan", text: "Nhóm tốt: được hiểu là hai người chăm lo, chữa lành cho nhau." },
  "dien-nien": { name: "Diên Niên", tone: "thuan", text: "Nhóm tốt, thường được gọi là cặp “phúc đức”: bền lâu, hòa thuận, hợp với hôn nhân." },
  "phuc-vi": { name: "Phục Vị", tone: "thuan", text: "Hai người cùng cung: bình ổn, giống nhau nhiều điểm." },
  "hoa-hai": { name: "Họa Hại", tone: "luu-y", text: "Nhóm cần lưu ý theo Bát trạch: những phiền toái nhỏ, bất đồng vặt. Đây là tên gọi truyền thống, không phải lời tiên đoán." },
  "luc-sat": { name: "Lục Sát", tone: "luu-y", text: "Nhóm cần lưu ý theo Bát trạch: dễ khác nhau về cách giao tiếp, cần nói chuyện rõ ràng. Đây là tên gọi truyền thống, không phải lời tiên đoán." },
  "ngu-quy": { name: "Ngũ Quỷ", tone: "luu-y", text: "Nhóm cần lưu ý theo Bát trạch: dễ nóng nảy, tranh luận. Tên gọi nghe nặng nhưng chỉ là cách đặt tên của sách xưa; lời nhắc thực tế là giữ bình tĩnh khi bất đồng." },
  "tuyet-menh": { name: "Tuyệt Mệnh", tone: "luu-y", text: "Nhóm được sách Bát trạch xếp cuối. Tên gọi nghe đáng sợ nhưng không mang nghĩa đen; trong thực tế Bát trạch chủ yếu dùng để chọn hướng nhà, và hai người khác nhóm Đông, Tây tứ mệnh vẫn có thể chọn hướng phù hợp cho cả hai." },
};

export const KUA_GROUP_TEXT = {
  same: "Hai người cùng nhóm, nên dễ chọn được hướng nhà, hướng giường, hướng bàn làm việc hợp cho cả hai.",
  diff: "Hai người khác nhóm Đông và Tây tứ mệnh. Khi chọn hướng nhà, người ta thường ưu tiên người trụ cột hoặc chọn hướng trung hòa; đây là chuyện bố trí không gian, không phải chuyện hợp hay không hợp.",
};

export const LP_GROUP_NAMES = ["nhóm 1-5-7 (độc lập, tự do, tìm hiểu)", "nhóm 2-4-8 (thực tế, xây dựng, ổn định)", "nhóm 3-6-9 (cảm xúc, sáng tạo, quan tâm)"];
export const LP_GROUP_TEXT = {
  same: "Hai con số chủ đạo thuộc cùng một nhóm, theo nhiều sách Thần số học là cùng nhịp: dễ hiểu động lực của nhau mà không cần giải thích nhiều.",
  diff: "Hai con số chủ đạo thuộc hai nhóm khác nhau. Không có nghĩa là không hợp: hai người nhìn đời từ hai góc khác, nên biết hỏi “điều gì quan trọng với em/anh?” sẽ mở ra rất nhiều.",
};

/** Gợi ý về năm cá nhân của hai người. */
export function personalYearPairText(a: number, b: number): string {
  if (a === b) return "Hai người cùng một năm cá nhân: cùng chủ đề, dễ đồng hành trong các kế hoạch năm nay.";
  const d = Math.abs(a - b);
  if (d === 1 || d === 8) return "Năm cá nhân của hai người liền kề nhau: một người đi trước một nhịp. Người đi trước có thể chia sẻ kinh nghiệm cho người sau.";
  return "Năm cá nhân của hai người khác chủ đề. Biết người kia đang ở năm nào giúp hiểu vì sao nhu cầu của mỗi người lúc này khác nhau.";
}

export const WEDDING_TEXT = {
  "kim-lau": { name: "Kim Lâu", text: "Theo tục lệ, tuổi mụ chia 9 dư 1, 3, 6 hoặc 8 là phạm Kim Lâu. Tục này xét tuổi cô dâu nên Kim Tuyền Thanh chỉ tính cho người nữ." },
  "tam-tai": { name: "Tam tai", text: "Ba năm liên tiếp mỗi tuổi được cho là nên thận trọng với việc lớn." },
  "xung-tuoi": { name: "Năm xung tuổi", text: "Năm có địa chi đối xung với tuổi." },
};

export const WEDDING_NOTE = "Đây là các kiêng kỵ dân gian, mỗi vùng mỗi nhà áp dụng khác nhau. Nhiều gia đình vẫn tổ chức cưới bình thường, hoặc chọn ngày tháng phù hợp trong năm. Kim Tuyền Thanh liệt kê để bạn biết khi trao đổi với gia đình, không khuyên tránh hay không tránh.";

/** Câu hỏi gợi ý để hai người trò chuyện, chọn theo những điểm khác biệt tìm được. */
export const TALK_PROMPTS = {
  base: [
    "Một ngày cuối tuần lý tưởng của mỗi người trông như thế nào?",
    "Khi buồn hoặc mệt, mỗi người muốn được ở một mình hay được ở bên?",
    "Tiền chung, tiền riêng: mỗi người thấy thoải mái với cách nào?",
  ],
  clash: "Hai người có những điểm “xung”: điều gì ở người kia làm mình thấy khó chịu nhất, và mình có thể làm gì khác đi?",
  control: "Ai thường là người quyết định trong hai người? Người kia có thấy thoải mái với điều đó không?",
  diffGroup: "Điều gì trong cuộc sống quan trọng nhất với mỗi người lúc này?",
  diffYear: "Năm nay mỗi người đang ưu tiên điều gì? Có điều gì người kia có thể hỗ trợ?",
};
