import type { PalaceId } from "../domain/palaces";
import type { TransformId } from "../domain/chart";

export type Tone = "support" | "challenge" | "neutral";

/** Tổ hợp hai chính tinh đồng cung; khóa là hai ID xếp theo thứ tự MAIN_STARS. */
export const PAIRS: Record<string, string> = {
  "tu-vi+thien-phu": "Tử Phủ đồng cung: một người mở, một người giữ. Sự vững vàng rất rõ, nhưng hai sao chủ ở chung cũng tạo cảm giác cô đơn ở trên cao và khó thay đổi.",
  "tu-vi+tham-lang": "Tử Tham đồng cung: uy tín đi với sức hút. Kết quả tùy vào việc khát vọng được kỷ luật dẫn dắt hay ngược lại.",
  "tu-vi+thien-tuong": "Tử Tướng đồng cung: vua gặp tể tướng. Trọng danh phận, muốn làm chủ, giỏi tổ chức; cần học nhường trong chuyện nhỏ.",
  "tu-vi+that-sat": "Tử Sát đồng cung: quyền uy có thêm sự quyết liệt. Năng lực hành động mạnh, cần lắng nghe để không thành độc đoán.",
  "tu-vi+pha-quan": "Tử Phá đồng cung: người cầm quyền muốn cải cách. Nhiều bước ngoặt và nhiều sáng kiến, quan trọng là giữ chữ tín trong lúc đổi thay.",
  "thien-co+thai-am": "Cơ Âm đồng cung: trí tuệ gặp trực giác. Nhạy bén và tinh tế, nhưng tâm trạng dễ xao động.",
  "thien-co+cu-mon": "Cơ Cự đồng cung: tư duy sắc và lời nói sắc. Rất hợp nghiên cứu, tranh biện; cần giữ lời ở mức có ích.",
  "thien-co+thien-luong": "Cơ Lương đồng cung: người quân sư. Thích bàn luận, hoạch định, chỉ dẫn; nên biến lời khuyên thành việc làm.",
  "thai-duong+thai-am": "Nhật Nguyệt đồng cung: hai nguồn sáng trong một nhà. Nội tâm có hai nhịp ngày và đêm, lúc hướng ngoại lúc thu mình.",
  "thai-duong+cu-mon": "Cự Nhật đồng cung: ánh sáng soi vào điều khuất. Tài ăn nói, dạy học, giải thích được đánh giá cao.",
  "thai-duong+thien-luong": "Nhật Lương đồng cung: nhiệt thành và chính trực. Hợp việc công, giáo dục, chữa lành theo nghĩa rộng.",
  "vu-khuc+thien-phu": "Vũ Phủ đồng cung: tài tinh gặp kho tàng. Quản trị tiền bạc cẩn trọng, có sức tích lũy; nên mềm mỏng thêm trong tình cảm.",
  "vu-khuc+tham-lang": "Vũ Tham đồng cung: ý chí gặp khát vọng. Sách cổ cho rằng phát huy muộn, sau khi đã rèn kỷ luật.",
  "vu-khuc+thien-tuong": "Vũ Tướng đồng cung: cương gặp nhu. Làm việc chắc, biết phối hợp, trọng uy tín.",
  "vu-khuc+that-sat": "Vũ Sát đồng cung: sự quyết liệt gấp đôi. Rất giỏi vượt khó, cần tránh đối đầu không cần thiết.",
  "vu-khuc+pha-quan": "Vũ Phá đồng cung: dám làm và dám bỏ. Sức bật lớn, nên có người giữ sổ bên cạnh.",
  "thien-dong+thai-am": "Đồng Âm đồng cung: dịu dàng và mơ mộng. Giàu thẩm mỹ, cần thêm một chút kỷ luật.",
  "thien-dong+cu-mon": "Đồng Cự đồng cung: bên ngoài vui, bên trong nhiều điều chưa nói. Bày tỏ sớm giúp lòng nhẹ.",
  "thien-dong+thien-luong": "Đồng Lương đồng cung: phúc và thọ theo cách gọi cổ. Hiền hậu, thích giúp người; nên đặt mục tiêu rõ để không trôi.",
  "liem-trinh+thien-phu": "Liêm Phủ đồng cung: nguyên tắc có kho tàng nâng đỡ. Vừa có chí vừa biết giữ, hợp quản lý.",
  "liem-trinh+tham-lang": "Liêm Tham đồng cung: hai sao đào hoa mạnh. Cảm xúc và ham muốn dồi dào, cần một lý tưởng để dẫn đường.",
  "liem-trinh+thien-tuong": "Liêm Tướng đồng cung: kỷ cương và lễ nghĩa. Làm việc cẩn trọng, trọng luật, nên bớt tự trách.",
  "liem-trinh+that-sat": "Liêm Sát đồng cung: ý chí sắt đá. Chịu được gian khó, nên cho mình nghỉ trước khi quá tải.",
  "liem-trinh+pha-quan": "Liêm Phá đồng cung: phá vỡ để làm lại theo lý tưởng riêng. Can đảm lớn, cần bước đệm cho mỗi lần chuyển.",
};

