/**
 * Ý nghĩa hành tinh, nhà và góc chiếu theo cách hiểu phổ biến của chiêm tinh phương Tây hiện đại.
 * Ban biên soạn Kim Tuyền Thanh diễn đạt lại; mang tính gợi ý, không phải lời tiên đoán.
 */
import type { AspectType, Dignity } from "../engine/chart";
import type { PlanetId } from "../engine/ephemeris";

export interface PlanetText { name: string; glyph: string; keyword: string; lead: string; about: string }

export const PLANETS: Record<PlanetId, PlanetText> = {
  sun: { name: "Mặt Trời", glyph: "☉︎", keyword: "bản ngã, sức sống", lead: "Con người cốt lõi và điều bạn muốn trở thành", about: "Mặt Trời là bản ngã, sức sống và hướng đi bạn muốn tỏa sáng. Đây là cung hoàng đạo người ta hay nói tới khi hỏi “bạn cung gì”." },
  moon: { name: "Mặt Trăng", glyph: "☽︎", keyword: "cảm xúc, nhu cầu an toàn", lead: "Thế giới cảm xúc và điều giúp bạn thấy an toàn", about: "Mặt Trăng là cảm xúc, bản năng, thói quen và nhu cầu được an toàn. Nó cho biết bạn cần gì để thấy được chăm sóc." },
  mercury: { name: "Sao Thủy", glyph: "☿︎", keyword: "tư duy, giao tiếp", lead: "Cách bạn suy nghĩ, học hỏi và nói chuyện", about: "Sao Thủy là trí óc: cách bạn tiếp nhận thông tin, suy luận, học và diễn đạt." },
  venus: { name: "Sao Kim", glyph: "♀︎", keyword: "tình cảm, cái đẹp, giá trị", lead: "Cách bạn yêu, thưởng thức cái đẹp và tạo gắn kết", about: "Sao Kim là tình cảm, sự hấp dẫn, thẩm mỹ và những gì bạn trân trọng." },
  mars: { name: "Sao Hỏa", glyph: "♂︎", keyword: "hành động, ý chí", lead: "Cách bạn hành động, theo đuổi mục tiêu và đối diện xung đột", about: "Sao Hỏa là động lực, ý chí, sự quyết đoán và cách bạn xử lý giận dữ." },
  jupiter: { name: "Sao Mộc", glyph: "♃︎", keyword: "mở rộng, niềm tin", lead: "Nơi bạn dễ phát triển, lạc quan và tìm thấy ý nghĩa", about: "Sao Mộc là sự mở rộng, may mắn, niềm tin và khát khao học hỏi. Nó cho biết bạn tự nhiên rộng lượng ở đâu." },
  saturn: { name: "Sao Thổ", glyph: "♄︎", keyword: "kỷ luật, trách nhiệm", lead: "Bài học về kỷ luật, giới hạn và sự trưởng thành", about: "Sao Thổ là cấu trúc, trách nhiệm, thời gian và những bài học khó nhưng bền. Nơi Sao Thổ đứng thường là nơi bạn cần nỗ lực nhiều và cũng là nơi bạn vững nhất về sau." },
  uranus: { name: "Sao Thiên Vương", glyph: "♅︎", keyword: "đổi mới, tự do", lead: "Khát khao tự do và đổi mới, chung cho cả một thế hệ", about: "Thiên Vương là bất ngờ, đổi mới, phá vỡ khuôn mẫu. Vì đi chậm (khoảng 7 năm một cung), vị trí theo cung mang tính thế hệ; vị trí theo nhà mới mang tính cá nhân." },
  neptune: { name: "Sao Hải Vương", glyph: "♆︎", keyword: "mơ ước, tâm linh", lead: "Mơ ước và lý tưởng chung của cả một thế hệ", about: "Hải Vương là trí tưởng tượng, lòng trắc ẩn, nghệ thuật và tâm linh; cũng là nơi dễ mơ hồ. Mỗi cung kéo dài khoảng 14 năm nên mang tính thế hệ." },
  pluto: { name: "Sao Diêm Vương", glyph: "♇︎", keyword: "chuyển hóa, sức mạnh", lead: "Những chuyển hóa sâu xa mà cả một thế hệ cùng trải qua", about: "Diêm Vương là quyền lực, sự chuyển hóa và tái sinh. Đi rất chậm (12–30 năm một cung) nên vị trí theo cung mang tính thế hệ." },
};

export const NODE_TEXT = {
  name: "Nút Bắc",
  glyph: "☊︎",
  about: "Nút Bắc (điểm giao giữa quỹ đạo Mặt Trăng và hoàng đạo) được hiểu là hướng phát triển mà bạn được mời bước tới, nơi có cảm giác lạ lẫm nhưng nuôi dưỡng. Nút Nam đối diện là vùng quen thuộc, dễ dựa vào.",
};

