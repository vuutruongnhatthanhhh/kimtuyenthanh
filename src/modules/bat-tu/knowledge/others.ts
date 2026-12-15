import type { Element } from "@/modules/lich/can-chi";
import type { LifeStage, PillarKey, RelationKind, SeasonState, ShenShaId, StrengthVerdict } from "../domain/types";

/** Ban biên soạn Kim Tuyền Thanh diễn đạt lại quan niệm Tử Bình phổ biến; không phải lời tiên đoán. */

export const ELEMENT_TEXT: Record<Element, { nature: string; many: string; few: string; nourish: string }> = {
  moc: {
    nature: "Mộc là sự sinh trưởng: vươn lên, mở rộng, nhân hậu, có kế hoạch.",
    many: "Mộc nhiều: giàu ý tưởng và lòng nhân, nhưng dễ ôm đồm, cố chấp với hướng mình đã chọn.",
    few: "Mộc ít: có thể thiếu động lực khởi đầu hoặc ngại vạch kế hoạch dài hạn.",
    nourish: "Học điều mới, trồng cây, đi bộ trong thiên nhiên, lập kế hoạch cho từng mùa.",
  },
  hoa: {
    nature: "Hỏa là sự lan tỏa: nhiệt tình, rõ ràng, lễ độ, thích kết nối.",
    many: "Hỏa nhiều: nhiệt huyết và nổi bật, nhưng dễ nóng vội, khó giữ nhịp đều.",
    few: "Hỏa ít: có thể kín đáo, ngại thể hiện, cần thêm hứng khởi.",
    nourish: "Gặp gỡ bạn bè, vận động ngoài nắng, chia sẻ điều mình biết, tìm việc khiến mình hào hứng.",
  },
  tho: {
    nature: "Thổ là sự nâng đỡ: ổn định, giữ chữ tín, bao dung, thực tế.",
    many: "Thổ nhiều: đáng tin và kiên nhẫn, nhưng dễ trì trệ, ngại đổi mới.",
    few: "Thổ ít: có thể khó ổn định, hay thay đổi kế hoạch, thiếu chỗ dựa.",
    nourish: "Giữ nếp sinh hoạt đều đặn, nấu ăn ở nhà, làm vườn, cam kết nhỏ và giữ đến cùng.",
  },
  kim: {
    nature: "Kim là sự thu gọn: quyết đoán, công bằng, nguyên tắc, biết chọn lọc.",
    many: "Kim nhiều: dứt khoát và kỷ luật, nhưng dễ cứng nhắc, khắt khe.",
    few: "Kim ít: có thể khó từ chối, khó cắt bỏ cái không cần thiết.",
    nourish: "Dọn dẹp, sắp xếp, luyện một kỹ năng đến mức tinh thông, tập đặt ranh giới.",
  },
  thuy: {
    nature: "Thủy là sự lưu thông: thông minh, linh hoạt, sâu lắng, biết thích nghi.",
    many: "Thủy nhiều: nhanh trí và linh hoạt, nhưng dễ lo âu, phân tán.",
    few: "Thủy ít: có thể khó xoay chuyển, thiếu thời gian lắng lại.",
    nourish: "Đọc sách, viết nhật ký, nghỉ ngơi đủ, đi bơi hay ngồi yên bên mặt nước.",
  },
};

export const SEASON_TEXT: Record<SeasonState, string> = {
  vuong: "Nhật chủ sinh đúng mùa của hành mình (Vượng): khí chất bộc lộ rõ, năng lượng dồi dào. Điều cần là có nơi để năng lượng ấy tỏa ra.",
  tuong: "Nhật chủ sinh vào mùa được sinh trợ (Tướng): thuận lợi, được nuôi dưỡng, có đà để phát triển.",
  huu: "Nhật chủ sinh vào mùa mình phải sinh cho (Hưu): năng lượng hướng ra ngoài, giàu biểu đạt nhưng cần nạp lại sức.",
  tu: "Nhật chủ sinh vào mùa của hành mình khắc (Tù): phải bỏ công sức để nắm giữ, thường chín chắn qua trải nghiệm thực tế.",
  "tu-vong": "Nhật chủ sinh vào mùa của hành khắc mình (Tử): chịu sức ép của hoàn cảnh, cần chỗ dựa và sự rèn luyện để đứng vững.",
};

