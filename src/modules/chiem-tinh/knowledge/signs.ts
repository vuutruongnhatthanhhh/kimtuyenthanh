/**
 * Mười hai cung hoàng đạo. Ban biên soạn Kim Tuyền Thanh diễn đạt lại cách hiểu phổ biến của chiêm tinh phương Tây hiện đại;
 * mang tính gợi ý để tự suy ngẫm, không phải lời tiên đoán.
 */
export interface SignText {
  name: string;
  latin: string;
  glyph: string;
  dates: string;
  keywords: string;
  /** Tính chất ngắn, dùng ghép với hành tinh: "Sao Kim mang màu sắc Bạch Dương: …" */
  traits: string;
  sun: string;
  strengths: string[];
  challenges: string[];
  moon: string;
  rising: string;
}

export const SIGNS: SignText[] = [
  {
    name: "Bạch Dương", latin: "Aries", glyph: "♈︎", dates: "21/3 – 19/4", keywords: "Khởi đầu, can đảm, hành động",
    traits: "thẳng thắn, sôi nổi, thích chủ động và làm ngay",
    sun: "Bạch Dương mở đầu vòng hoàng đạo, mang năng lượng của mùa xuân vừa đến: muốn bắt đầu, muốn thử, muốn đi trước. Bạn sống thật với cảm xúc, nghĩ gì nói nấy, và thường là người dám nhận phần khó đầu tiên.",
    strengths: ["Can đảm, dám thử điều mới", "Thẳng thắn, không để bụng", "Nhiều năng lượng, truyền lửa cho người khác"],
    challenges: ["Nóng vội, dễ bỏ dở khi hết hứng", "Đôi khi quên hỏi ý người khác", "Cần học cách chờ đợi"],
    moon: "Cảm xúc đến nhanh và đi cũng nhanh. Bạn cần được hành động để giải tỏa; ngồi yên một chỗ khi buồn bực chỉ làm bạn khó chịu thêm.",
    rising: "Ấn tượng đầu tiên là người năng động, thẳng thắn, đôi khi hơi vội. Bạn tiếp cận thế giới bằng cách lao vào thử trước rồi tính sau.",
  },
  {
    name: "Kim Ngưu", latin: "Taurus", glyph: "♉︎", dates: "20/4 – 20/5", keywords: "Bền bỉ, ổn định, cảm quan",
    traits: "chậm mà chắc, thực tế, yêu sự dễ chịu và những gì sờ chạm được",
    sun: "Kim Ngưu là đất của mùa xuân đang độ: màu mỡ, chắc chắn, đầy sức sống. Bạn coi trọng sự ổn định, làm việc bền bỉ và biết tận hưởng những niềm vui giản dị như món ăn ngon, âm nhạc, thiên nhiên.",
    strengths: ["Kiên nhẫn, đáng tin cậy", "Có óc thẩm mỹ, biết hưởng thụ", "Thực tế, giỏi giữ gìn"],
    challenges: ["Cố chấp, ngại thay đổi", "Dễ bám vào thói quen hoặc đồ vật", "Có lúc chậm quyết định"],
    moon: "Bạn thấy an toàn khi đời sống ổn định, có không gian dễ chịu và những người quen thuộc. Một bữa ăn ngon hay một giấc ngủ đủ là liều thuốc tinh thần tốt.",
    rising: "Người khác thấy bạn điềm tĩnh, dễ gần, có phần thận trọng. Bạn tiếp cận điều mới từ từ, cần thời gian để tin tưởng.",
  },
  {
    name: "Song Tử", latin: "Gemini", glyph: "♊︎", dates: "21/5 – 20/6", keywords: "Tò mò, linh hoạt, giao tiếp",
    traits: "nhanh nhạy, tò mò, thích trao đổi và đổi mới liên tục",
    sun: "Song Tử là gió cuối xuân, mang hạt phấn đi khắp nơi. Bạn tò mò về mọi thứ, học nhanh, nói chuyện có duyên và thích kết nối các ý tưởng, các con người với nhau.",
    strengths: ["Học nhanh, đa tài", "Giao tiếp linh hoạt, hài hước", "Thích nghi tốt"],
    challenges: ["Dễ phân tán, làm nhiều việc cùng lúc", "Thiếu kiên nhẫn với điều đơn điệu", "Có lúc nói nhiều hơn làm"],
    moon: "Bạn xử lý cảm xúc bằng cách nói ra, viết ra hoặc tìm hiểu nó. Bạn cần được trò chuyện và được kích thích trí óc để thấy dễ chịu.",
    rising: "Ấn tượng đầu tiên là người lanh lợi, hoạt bát, hay hỏi. Bạn bước vào thế giới như một người khám phá muốn biết mọi điều.",
  },
  {
    name: "Cự Giải", latin: "Cancer", glyph: "♋︎", dates: "21/6 – 22/7", keywords: "Nuôi dưỡng, cảm xúc, gia đình",
    traits: "giàu cảm xúc, che chở, hướng về gia đình và những gì thân thuộc",
    sun: "Cự Giải bắt đầu mùa hè, được Mặt Trăng cai quản. Bạn nhạy cảm, giàu trí nhớ cảm xúc và có bản năng chăm sóc mạnh. Gia đình, bạn bè thân thiết và cảm giác thuộc về là điều quan trọng với bạn.",
    strengths: ["Chu đáo, biết quan tâm", "Trực giác tốt về cảm xúc người khác", "Trung thành, gắn bó"],
    challenges: ["Dễ tổn thương, hay thu mình", "Tâm trạng lên xuống", "Khó buông bỏ chuyện cũ"],
    moon: "Mặt Trăng ở cung nhà của mình: cảm xúc sâu và mạnh. Bạn cần một tổ ấm an toàn và những người mình tin để có thể mở lòng.",
    rising: "Người khác thấy bạn dịu dàng, kín đáo lúc đầu nhưng rất ấm áp khi đã thân. Bạn dè dặt trước khi bước ra khỏi vỏ.",
  },
  {
    name: "Sư Tử", latin: "Leo", glyph: "♌︎", dates: "23/7 – 22/8", keywords: "Tự tin, sáng tạo, rộng lượng",
    traits: "nồng nhiệt, rộng lượng, muốn được thể hiện và được ghi nhận",
    sun: "Sư Tử là giữa mùa hè, Mặt Trời ở nhà của mình. Bạn có sức hút tự nhiên, muốn sống hết mình và để lại dấu ấn. Trái tim rộng lượng và tinh thần sáng tạo là điểm sáng của bạn.",
    strengths: ["Tự tin, có sức hút", "Hào phóng, trung thành", "Sáng tạo, biết truyền cảm hứng"],
    challenges: ["Cần được công nhận, dễ tự ái", "Có lúc kiêu hãnh quá mức", "Khó chấp nhận vai phụ"],
    moon: "Bạn cần được thấy, được quý trọng. Khi cảm xúc được bày tỏ một cách sáng tạo và được đón nhận, bạn thấy bình an.",
    rising: "Ấn tượng đầu tiên là người tự tin, nổi bật, ấm áp. Bạn bước vào một căn phòng như thể đang bước lên sân khấu.",
  },
  {
    name: "Xử Nữ", latin: "Virgo", glyph: "♍︎", dates: "23/8 – 22/9", keywords: "Tỉ mỉ, phục vụ, hoàn thiện",
    traits: "cẩn thận, phân tích, muốn mọi thứ hữu ích và chỉn chu",
    sun: "Xử Nữ là mùa gặt cuối hè: chọn lọc, sắp xếp, làm cho mọi thứ dùng được. Bạn tinh ý, có óc phân tích và mong muốn cải thiện mọi việc. Bạn thể hiện sự quan tâm qua việc giúp đỡ cụ thể.",
    strengths: ["Chi tiết, chính xác", "Có trách nhiệm, đáng tin", "Thực tế, giỏi giải quyết vấn đề"],
    challenges: ["Cầu toàn, hay tự phê bình", "Dễ lo lắng về chi tiết nhỏ", "Khó thư giãn khi việc chưa xong"],
    moon: "Bạn thấy yên lòng khi mọi thứ ngăn nắp và bạn có ích cho ai đó. Khi bất an, bạn thường lao vào sắp xếp hoặc làm việc.",
    rising: "Người khác thấy bạn khiêm tốn, gọn gàng, quan sát kỹ. Bạn tiếp cận điều mới bằng cách tìm hiểu cẩn thận trước.",
  },
  {
    name: "Thiên Bình", latin: "Libra", glyph: "♎︎", dates: "23/9 – 22/10", keywords: "Hài hòa, công bằng, quan hệ",
    traits: "hòa nhã, cân nhắc, tìm sự cân bằng và vẻ đẹp trong quan hệ",
    sun: "Thiên Bình mở đầu mùa thu, khi ngày và đêm cân bằng. Bạn coi trọng sự công bằng, cái đẹp và các mối quan hệ. Bạn giỏi nhìn vấn đề từ nhiều phía và tạo không khí dễ chịu.",
    strengths: ["Khéo léo, ngoại giao", "Có óc thẩm mỹ", "Công bằng, biết lắng nghe"],
    challenges: ["Do dự khi phải chọn", "Ngại xung đột, dễ chiều người khác", "Có lúc quên nhu cầu của mình"],
    moon: "Bạn cần sự hòa thuận xung quanh để thấy bình yên. Bất đồng kéo dài làm bạn mệt mỏi; một người bạn đồng hành là nguồn an ủi lớn.",
    rising: "Ấn tượng đầu tiên là người lịch sự, duyên dáng, dễ mến. Bạn tiếp cận thế giới qua các mối quan hệ.",
  },
  {
    name: "Bọ Cạp (Thiên Yết)", latin: "Scorpio", glyph: "♏︎", dates: "23/10 – 21/11", keywords: "Sâu sắc, mãnh liệt, chuyển hóa",
    traits: "sâu sắc, mãnh liệt, kín đáo và muốn đi tới tận cùng",
    sun: "Bọ Cạp là giữa thu, khi lá rụng để chuẩn bị tái sinh. Bạn sống sâu, cảm mạnh và không thích hời hợt. Bạn có khả năng nhìn thấu, chịu đựng và tự làm mới mình sau khó khăn.",
    strengths: ["Kiên định, có ý chí mạnh", "Trực giác sắc bén", "Trung thành sâu sắc"],
    challenges: ["Khó tin người, hay giữ bí mật", "Dễ ghen hoặc ôm hận", "Có lúc cực đoan"],
    moon: "Cảm xúc của bạn sâu và mãnh liệt, nhưng ít khi bày ra. Bạn cần sự tin cậy tuyệt đối trước khi chia sẻ thế giới bên trong.",
    rising: "Người khác thấy bạn bí ẩn, điềm tĩnh, có ánh nhìn sắc. Bạn quan sát kỹ trước khi để lộ mình.",
  },
  {
    name: "Nhân Mã", latin: "Sagittarius", glyph: "♐︎", dates: "22/11 – 21/12", keywords: "Tự do, lạc quan, khám phá",
    traits: "lạc quan, phóng khoáng, thích khám phá và tìm ý nghĩa",
    sun: "Nhân Mã là cuối thu, khi người ta nhìn xa về phía chân trời. Bạn yêu tự do, thích học hỏi, đi xa và tìm hiểu những câu hỏi lớn về cuộc sống. Sự lạc quan của bạn có sức lan tỏa.",
    strengths: ["Lạc quan, vui vẻ", "Cởi mở, ham học", "Thẳng thắn, trung thực"],
    challenges: ["Dễ hứa nhiều, ngại ràng buộc", "Có lúc vô tâm vì quá thẳng", "Thiếu kiên nhẫn với chi tiết"],
    moon: "Bạn cần không gian và cảm giác được tự do để thấy dễ chịu. Một chuyến đi hay một ý tưởng mới giúp bạn vượt qua tâm trạng xấu.",
    rising: "Ấn tượng đầu tiên là người vui vẻ, cởi mở, hay đùa. Bạn bước vào đời như một chuyến phiêu lưu.",
  },
  {
    name: "Ma Kết", latin: "Capricorn", glyph: "♑︎", dates: "22/12 – 19/1", keywords: "Kỷ luật, trách nhiệm, thành tựu",
    traits: "nghiêm túc, có kế hoạch, kiên trì leo từng bậc",
    sun: "Ma Kết bắt đầu mùa đông, khi người ta phải tính toán để vượt qua thời gian khó. Bạn có trách nhiệm, thực tế và kiên trì theo đuổi mục tiêu dài hạn. Thành quả của bạn thường đến muộn nhưng bền.",
    strengths: ["Kỷ luật, đáng tin", "Kiên trì, có tầm nhìn dài", "Thực tế, biết quản lý"],
    challenges: ["Quá nghiêm khắc với mình", "Khó bày tỏ cảm xúc", "Dễ đặt công việc lên trên hết"],
    moon: "Bạn thấy an toàn khi mọi thứ trong tầm kiểm soát. Bạn thường giữ cảm xúc cho riêng mình và cần học cách cho phép mình được yếu đuối.",
    rising: "Người khác thấy bạn chín chắn, đứng đắn, đôi khi hơi xa cách. Bạn tiếp cận cuộc sống một cách có trách nhiệm.",
  },
  {
    name: "Bảo Bình", latin: "Aquarius", glyph: "♒︎", dates: "20/1 – 18/2", keywords: "Độc lập, đổi mới, cộng đồng",
    traits: "độc lập, khác biệt, hướng tới ý tưởng mới và lợi ích chung",
    sun: "Bảo Bình là giữa đông, khi người ta tụ lại và nghĩ về tương lai. Bạn có tư duy độc lập, thích cái mới, quan tâm tới cộng đồng và lý tưởng. Bạn không ngại khác người.",
    strengths: ["Sáng tạo, đi trước thời đại", "Nhân văn, quan tâm xã hội", "Thân thiện, cởi mở"],
    challenges: ["Có lúc xa cách về cảm xúc", "Cố chấp với quan điểm riêng", "Ngại sự gần gũi quá mức"],
    moon: "Bạn xử lý cảm xúc bằng lý trí và cần khoảng cách để hiểu mình. Bạn thấy dễ chịu khi được là chính mình, không bị khuôn phép gò bó.",
    rising: "Ấn tượng đầu tiên là người thân thiện nhưng có chút lạ, khó đoán. Bạn tiếp cận thế giới theo cách của riêng mình.",
  },
  {
    name: "Song Ngư", latin: "Pisces", glyph: "♓︎", dates: "19/2 – 20/3", keywords: "Thấu cảm, mơ mộng, tâm linh",
    traits: "mềm mại, giàu tưởng tượng, thấu cảm và dễ hòa mình",
    sun: "Song Ngư khép lại vòng hoàng đạo, mang trong mình một chút của tất cả các cung. Bạn nhạy cảm, giàu lòng trắc ẩn, nhiều trí tưởng tượng và có trực giác mạnh. Nghệ thuật và đời sống tinh thần nuôi dưỡng bạn.",
    strengths: ["Thấu cảm, bao dung", "Sáng tạo, giàu tưởng tượng", "Trực giác tốt"],
    challenges: ["Dễ bị cảm xúc người khác cuốn theo", "Có lúc trốn tránh thực tế", "Khó đặt ranh giới"],
    moon: "Bạn cảm nhận rất nhiều, kể cả cảm xúc của người xung quanh. Bạn cần thời gian một mình, âm nhạc hay thiên nhiên để lấy lại cân bằng.",
    rising: "Người khác thấy bạn dịu dàng, mơ màng, dễ đồng cảm. Bạn bước vào đời như thả mình theo dòng nước.",
  },
];