/** Nhóm cách cục theo tam phương tứ chính. `min` là số chính tinh tối thiểu cần hội. */
export const FORMATIONS: { id: string; name: string; stars: string[]; min: number; text: string }[] = [
  { id: "tu-phu-vu-tuong", name: "Tử Phủ Vũ Tướng", stars: ["tu-vi", "thien-phu", "vu-khuc", "thien-tuong"], min: 3, text: "Nhóm sao của tổ chức và quản trị: ưa nền tảng vững, trọng vị thế, tiến bằng sự tích lũy." },
  { id: "sat-pha-tham", name: "Sát Phá Tham", stars: ["that-sat", "pha-quan", "tham-lang"], min: 3, text: "Nhóm sao của hành động và biến chuyển: trưởng thành qua những lần thay đổi lớn. Ba sao này luôn hội với nhau, nên điểm khác biệt nằm ở sao đi kèm." },
  { id: "co-nguyet-dong-luong", name: "Cơ Nguyệt Đồng Lương", stars: ["thien-co", "thai-am", "thien-dong", "thien-luong"], min: 3, text: "Nhóm sao của chuyên môn và sự bền bỉ: hợp công việc có quy trình, tham mưu, chăm sóc, giáo dục." },
  { id: "cu-nhat", name: "Cự Nhật", stars: ["cu-mon", "thai-duong"], min: 2, text: "Ngôn từ và danh tiếng soi chiếu nhau: lời nói minh bạch là con đường tạo uy tín." },
];

