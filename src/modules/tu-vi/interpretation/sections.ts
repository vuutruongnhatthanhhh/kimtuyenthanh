import type { PalaceId } from "../domain/palaces";

export interface SectionDef {
  id: string;
  title: string;
  lead: string;
  palaces: PalaceId[];
  related?: PalaceId[];
  reflections: string[];
  advice?: string;
  note?: string;
}

export const SECTION_DEFS: SectionDef[] = [
  { id: "tong-quan", title: "Tổng quan lá số", lead: "Những nét khái quát trước khi đi vào từng cung.", palaces: [], reflections: [] },
  {
    id: "tinh-cach", title: "Tính cách và bản thân", lead: "Đọc từ cung Mệnh, cung Thân và các cung chiếu về.", palaces: ["menh"],
    reflections: ["Ba người hiểu bạn nhất có đồng ý với mô tả này không?", "Lúc mệt mỏi, nét nào ở trên hiện ra rõ nhất?"],
    advice: "Chọn một nét bạn thấy đúng và quan sát nó trong một tuần, ghi lại lúc nó giúp bạn và lúc nó cản bạn.",
  },
  {
    id: "su-nghiep", title: "Công việc và sự nghiệp", lead: "Đọc từ cung Quan Lộc, đặt cạnh Mệnh, Tài Bạch và Thiên Di.", palaces: ["quan-loc"], related: ["menh", "tai-bach", "thien-di"],
    reflections: ["Việc nào khiến bạn quên thời gian?", "Bạn làm tốt hơn khi được giao quyền hay khi có quy trình rõ?"],
    advice: "Quyết định nghề nghiệp nên dựa trên năng lực, thị trường và trải nghiệm thật; phần này chỉ gợi câu hỏi.",
  },
  {
    id: "tai-chinh", title: "Tài chính", lead: "Đọc từ cung Tài Bạch, đặt cạnh Quan Lộc và Mệnh.", palaces: ["tai-bach"], related: ["quan-loc", "menh"],
    reflections: ["Khoản chi nào gần đây khiến bạn vui lâu nhất?", "Bạn giữ tiền để thấy an toàn, tự do hay được công nhận?"],
    note: "Kim Tuyền Thanh không dự đoán thu nhập và không khuyến nghị đầu tư.",
  },
  {
    id: "tinh-cam", title: "Tình yêu và hôn nhân", lead: "Đọc từ cung Phu Thê, đặt cạnh Mệnh và Phúc Đức.", palaces: ["phu-the"], related: ["menh", "phuc-duc"],
    reflections: ["Bạn thường bày tỏ sự quan tâm bằng cách nào, và đối phương có nhận ra không?", "Khi bất đồng, bạn cần thời gian hay cần nói ngay?"],
    advice: "Một mối quan hệ lành mạnh được xây bằng lắng nghe, tôn trọng ranh giới và giữ lời hứa nhỏ.",
    note: "Phần này không dự đoán thời điểm kết hôn, ly hôn hay sự chung thủy.",
  },
  {
    id: "gia-dinh", title: "Gia đình", lead: "Đọc từ Phụ Mẫu, Phúc Đức, Huynh Đệ và Tử Tức.", palaces: ["phu-mau", "phuc-duc", "huynh-de", "tu-tuc"],
    reflections: ["Điều gì bạn muốn giữ lại từ nếp nhà mình, điều gì muốn đổi khác?"],
    note: "Phần này không dự đoán việc sinh con, số con hay tai họa của người thân.",
  },
  {
    id: "xa-hoi", title: "Quan hệ xã hội", lead: "Đọc từ cung Nô Bộc và Thiên Di.", palaces: ["no-boc", "thien-di"],
    reflections: ["Sau khi gặp ai bạn thấy nhẹ nhõm hơn?", "Người mới gặp hay hiểu sai bạn ở điểm nào?"],
  },
  {
    id: "khong-gian", title: "Không gian sống", lead: "Đọc từ cung Điền Trạch.", palaces: ["dien-trach"],
    reflections: ["Góc nào trong nhà khiến bạn thấy yên nhất?"],
    note: "Phần này không dự đoán số lượng nhà đất hay giá trị tài sản.",
  },
  {
    id: "tat-ach", title: "Cung Tật Ách", lead: "Chỉ giải thích ở mức biểu tượng văn hóa.", palaces: ["tat-ach"],
    reflections: ["Nhịp sinh hoạt hiện tại có cho bạn đủ thời gian nghỉ không?"],
    note: "Đây không phải thông tin y tế. Kim Tuyền Thanh không chẩn đoán, không dự đoán bệnh tật hay tuổi thọ. Nếu lo lắng về sức khỏe, hãy gặp bác sĩ.",
  },
  {
    id: "tong-ket", title: "Tổng kết", lead: "Gom lại những điều đáng suy ngẫm.", palaces: [],
    reflections: ["Nếu chỉ giữ lại một điều từ bản đọc này, bạn giữ điều gì?"],
    note: "Tử Vi Đẩu Số là hệ thống quan niệm truyền thống, chưa được khoa học chứng minh có khả năng dự đoán tương lai. Nội dung để tham khảo, tìm hiểu văn hóa và suy ngẫm; đừng dùng làm căn cứ cho quyết định y tế, pháp lý hay tài chính.",
  },
];