export const ELEMENT_TEXT = {
  fire: { name: "Lửa", signs: "Bạch Dương, Sư Tử, Nhân Mã", many: "Nhiệt huyết, tự tin, thích hành động; cần chú ý tránh nóng vội và kiệt sức.", few: "Có thể thiếu động lực hoặc ngại thể hiện; những hoạt động khiến bạn hào hứng giúp nhóm lửa." },
  earth: { name: "Đất", signs: "Kim Ngưu, Xử Nữ, Ma Kết", many: "Thực tế, bền bỉ, đáng tin; cần chú ý tránh cứng nhắc và quá lo về vật chất.", few: "Dễ bay bổng, khó duy trì nếp sinh hoạt; lịch trình đơn giản và việc tay chân giúp bạn vững hơn." },
  air: { name: "Khí", signs: "Song Tử, Thiên Bình, Bảo Bình", many: "Giỏi tư duy, giao tiếp, kết nối; cần chú ý đừng sống quá nhiều trong đầu.", few: "Khó diễn đạt suy nghĩ hoặc nhìn vấn đề khách quan; viết, đọc và trò chuyện giúp ích." },
  water: { name: "Nước", signs: "Cự Giải, Bọ Cạp, Song Ngư", many: "Giàu cảm xúc, trực giác, thấu cảm; cần chú ý đặt ranh giới để không bị cuốn theo.", few: "Có thể khó nhận ra hoặc gọi tên cảm xúc; dành thời gian lắng nghe bên trong giúp bạn cân bằng." },
};

export const MODALITY_TEXT = {
  cardinal: { name: "Tiên phong", signs: "Bạch Dương, Cự Giải, Thiên Bình, Ma Kết", many: "Thích khởi xướng, mở đầu việc mới, dẫn dắt.", few: "Có thể chờ người khác bắt đầu trước." },
  fixed: { name: "Kiên định", signs: "Kim Ngưu, Sư Tử, Bọ Cạp, Bảo Bình", many: "Bền bỉ, giữ vững, theo đến cùng; đôi khi khó thay đổi.", few: "Có thể khó duy trì việc đã bắt đầu." },
  mutable: { name: "Linh hoạt", signs: "Song Tử, Xử Nữ, Nhân Mã, Song Ngư", many: "Dễ thích nghi, điều chỉnh, học hỏi; đôi khi thiếu nhất quán.", few: "Có thể ngại thay đổi kế hoạch." },
};
