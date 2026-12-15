import type { TenGod } from "../domain/types";

/** Ý nghĩa thập thần theo quan niệm Tử Bình phổ biến, Ban biên soạn Kim Tuyền Thanh diễn đạt lại. */
export interface TenGodText {
  relation: string;
  keywords: string;
  essence: string;
  light: string;
  shadow: string;
  /** Khi xuất hiện nhiều hoặc đứng ở can tháng. */
  prominent: string;
  /** Khi hoàn toàn vắng mặt, kể cả trong tàng can. */
  absent: string;
  /** Chủ đề khi gặp trong đại vận hay lưu niên. */
  period: string;
}

export const TEN_GODS: Record<TenGod, TenGodText> = {
  "ty-kien": {
    relation: "Cùng hành, cùng âm dương với Nhật chủ",
    keywords: "Bản lĩnh, tự lập, bạn bè ngang hàng",
    essence: "Tỷ Kiên là hình ảnh của chính mình nhân đôi: người anh em, người bạn đồng hành, cái tôi độc lập.",
    light: "Tự tin, có chính kiến, sẵn sàng tự lo liệu. Biết giữ quan hệ bình đẳng và hợp tác sòng phẳng.",
    shadow: "Cố chấp, khó nhường nhịn, muốn làm theo ý mình. Có lúc vì nể bạn bè mà khó từ chối.",
    prominent: "Tỷ Kiên nổi bật cho thấy ý thức độc lập rõ. Bạn hợp với việc tự chủ, có không gian riêng; khi làm chung, cần thống nhất vai trò ngay từ đầu.",
    absent: "Không có Tỷ Kiên, bạn có thể quen tự xoay xở một mình. Học cách tìm đồng đội và chia sẻ gánh nặng sẽ giúp bạn nhẹ nhõm hơn.",
    period: "Giai đoạn đề cao tự lập, mở rộng quan hệ ngang hàng, hợp tác với bạn bè. Nên rõ ràng chuyện chung chia để giữ hòa khí.",
  },
  "kiep-tai": {
    relation: "Cùng hành, khác âm dương với Nhật chủ",
    keywords: "Cạnh tranh, dám làm, hào phóng",
    essence: "Kiếp Tài là người cùng phe nhưng khác tính: vừa là đồng minh vừa là đối thủ, vừa thúc đẩy vừa giành phần.",
    light: "Nhiệt huyết, dám chấp nhận thử thách, hào phóng với bạn bè, có tinh thần thi đua.",
    shadow: "Dễ bốc đồng, chi tiêu theo cảm xúc, có khi hơn thua không cần thiết.",
    prominent: "Kiếp Tài nổi bật cho thấy tinh thần cạnh tranh và hành động mạnh. Bạn tiến nhanh khi có mục tiêu rõ; nên có nguyên tắc tài chính riêng để không bị cuốn theo người khác.",
    absent: "Không có Kiếp Tài, bạn ít khi muốn tranh giành. Đôi khi cần chủ động hơn để giữ phần xứng đáng của mình.",
    period: "Giai đoạn nhiều cạnh tranh và cơ hội hợp tác. Thích hợp để rèn bản lĩnh; nên cân nhắc kỹ khi góp vốn hay bảo lãnh cho người khác.",
  },
  "thuc-than": {
    relation: "Do Nhật chủ sinh ra, cùng âm dương",
    keywords: "Tài hoa, hưởng thụ, nhẹ nhàng",
    essence: "Thực Thần là điều ta tạo ra một cách tự nhiên: tài năng, sở thích, niềm vui sống, sự hào phóng không tính toán.",
    light: "Ôn hòa, lạc quan, có năng khiếu, biết tận hưởng cuộc sống. Diễn đạt nhẹ nhàng, dễ được yêu mến.",
    shadow: "Có lúc an phận, ngại áp lực, thích thoải mái hơn là phấn đấu.",
    prominent: "Thực Thần nổi bật cho thấy năng lực sáng tạo và khả năng làm việc mình thích. Bạn làm tốt nhất khi được tự do thể hiện, không bị ép theo khuôn.",
    absent: "Không có Thực Thần, bạn có thể ít cho mình thời gian thư giãn. Dành chỗ cho sở thích sẽ giúp bạn cân bằng.",
    period: "Giai đoạn thuận cho học hỏi, sáng tạo, phát triển kỹ năng và tận hưởng đời sống. Hợp để biến sở thích thành sản phẩm.",
  },
  "thuong-quan": {
    relation: "Do Nhật chủ sinh ra, khác âm dương",
    keywords: "Sáng tạo, phá cách, biểu đạt",
    essence: "Thương Quan là tài năng bộc lộ mạnh mẽ: ngôn từ sắc sảo, óc cải tiến, tinh thần không chịu khuôn phép.",
    light: "Thông minh, nhanh nhạy, giỏi diễn đạt, có đầu óc đổi mới. Dám chỉ ra cái sai và tìm cách làm tốt hơn.",
    shadow: "Dễ chống đối quy tắc, nói thẳng làm mất lòng, kiêu hãnh với tài năng của mình.",
    prominent: "Thương Quan nổi bật cho thấy cá tính sáng tạo mạnh. Bạn hợp với vai trò cải tiến, nghệ thuật, chuyên môn tự do; khéo léo trong lời nói sẽ giúp tài năng được đón nhận.",
    absent: "Không có Thương Quan, bạn ít khi phá rào. Thỉnh thoảng thử nói lên ý tưởng táo bạo, bạn có thể bất ngờ với chính mình.",
    period: "Giai đoạn muốn thay đổi, thể hiện bản thân, thử hướng mới. Tốt cho sáng tạo; nên cẩn trọng lời nói với cấp trên và các cam kết giấy tờ.",
  },
  "thien-tai": {
    relation: "Do Nhật chủ khắc, cùng âm dương",
    keywords: "Cơ hội, linh hoạt, giao thiệp",
    essence: "Thiên Tài là nguồn lực đến từ bên ngoài và biến động: cơ hội kinh doanh, quan hệ rộng, khả năng nắm bắt thời cơ.",
    light: "Hào phóng, nhạy bén với cơ hội, giỏi giao tiếp, xử lý nhiều việc cùng lúc.",
    shadow: "Có thể mạo hiểm quá mức, chi tiêu rộng tay, khó giữ sự ổn định.",
    prominent: "Thiên Tài nổi bật cho thấy khả năng nhìn ra cơ hội và quản lý nguồn lực linh hoạt. Kỷ luật tài chính rõ ràng giúp bạn giữ được thành quả.",
    absent: "Không có Thiên Tài, bạn có thể ưa sự an toàn. Mở rộng giao thiệp có chọn lọc sẽ đem tới những cơ hội mới.",
    period: "Giai đoạn nhiều cơ hội làm ăn, mở rộng quan hệ, di chuyển. Nên tính toán rủi ro và tránh đầu tư theo cảm hứng.",
  },
  "chinh-tai": {
    relation: "Do Nhật chủ khắc, khác âm dương",
    keywords: "Thực tế, chăm chỉ, tích lũy",
    essence: "Chính Tài là thành quả từ lao động chính đáng: thu nhập đều đặn, sự cần mẫn, tinh thần trách nhiệm với gia đình.",
    light: "Thực tế, tiết kiệm, đáng tin, có kế hoạch. Biết trân trọng giá trị của công sức.",
    shadow: "Có thể quá dè dặt, ngại thay đổi, đặt nặng chuyện vật chất.",
    prominent: "Chính Tài nổi bật cho thấy sự chăm chỉ và óc quản lý. Bạn xây dựng chắc chắn từng bước; đôi khi nên cho mình thêm chỗ cho niềm vui không tính toán.",
    absent: "Không có Chính Tài, bạn có thể không đặt nặng tiền bạc. Một kế hoạch chi tiêu đơn giản sẽ giúp bạn chủ động hơn.",
    period: "Giai đoạn hợp để ổn định, tích lũy, quản lý tài chính và chăm lo gia đình. Thành quả đến từ sự đều đặn.",
  },
  "that-sat": {
    relation: "Khắc Nhật chủ, cùng âm dương",
    keywords: "Áp lực, quyết đoán, thử thách",
    essence: "Thất Sát (còn gọi Thiên Quan) là sức ép từ bên ngoài: thử thách, cạnh tranh, kỷ luật khắt khe. Được chế ngự, Thất Sát thành bản lĩnh và uy quyền.",
    light: "Gan dạ, quyết đoán, chịu được áp lực, có khí chất lãnh đạo trong lúc khó khăn.",
    shadow: "Căng thẳng, nóng vội, dễ đối đầu, khắt khe với bản thân.",
    prominent: "Thất Sát nổi bật cho thấy bạn hay ở trong hoàn cảnh cần chiến đấu. Bạn lớn lên nhờ thử thách; cần có Thực Thần (tài năng) hoặc Ấn (học hỏi, chỗ dựa) để biến áp lực thành sức mạnh.",
    absent: "Không có Thất Sát, bạn ít chịu sức ép trực diện. Tự đặt mục tiêu thử thách sẽ giúp bạn bứt phá.",
    period: "Giai đoạn áp lực tăng, có thử thách và cạnh tranh, cũng là lúc dễ khẳng định vai trò. Nên giữ kỷ luật, nghỉ ngơi đủ và tránh đối đầu không cần thiết.",
  },
  "chinh-quan": {
    relation: "Khắc Nhật chủ, khác âm dương",
    keywords: "Kỷ luật, danh dự, trách nhiệm",
    essence: "Chính Quan là khuôn phép chính đáng: luật lệ, tổ chức, danh dự, sự công nhận của xã hội.",
    light: "Đứng đắn, có trách nhiệm, tôn trọng quy tắc, được người khác tin tưởng giao việc.",
    shadow: "Có thể quá cẩn trọng, sợ sai, gò bó bản thân theo khuôn mẫu.",
    prominent: "Chính Quan nổi bật cho thấy bạn hợp với môi trường có tổ chức, có lộ trình rõ. Danh tiếng của bạn đến từ sự đáng tin.",
    absent: "Không có Chính Quan, bạn có thể thích tự do hơn khuôn khổ. Tự đặt quy tắc cho mình giúp bạn bền bỉ hơn.",
    period: "Giai đoạn thuận cho thăng tiến, nhận trách nhiệm, xây dựng uy tín. Hợp để làm việc trong tổ chức và theo đuổi các chứng nhận chính thức.",
  },
  "thien-an": {
    relation: "Sinh Nhật chủ, cùng âm dương",
    keywords: "Trực giác, chuyên sâu, khác biệt",
    essence: "Thiên Ấn (còn gọi Kiêu Thần) là nguồn nuôi dưỡng khác thường: tri thức chuyên biệt, trực giác, thế giới tinh thần riêng.",
    light: "Sâu sắc, độc lập trong suy nghĩ, có năng khiếu ở lĩnh vực chuyên môn hẹp hay huyền học, nghệ thuật.",
    shadow: "Dễ cô độc, đa nghi, bắt đầu nhiều mà ít đi đến cùng.",
    prominent: "Thiên Ấn nổi bật cho thấy tư duy độc đáo. Bạn hợp đào sâu một lĩnh vực ít người đi; cần nối mình với người khác để ý tưởng có đất sống.",
    absent: "Không có Thiên Ấn, bạn thường thiên về lối nghĩ thực tế. Dành thời gian cho chiêm nghiệm sẽ mở thêm góc nhìn.",
    period: "Giai đoạn hợp học chuyên sâu, nghiên cứu, tìm hiểu tinh thần. Có thể muốn thu mình; nên giữ kết nối với người thân.",
  },
  "chinh-an": {
    relation: "Sinh Nhật chủ, khác âm dương",
    keywords: "Học vấn, che chở, nhân hậu",
    essence: "Chính Ấn là nguồn nuôi dưỡng chính đáng: mẹ, thầy, học vấn, sự bảo bọc, lòng nhân hậu.",
    light: "Hiền hòa, ham học, biết ơn, được người lớn nâng đỡ, có khả năng chăm sóc người khác.",
    shadow: "Có thể dựa dẫm, ngại va chạm, thiếu quyết đoán khi phải tự lo.",
    prominent: "Chính Ấn nổi bật cho thấy bạn tiếp nhận và lan tỏa tri thức tốt. Hợp với giáo dục, nghiên cứu, những công việc cần uy tín chuyên môn.",
    absent: "Không có Chính Ấn, bạn có thể quen tự học, tự đứng vững. Tìm một người thầy hay cộng đồng học tập sẽ giúp bạn đi nhanh hơn.",
    period: "Giai đoạn thuận cho học hành, thi cử, nhận sự giúp đỡ của người đi trước, chăm lo đời sống tinh thần.",
  },
};

export const GOD_GROUP_TEXT: Record<"ty-kiep" | "thuc-thuong" | "tai" | "quan-sat" | "an", { name: string; meaning: string }> = {
  "ty-kiep": { name: "Tỷ Kiếp", meaning: "bản thân, anh em, bạn bè, sức tự lực" },
  "thuc-thuong": { name: "Thực Thương", meaning: "tài năng, sự biểu đạt, sáng tạo" },
  tai: { name: "Tài tinh", meaning: "nguồn lực, tiền bạc, những gì ta nắm giữ" },
  "quan-sat": { name: "Quan Sát", meaning: "kỷ luật, trách nhiệm, áp lực từ bên ngoài" },
  an: { name: "Ấn tinh", meaning: "học vấn, sự nuôi dưỡng, chỗ dựa tinh thần" },
};