export const STRENGTH_TEXT: Record<StrengthVerdict, { title: string; text: string }> = {
  vuong: {
    title: "Nhật chủ nghiêng về mạnh",
    text: "Bản thân đủ sức, nên điều làm lá số cân bằng là có chỗ để sức ấy được dùng: thể hiện tài năng (Thực Thương), quản lý nguồn lực (Tài), nhận trách nhiệm (Quan Sát).",
  },
  nhuoc: {
    title: "Nhật chủ nghiêng về yếu",
    text: "Nhật chủ cần được nâng đỡ, nên điều làm lá số cân bằng là học hỏi, có chỗ dựa (Ấn) và đồng đội cùng chí hướng (Tỷ Kiếp).",
  },
  "can-bang": {
    title: "Nhật chủ khá cân bằng",
    text: "Các lực đỡ và lực tiêu hao gần ngang nhau. Cách đọc sơ bộ này chưa đủ để kết luận nên nghiêng về hướng nào; cần xét thêm cách cục và điều hậu.",
  },
};

export const STRENGTH_CAVEAT =
  "Đây là cách đọc sơ bộ theo ba tiêu chí đắc lệnh, đắc địa, đắc thế và phép phù ức. Chưa xét các trường hợp đặc biệt như tòng cách, hóa khí, điều hậu theo mùa, nên chưa phải kết luận về dụng thần.";

export const STAGE_TEXT: Record<LifeStage, string> = {
  "truong-sinh": "khởi đầu, được nuôi dưỡng, nhiều hứng khởi",
  "moc-duc": "non nớt, tò mò, thích thử nghiệm và được chú ý",
  "quan-doi": "trưởng thành dần, chuẩn bị bước ra đời",
  "lam-quan": "tự lập, có năng lực, bắt đầu gánh vác",
  "de-vuong": "sung mãn nhất, tự tin, cũng dễ quá đà",
  suy: "từng trải, chín chắn, bớt bốc đồng",
  benh: "chậm lại, nhạy cảm, hướng vào trong",
  tu: "lắng xuống, kết thúc một chu kỳ",
  mo: "cất giữ, tích lũy, kín đáo",
  tuyet: "đứt đoạn để làm mới, dễ thay đổi",
  thai: "hình thành ý tưởng mới, còn mơ hồ",
  duong: "ấp ủ, được che chở, chờ thời",
};

export const PILLAR_TEXT: Record<PillarKey, { realm: string; age: string }> = {
  year: { realm: "gốc gác, gia đình lớn, môi trường thuở nhỏ, cách xã hội nhìn bạn", age: "tuổi thơ" },
  month: { realm: "môi trường trưởng thành, cha mẹ anh chị em, nền tảng nghề nghiệp", age: "tuổi thanh niên" },
  day: { realm: "chính bạn và đời sống riêng, người bạn đời", age: "tuổi trung niên" },
  hour: { realm: "những dự định, thế hệ sau, thành quả về sau", age: "tuổi xế chiều" },
};

export const RELATION_TEXT: Record<RelationKind, { name: string; text: string }> = {
  "can-hop": { name: "Thiên can hợp", text: "Hai can hút nhau như một cặp. Thường chỉ sự gắn kết, hợp tác; cũng có thể làm hai bên bớt phát huy tính chất riêng. Hợp có hóa thành hành mới hay không còn tùy điều kiện cả lá số." },
  "can-xung": { name: "Thiên can xung", text: "Hai can đối đầu nhau. Gợi ý những ý định trái chiều, cần cân nhắc khi đưa ra lựa chọn." },
  "luc-hop": { name: "Lục hợp", text: "Hai chi kết đôi, tạo sự gắn bó, hài hòa giữa hai lĩnh vực mà hai trụ đại diện." },
  "tam-hop": { name: "Tam hợp cục", text: "Ba chi hội đủ thành một cục, sức mạnh của hành đó được tăng cường rõ rệt." },
  "ban-hop": { name: "Bán hợp", text: "Hai trong ba chi của một tam hợp, có chữ ở giữa. Xu hướng hợp có mặt nhưng chưa trọn." },
  "tam-hoi": { name: "Tam hội phương", text: "Ba chi cùng một phương tụ lại, khí của mùa ấy rất mạnh." },
  "luc-xung": { name: "Lục xung", text: "Hai chi đối diện nhau, tạo chuyển động, thay đổi. Xung không phải điềm xấu; nó thường là lực đẩy cho sự đổi mới, cần chủ động điều hướng." },
  "luc-hai": { name: "Lục hại", text: "Hai chi làm phiền nhau một cách ngấm ngầm. Gợi ý nên nói rõ, tránh hiểu lầm âm thầm." },
  "tuong-pha": { name: "Tương phá", text: "Hai chi phá vỡ thế của nhau ở mức nhẹ, gợi ý những kế hoạch dễ bị gián đoạn, cần dự phòng." },
  "tam-hinh": { name: "Tam hình", text: "Ba chi tạo thế giằng co. Theo truyền thống là lời nhắc về kỷ luật, tôn trọng quy tắc và cẩn trọng trong ứng xử." },
  "tu-hinh": { name: "Tự hình", text: "Cùng một chi lặp lại và tự gây áp lực, gợi ý thói quen tự trách hoặc tự đặt yêu cầu quá cao." },
  "vo-le-hinh": { name: "Tý Mão tương hình", text: "Gọi là vô lễ chi hình, nhắc về sự tôn trọng và chừng mực trong các mối quan hệ gần gũi." },
};