export const MINOR_KNOWLEDGE: Record<string, { text: string; tone: Tone }> = {
  "ta-phu": { text: "Tả Phù là người phò tá bên trái, tượng trưng cho sự trợ giúp từ bạn bè và tinh thần hợp tác.", tone: "support" },
  "huu-bat": { text: "Hữu Bật là người phò tá bên phải, tượng trưng cho sự hỗ trợ kín đáo và tài khéo léo.", tone: "support" },
  "van-xuong": { text: "Văn Xương chủ học vấn, chữ nghĩa, thi cử; thêm nét nho nhã và khả năng diễn đạt.", tone: "support" },
  "van-khuc": { text: "Văn Khúc chủ tài nghệ, khiếu nghệ thuật và lời nói có duyên.", tone: "support" },
  "thien-khoi": { text: "Thiên Khôi là quý nhân công khai, tượng trưng cho sự nâng đỡ của người đi trước.", tone: "support" },
  "thien-viet": { text: "Thiên Việt là quý nhân âm thầm, tượng trưng cho cơ duyên được giúp lúc không ngờ.", tone: "support" },
  "loc-ton": { text: "Lộc Tồn là lộc giữ được: nét cẩn trọng, biết dành dụm, đôi khi khép kín.", tone: "support" },
  "thien-ma": { text: "Thiên Mã là con ngựa trạm: dịch chuyển, đi xa, nhịp sống nhanh.", tone: "neutral" },
  "kinh-duong": { text: "Kình Dương là lưỡi dao: thẳng, cứng, dễ va chạm; khéo dùng thì thành sự sắc bén và quyết đoán.", tone: "challenge" },
  "da-la": { text: "Đà La là sự vướng víu: chậm, trì hoãn, nghĩ đi nghĩ lại; mặt tốt là sự bền bỉ âm thầm.", tone: "challenge" },
  "hoa-tinh": { text: "Hỏa Tinh là ngọn lửa bùng: nóng vội, bất ngờ; mặt tốt là nhiệt huyết và phản ứng nhanh.", tone: "challenge" },
  "linh-tinh": { text: "Linh Tinh là lửa âm ỉ: bất an, dồn nén; mặt tốt là sự tỉnh táo và bền chí.", tone: "challenge" },
  "dia-khong": { text: "Địa Không là khoảng trống: ý tưởng phóng khoáng, khó nắm giữ, hợp tư duy trừu tượng.", tone: "challenge" },
  "dia-kiep": { text: "Địa Kiếp là sự hụt mất: nhắc về những lần thay đổi kế hoạch và bài học buông bỏ.", tone: "challenge" },
  "dao-hoa": { text: "Đào Hoa thêm duyên dáng, sức hút và khiếu thẩm mỹ.", tone: "neutral" },
  "hong-loan": { text: "Hồng Loan thêm sắc thái tình cảm, hỷ sự và sự dịu dàng.", tone: "support" },
  "thien-hy": { text: "Thiên Hỷ thêm niềm vui, sự lạc quan và tính hòa đồng.", tone: "support" },
  "thien-hinh": { text: "Thiên Hình là thanh gươm kỷ luật: nghiêm, rạch ròi, có xu hướng tự khắt khe.", tone: "challenge" },
  "thien-rieu": { text: "Thiên Riêu thêm sự lãng mạn, mơ hồ, trí tưởng tượng và tính hay nghi.", tone: "neutral" },
  "thien-khong": { text: "Thiên Không gợi những dự định lớn dễ thành không; cũng là cửa vào sự tĩnh lặng.", tone: "challenge" },
  "co-than": { text: "Cô Thần thêm nét độc lập, thích một mình.", tone: "challenge" },
  "qua-tu": { text: "Quả Tú thêm nét kín đáo, giữ khoảng cách, tự lo liệu.", tone: "challenge" },
  "long-tri": { text: "Long Trì thêm vẻ thanh nhã, chỉn chu.", tone: "support" },
  "phuong-cac": { text: "Phượng Các thêm sự trang nhã, chuộng cái đẹp.", tone: "support" },
  "thien-khoc": { text: "Thiên Khốc là tiếng khóc: nhạy cảm, hay trăn trở.", tone: "challenge" },
  "thien-hu": { text: "Thiên Hư là khoảng hư: cảm giác chưa trọn, hay lo xa.", tone: "challenge" },
  "hoa-cai": { text: "Hoa Cái là chiếc lọng: nét cao quý, thích riêng biệt, hợp nghệ thuật và tâm linh.", tone: "neutral" },
  "thien-duc": { text: "Thiên Đức gợi lòng nhân từ và sự hóa giải theo quan niệm cổ.", tone: "support" },
  "nguyet-duc": { text: "Nguyệt Đức gợi sự dịu dàng, hòa nhã.", tone: "support" },
  "tam-thai": { text: "Tam Thai gợi bậc thềm, thứ vị, sự thăng tiến từng bước.", tone: "support" },
  "bat-toa": { text: "Bát Tọa gợi chỗ ngồi, vị trí, sự ổn định.", tone: "support" },
  "thai-phu": { text: "Thai Phụ thêm ý muốn được công nhận bằng danh hiệu, bằng cấp.", tone: "support" },
  "phong-cao": { text: "Phong Cáo gợi sự khen thưởng, ghi nhận.", tone: "support" },
  "quoc-an": { text: "Quốc Ấn gợi con dấu: trách nhiệm được giao và uy tín.", tone: "support" },
  "duong-phu": { text: "Đường Phù gợi sự đường hoàng, nơi chốn khang trang.", tone: "support" },
  "thien-tai": { text: "Thiên Tài gợi năng khiếu và sự khéo léo.", tone: "support" },
  "thien-tho": { text: "Thiên Thọ gợi sự chậm rãi, điềm đạm, bền lâu.", tone: "support" },
};