export const HOUSES: { name: string; area: string; about: string }[] = [
  { name: "Nhà 1", area: "bản thân, ngoại hình và cách bạn bắt đầu mọi việc", about: "Nhà của bản thân: hình ảnh, phong thái và cách bạn bước vào đời. Cung mọc nằm ở đây." },
  { name: "Nhà 2", area: "tiền bạc, tài sản và giá trị bản thân", about: "Nhà của những gì bạn sở hữu và coi trọng, kể cả lòng tự trọng." },
  { name: "Nhà 3", area: "giao tiếp, học tập, anh chị em và môi trường gần", about: "Nhà của trí óc thường ngày: học, nói, viết, đi lại gần, quan hệ anh chị em, hàng xóm." },
  { name: "Nhà 4", area: "gia đình, cội nguồn và tổ ấm", about: "Nhà của gốc rễ: gia đình, nơi ở, cảm giác thuộc về." },
  { name: "Nhà 5", area: "sáng tạo, niềm vui, tình yêu và vui chơi", about: "Nhà của niềm vui: sáng tạo, sở thích, hẹn hò, vui chơi, những gì làm trái tim rộn ràng." },
  { name: "Nhà 6", area: "công việc hằng ngày, thói quen và sức khỏe", about: "Nhà của nếp sống: công việc thường ngày, thói quen, sự chăm sóc bản thân và phục vụ." },
  { name: "Nhà 7", area: "các mối quan hệ đối tác, hôn nhân và hợp tác", about: "Nhà của người đối diện: bạn đời, đối tác, những quan hệ một-một." },
  { name: "Nhà 8", area: "sự gắn kết sâu, tài sản chung và chuyển hóa", about: "Nhà của chiều sâu: tin cậy, chia sẻ, tài sản chung, những thay đổi lớn bên trong." },
  { name: "Nhà 9", area: "học vấn cao, du lịch xa, niềm tin và triết lý", about: "Nhà của chân trời: học cao, đi xa, tôn giáo, triết lý sống." },
  { name: "Nhà 10", area: "sự nghiệp, danh tiếng và vai trò xã hội", about: "Nhà của sự nghiệp và hình ảnh trước công chúng. Thiên đỉnh (MC) thường ở gần đây." },
  { name: "Nhà 11", area: "bạn bè, cộng đồng và ước mơ tương lai", about: "Nhà của bạn bè, nhóm, mạng lưới và những hy vọng về tương lai." },
  { name: "Nhà 12", area: "đời sống nội tâm, sự tĩnh lặng và những điều khuất", about: "Nhà của nội tâm: giấc mơ, sự cô tịch, buông bỏ, lòng trắc ẩn." },
];

export const ASPECT_TEXT: Record<AspectType, { name: string; glyph: string; tone: "hai-hoa" | "thu-thach" | "hop-nhat"; about: string; pair: (a: string, b: string) => string }> = {
  conjunction: { name: "Giao hội", glyph: "☌︎", tone: "hop-nhat", about: "Hai hành tinh đứng cạnh nhau, năng lượng hòa làm một, tăng cường cho nhau.", pair: (a, b) => `${a} và ${b} hòa quyện, khó tách rời: khi cái này hoạt động, cái kia cũng lên tiếng.` },
  sextile: { name: "Lục hợp", glyph: "⚹︎", tone: "hai-hoa", about: "Góc 60°: cơ hội hợp tác nhẹ nhàng, cần chủ động mới phát huy.", pair: (a, b) => `${a} và ${b} hỗ trợ nhau; một chút chủ động là biến thành điểm mạnh.` },
  square: { name: "Vuông góc", glyph: "□︎", tone: "thu-thach", about: "Góc 90°: căng thẳng tạo động lực. Thường là nơi bạn phải nỗ lực và trưởng thành nhiều nhất.", pair: (a, b) => `${a} và ${b} kéo về hai hướng khác nhau, tạo áp lực buộc bạn tìm cách dung hòa. Chính sự căng này thường sinh ra thành tựu.` },
  trine: { name: "Tam hợp", glyph: "△︎", tone: "hai-hoa", about: "Góc 120°: dòng chảy tự nhiên, tài năng có sẵn, đôi khi dễ quá nên bị coi nhẹ.", pair: (a, b) => `${a} và ${b} phối hợp trôi chảy, như một tài năng tự nhiên.` },
  opposition: { name: "Đối đỉnh", glyph: "☍︎", tone: "thu-thach", about: "Góc 180°: hai cực đối diện, cần cân bằng; thường hiện ra qua các mối quan hệ.", pair: (a, b) => `${a} và ${b} đứng ở hai đầu cán cân; bạn có thể dao động giữa hai bên, và bài học là giữ được cả hai.` },
};

export const DIGNITY_TEXT: Record<Dignity, { name: string; about: string }> = {
  domicile: { name: "Tại miếu", about: "Hành tinh ở cung nhà của mình, biểu hiện tự nhiên và trọn vẹn." },
  exaltation: { name: "Đắc địa", about: "Hành tinh ở cung được tôn vinh, phát huy những phẩm chất tốt nhất." },
  detriment: { name: "Tù hãm", about: "Hành tinh ở cung đối diện nhà mình, phải làm việc theo cách ít quen thuộc. Không xấu, chỉ là cần nỗ lực hơn." },
  fall: { name: "Hãm", about: "Hành tinh ở cung đối diện nơi đắc địa, biểu hiện vụng về hơn lúc đầu; thường trưởng thành dần theo năm tháng." },
};

export const RETRO_TEXT = "Nghịch hành (℞) là lúc hành tinh trông như đi lùi khi nhìn từ Trái Đất. Trong bản đồ sao cá nhân, đây được hiểu là năng lượng của hành tinh hướng vào trong nhiều hơn: bạn xử lý chủ đề đó theo cách riêng, suy ngẫm trước khi thể hiện.";

export const ANGLE_TEXT = {
  asc: "Cung mọc (Ascendant) là cung hoàng đạo đang mọc ở chân trời phía đông lúc bạn chào đời. Nó nói về phong thái, ấn tượng đầu tiên và cách bạn tiếp cận cuộc sống. Cung mọc đổi khoảng hai giờ một lần nên cần giờ sinh chính xác.",
  mc: "Thiên đỉnh (Midheaven, MC) là điểm cao nhất của hoàng đạo trên bầu trời lúc bạn sinh, gắn với sự nghiệp, mục tiêu và hình ảnh trước công chúng.",
};