export const SHENSHA_TEXT: Record<ShenShaId, { name: string; text: string }> = {
  "thien-at": { name: "Thiên Ất Quý Nhân", text: "Sao quý nhân hàng đầu: dễ gặp người giúp đỡ đúng lúc, có duyên được nâng đỡ khi khó khăn." },
  "van-xuong": { name: "Văn Xương", text: "Sao học vấn: sáng dạ, thích đọc học, có duyên với chữ nghĩa và thi cử." },
  "loc-than": { name: "Lộc Thần", text: "Nơi Nhật chủ có gốc vững: tự lực, có nguồn sống ổn định nhờ khả năng của chính mình." },
  "duong-nhan": { name: "Dương Nhận", text: "Sức mạnh và ý chí rất lớn: quyết liệt, dám làm. Cần dùng sức mạnh ấy có kiểm soát." },
  "dich-ma": { name: "Dịch Mã", text: "Sao di chuyển: hay đi lại, đổi chỗ, thích nghi nhanh, hợp với công việc năng động." },
  "dao-hoa": { name: "Đào Hoa", text: "Sao duyên dáng: có sức hút, khéo giao tiếp, có khiếu thẩm mỹ và nghệ thuật." },
  "hoa-cai": { name: "Hoa Cái", text: "Sao nghệ thuật và chiêm nghiệm: có thiên hướng tôn giáo, triết học, nghệ thuật, thích không gian riêng." },
  "khong-vong": { name: "Không Vong", text: "Chi của trụ này nằm trong khoảng trống của tuần trụ ngày. Truyền thống cho rằng tính chất của trụ ấy bị giảm bớt, như có mà chưa trọn." },
};

export const UNIMPLEMENTED_BAZI = [
  "Giờ mặt trời thực (hiệu chỉnh theo kinh độ nơi sinh): đang dùng giờ đồng hồ. Ở Việt Nam chênh lệch thường dưới 30 phút nhưng có thể đổi trụ giờ nếu sinh sát ranh giới.",
  "Cách cục, tòng cách, hóa khí và dụng thần: các trường phái chưa thống nhất, nên chỉ đưa cách đọc sơ bộ theo phù ức.",
  "Điều hậu theo mùa (Cùng Thông Bảo Giám) và thần sát mở rộng: chưa đưa vào.",
  "Tiểu vận và lưu nguyệt: chưa tính.",
];

export const GLOSSARY_BAZI: [string, string][] = [
  ["Bát Tự", "Tám chữ can chi của năm, tháng, ngày, giờ sinh, còn gọi là Tứ Trụ."],
  ["Nhật chủ", "Thiên can của trụ ngày, đại diện cho chính bạn. Mọi chữ khác được đọc trong quan hệ với Nhật chủ."],
  ["Tiết khí", "Hai mươi bốn mốc theo vị trí Mặt Trời. Bát Tự đổi tháng tại mười hai tiết và đổi năm tại Lập Xuân."],
  ["Tàng can", "Các thiên can ẩn trong địa chi. Mỗi chi chứa một đến ba can, trong đó có một khí chính."],
  ["Thập thần", "Mười quan hệ giữa Nhật chủ và các can khác, đặt tên theo sinh khắc và âm dương."],
  ["Trường sinh", "Mười hai trạng thái của một can qua mười hai chi, ví như vòng đời từ sinh ra đến ấp ủ."],
  ["Đại vận", "Chu kỳ mười năm, đi tiếp từ trụ tháng theo chiều thuận hoặc nghịch."],
  ["Lưu niên", "Can chi của từng năm, đặt cạnh lá số để xem chủ đề của năm."],
];