export const TRANSFORM_KNOWLEDGE: Record<TransformId, { text: string; tone: Tone }> = {
  "hoa-loc": { text: "Hóa Lộc làm sao này cởi mở và sinh sôi hơn: nơi bạn thấy hứng thú, dễ gặp thuận tiện.", tone: "support" },
  "hoa-quyen": { text: "Hóa Quyền làm sao này mạnh và chủ động hơn: nơi bạn muốn làm chủ và chịu trách nhiệm.", tone: "neutral" },
  "hoa-khoa": { text: "Hóa Khoa làm sao này thanh nhã hơn: nơi bạn được ghi nhận qua học hỏi và uy tín.", tone: "support" },
  "hoa-ky": { text: "Hóa Kỵ làm sao này thắt lại: nơi bạn hay bận lòng, cần kiên nhẫn gỡ từng nút. Đây là lời nhắc chú ý, không phải điềm xấu.", tone: "challenge" },
};

export const VOID_KNOWLEDGE = {
  tuan: "Tuần phủ lên cung này: theo quan niệm cổ, tính chất các sao bớt mạnh, mọi việc diễn ra chậm và kín hơn.",
  triet: "Triệt phủ lên cung này: theo quan niệm cổ, có sự ngắt quãng buộc phải làm lại, thường nói về giai đoạn đầu đời.",
};

export const PALACE_KNOWLEDGE: Record<PalaceId, { meaning: string; focus: string }> = {
  menh: { meaning: "Cung gốc của lá số, nói về khí chất, cách nhìn đời và khuynh hướng bẩm sinh theo quan niệm truyền thống.", focus: "khí chất và cách nhìn đời" },
  "phu-mau": { meaning: "Nói về cha mẹ, bề trên, sự giáo dục và nề nếp bạn tiếp nhận.", focus: "cha mẹ, bề trên và sự dạy dỗ" },
  "phuc-duc": { meaning: "Nói về đời sống tinh thần, nếp dòng họ và khả năng an vui trong lòng.", focus: "đời sống tinh thần và gốc rễ gia đình" },
  "dien-trach": { meaning: "Nói về nhà cửa, nơi ở và cảm giác thuộc về một nơi chốn.", focus: "nơi ở và cảm giác thuộc về" },
  "quan-loc": { meaning: "Nói về công việc, vai trò xã hội và cách bạn theo đuổi sự nghiệp.", focus: "công việc và vai trò xã hội" },
  "no-boc": { meaning: "Nói về bạn bè, cộng sự, người cùng làm. Tên cổ Nô Bộc nghĩa là người giúp việc, nay hiểu rộng là các mối quan hệ xã hội.", focus: "bạn bè và cộng sự" },
  "thien-di": { meaning: "Nói về môi trường bên ngoài, sự đi xa và hình ảnh của bạn trong mắt người khác.", focus: "môi trường bên ngoài và hình ảnh của bạn" },
  "tat-ach": { meaning: "Trong văn hóa cổ nói về những điều khiến con người bận lòng. Kim Tuyền Thanh chỉ giải thích ở mức biểu tượng, không nói về bệnh tật.", focus: "nhịp sống và sự cân bằng" },
  "tai-bach": { meaning: "Nói về cách bạn kiếm, dùng và nghĩ về tiền bạc.", focus: "tiền bạc và cách sử dụng nguồn lực" },
  "tu-tuc": { meaning: "Nói về con cái, thế hệ sau và cả những gì bạn tạo ra.", focus: "thế hệ sau và sự sáng tạo" },
  "phu-the": { meaning: "Nói về tình cảm đôi lứa, hôn nhân và cách bạn gắn bó.", focus: "tình cảm đôi lứa" },
  "huynh-de": { meaning: "Nói về anh chị em và những người đồng trang lứa thân thiết.", focus: "anh chị em và bạn đồng trang lứa" },
};

export const THAN_CU: Partial<Record<PalaceId, string>> = {
  menh: "Mệnh và Thân đồng cung: con người bên trong và hành động bên ngoài thống nhất, ít thay đổi theo thời gian.",
  "phuc-duc": "Thân cư Phúc Đức: càng về sau, bạn càng coi trọng đời sống tinh thần và cội nguồn.",
  "quan-loc": "Thân cư Quan Lộc: công việc là nơi bạn thể hiện mình rõ nhất.",
  "thien-di": "Thân cư Thiên Di: môi trường bên ngoài, sự đi lại và giao tiếp định hình bạn nhiều.",
  "tai-bach": "Thân cư Tài Bạch: vấn đề tài chính, nguồn lực chiếm nhiều tâm sức ở nửa sau.",
  "phu-the": "Thân cư Phu Thê: mối quan hệ đôi lứa có ảnh hưởng sâu đến hướng đi của bạn.",
};
