/**
 * Ý nghĩa Con số chủ đạo (số đường đời) theo cách hiểu phổ biến của Thần số học Pythagoras.
 * Ban biên soạn Kim Tuyền Thanh diễn đạt lại; mang tính tham khảo, không phải lời tiên đoán.
 */
export interface LifePathText {
  title: string;
  keywords: string;
  essence: string;
  strengths: string[];
  challenges: string[];
  work: string;
  relationships: string;
  growth: string;
}

export const LIFE_PATH: Record<number, LifePathText> = {
  1: {
    title: "Người khởi xướng",
    keywords: "Độc lập, tiên phong, ý chí",
    essence: "Số 1 là điểm bắt đầu. Bạn mang năng lượng của người mở đường: muốn tự đứng trên đôi chân mình, tự quyết định và làm điều chưa ai làm. Bài học suốt đời của số 1 là tin vào chính mình mà vẫn biết lắng nghe.",
    strengths: ["Chủ động, dám bắt đầu", "Quyết đoán khi cần", "Có óc sáng kiến", "Không ngại trách nhiệm"],
    challenges: ["Nóng vội, muốn mọi thứ theo ý mình", "Khó nhờ giúp đỡ", "Dễ thấy cô đơn khi luôn đi trước"],
    work: "Hợp với vai trò tự chủ: khởi nghiệp, quản lý, dẫn dắt dự án, những việc cần người dám chịu trách nhiệm cuối cùng.",
    relationships: "Bạn trung thành và bảo vệ người thân. Quan hệ êm hơn khi bạn chừa chỗ cho người kia cùng quyết định.",
    growth: "Học cách làm việc nhóm mà không đánh mất bản sắc; sức mạnh thật sự là khi người khác muốn đi cùng bạn.",
  },
  2: {
    title: "Người kết nối",
    keywords: "Hợp tác, nhạy cảm, hòa giải",
    essence: "Số 2 là sự gắn kết. Bạn cảm nhận rất tinh những gì người khác chưa nói ra, giỏi tạo hòa khí và làm cầu nối. Thế mạnh của bạn nằm ở sự mềm mỏng, kiên nhẫn và tinh tế.",
    strengths: ["Lắng nghe, thấu cảm", "Khéo léo, ngoại giao", "Chu đáo với chi tiết", "Làm việc nhóm tốt"],
    challenges: ["Dễ tổn thương, nghĩ nhiều", "Ngại va chạm nên giữ trong lòng", "Phụ thuộc vào sự công nhận"],
    work: "Hợp với tư vấn, chăm sóc khách hàng, nhân sự, ngoại giao, nghệ thuật, các vai trò hỗ trợ và điều phối.",
    relationships: "Bạn coi trọng sự gần gũi và đồng điệu. Hãy nói rõ nhu cầu của mình thay vì chờ người khác tự hiểu.",
    growth: "Tin vào giá trị của mình mà không cần ai xác nhận; đặt ranh giới rõ ràng là một cách yêu thương.",
  },
  3: {
    title: "Người truyền cảm hứng",
    keywords: "Sáng tạo, biểu đạt, lạc quan",
    essence: "Số 3 là sự biểu đạt. Bạn có óc tưởng tượng phong phú, thích nói, viết, vẽ, kể chuyện và làm không khí vui lên. Niềm vui sống của bạn có sức lan tỏa.",
    strengths: ["Giao tiếp duyên dáng", "Giàu ý tưởng", "Lạc quan, hài hước", "Truyền cảm hứng cho người khác"],
    challenges: ["Dễ phân tán, bỏ dở", "Cảm xúc lên xuống", "Né tránh chuyện nặng nề"],
    work: "Hợp với truyền thông, viết lách, thiết kế, giảng dạy, nghệ thuật biểu diễn, marketing, những việc cần ý tưởng và lời nói.",
    relationships: "Bạn đem lại tiếng cười. Sự sâu sắc đến khi bạn dám chia sẻ cả những điều khó nói.",
    growth: "Chọn ít mục tiêu hơn và đi đến cùng; kỷ luật giúp tài năng của bạn thành sản phẩm.",
  },
  4: {
    title: "Người xây nền",
    keywords: "Kỷ luật, thực tế, bền bỉ",
    essence: "Số 4 là nền móng. Bạn tin vào kế hoạch, quy trình và sự chăm chỉ. Những gì bạn xây thường chắc chắn và lâu dài, vì bạn không bỏ qua bước nào.",
    strengths: ["Đáng tin cậy", "Tổ chức, ngăn nắp", "Kiên trì", "Trung thực, thẳng thắn"],
    challenges: ["Cứng nhắc khi kế hoạch thay đổi", "Làm việc quá sức", "Ngại rủi ro"],
    work: "Hợp với kỹ thuật, tài chính, kế toán, xây dựng, vận hành, quản lý dự án, những việc cần độ chính xác.",
    relationships: "Bạn thể hiện tình cảm bằng sự ổn định và việc làm cụ thể. Đôi khi chỉ cần dành thời gian vui chơi cùng nhau.",
    growth: "Cho phép mình linh hoạt; một kế hoạch tốt luôn có chỗ cho điều bất ngờ.",
  },
  5: {
    title: "Người tự do",
    keywords: "Trải nghiệm, linh hoạt, phiêu lưu",
    essence: "Số 5 là sự chuyển động. Bạn ham học hỏi bằng trải nghiệm: đi, thử, gặp gỡ. Bạn thích nghi nhanh và mang làn gió mới tới nơi mình đến.",
    strengths: ["Linh hoạt, nhanh nhạy", "Tò mò, ham khám phá", "Giao tiếp rộng", "Dám thay đổi"],
    challenges: ["Dễ chán, khó cam kết lâu", "Bốc đồng", "Sợ bị ràng buộc"],
    work: "Hợp với kinh doanh, bán hàng, du lịch, báo chí, sự kiện, công nghệ, những môi trường thay đổi liên tục.",
    relationships: "Bạn cần người đồng hành tôn trọng không gian riêng. Tự do và gắn bó có thể đi cùng nhau.",
    growth: "Tự do thật sự đến từ kỷ luật bên trong; chọn điều đáng để cam kết.",
  },
  6: {
    title: "Người chăm sóc",
    keywords: "Trách nhiệm, yêu thương, hài hòa",
    essence: "Số 6 là mái nhà. Bạn sống có trách nhiệm với gia đình và cộng đồng, có óc thẩm mỹ và mong mọi thứ hài hòa. Người khác thường tìm đến bạn khi cần chỗ dựa.",
    strengths: ["Tận tâm, chu đáo", "Có trách nhiệm", "Có gu thẩm mỹ", "Biết chữa lành, xoa dịu"],
    challenges: ["Ôm việc của người khác", "Cầu toàn", "Khó nói không"],
    work: "Hợp với giáo dục, chăm sóc, tư vấn, thiết kế nội thất, nghệ thuật, dịch vụ cộng đồng.",
    relationships: "Bạn yêu thương bằng sự chăm lo. Để người khác tự lớn lên cũng là một cách quan tâm.",
    growth: "Chăm sóc bản thân trước để có sức chăm sóc người khác; không cần hoàn hảo mới đáng được yêu.",
  },
  7: {
    title: "Người tìm hiểu",
    keywords: "Chiều sâu, phân tích, nội tâm",
    essence: "Số 7 là câu hỏi. Bạn muốn hiểu tận gốc rễ mọi thứ, thích suy ngẫm, nghiên cứu và có trực giác tốt. Bạn cần khoảng lặng để nạp năng lượng.",
    strengths: ["Tư duy sắc bén", "Quan sát kỹ", "Độc lập trong suy nghĩ", "Có trực giác"],
    challenges: ["Khép kín, khó chia sẻ", "Hoài nghi", "Cầu toàn với tri thức"],
    work: "Hợp với nghiên cứu, phân tích, công nghệ, khoa học, viết, tâm lý, những việc cần chiều sâu chuyên môn.",
    relationships: "Bạn chọn ít bạn nhưng sâu. Hãy để người thân biết bạn đang nghĩ gì.",
    growth: "Tin vào điều không cần chứng minh hết; mở lòng giúp tri thức của bạn có hơi ấm.",
  },
  8: {
    title: "Người tổ chức",
    keywords: "Bản lĩnh, quản trị, thành tựu",
    essence: "Số 8 là sức mạnh vật chất và tổ chức. Bạn có tham vọng, giỏi quản lý nguồn lực và đặt mục tiêu lớn. Bài học của số 8 là dùng quyền lực một cách công bằng.",
    strengths: ["Quyết đoán", "Giỏi quản lý, điều hành", "Chịu áp lực tốt", "Thực tế, hướng kết quả"],
    challenges: ["Đặt nặng thành tích", "Kiểm soát quá mức", "Khó cân bằng công việc và đời sống"],
    work: "Hợp với quản trị, tài chính, kinh doanh, luật, bất động sản, những vai trò ra quyết định lớn.",
    relationships: "Bạn che chở và lo liệu cho người thân. Sự gần gũi đến khi bạn cho phép mình mềm mỏng.",
    growth: "Thành công bền khi đi cùng giá trị; hãy đo bằng cả những điều không đếm được.",
  },
  9: {
    title: "Người nhân ái",
    keywords: "Bao dung, lý tưởng, cống hiến",
    essence: "Số 9 là sự hoàn tất. Bạn có tầm nhìn rộng, giàu lòng trắc ẩn và muốn đóng góp cho điều lớn hơn bản thân. Bạn hiểu được nhiều kiểu người.",
    strengths: ["Bao dung, rộng lượng", "Lý tưởng sống rõ", "Sáng tạo, nghệ thuật", "Truyền cảm hứng"],
    challenges: ["Khó buông bỏ quá khứ", "Hy sinh quá mức", "Thất vọng khi thực tế không như lý tưởng"],
    work: "Hợp với giáo dục, nghệ thuật, hoạt động xã hội, y tế cộng đồng, những nghề phục vụ con người.",
    relationships: "Bạn cho đi nhiều. Học cách nhận lại cũng quan trọng như cho đi.",
    growth: "Buông những gì đã xong để đón điều mới; lòng tốt cần đi cùng sự tỉnh táo.",
  },
  11: {
    title: "Người khai sáng (số chủ đạo 11)",
    keywords: "Trực giác, cảm hứng, nhạy cảm cao",
    essence: "Số 11 mang năng lượng của số 2 nhân lên: trực giác mạnh, nhạy cảm sâu, khả năng truyền cảm hứng tinh thần. Đi kèm là áp lực nội tâm lớn. Nhiều người số 11 sống theo hướng số 2 cho tới khi đủ vững để dùng hết khả năng của mình.",
    strengths: ["Trực giác nhạy bén", "Truyền cảm hứng", "Có tầm nhìn", "Thấu hiểu người khác"],
    challenges: ["Dễ căng thẳng, lo âu", "Tự đòi hỏi quá cao", "Dao động giữa lý tưởng và thực tế"],
    work: "Hợp với giảng dạy, tư vấn, nghệ thuật, viết, những vai trò dẫn dắt tinh thần và kết nối con người.",
    relationships: "Bạn cần người hiểu sự nhạy cảm của mình. Sự bình yên trong quan hệ giúp bạn tỏa sáng.",
    growth: "Chăm sóc nhịp sống, nghỉ ngơi đủ; trực giác của bạn rõ nhất khi tâm trí lắng lại.",
  },
  22: {
    title: "Người kiến tạo (số chủ đạo 22)",
    keywords: "Tầm nhìn lớn, thực thi, xây dựng",
    essence: "Số 22 kết hợp trực giác của 11 với sự thực tế của 4: khả năng biến tầm nhìn lớn thành hiện thực. Đây là con số của người xây dựng hệ thống, tổ chức, công trình. Áp lực đi kèm cũng lớn tương xứng.",
    strengths: ["Tầm nhìn dài hạn", "Tổ chức giỏi", "Thực tế mà có lý tưởng", "Bền bỉ"],
    challenges: ["Áp lực phải làm việc lớn", "Kiểm soát chặt", "Dễ quá tải"],
    work: "Hợp với quản trị tổ chức, kiến trúc, kỹ thuật, chính sách, khởi nghiệp quy mô lớn.",
    relationships: "Bạn cần người đồng hành chia sẻ tầm nhìn và cũng kéo bạn về đời sống thường ngày.",
    growth: "Chia nhỏ mục tiêu, tin người khác; công trình lớn nào cũng cần nhiều đôi tay.",
  },
  33: {
    title: "Người thầy (số chủ đạo 33)",
    keywords: "Yêu thương, chữa lành, dẫn dắt",
    essence: "Số 33 mang năng lượng của số 6 ở mức cao: lòng trắc ẩn lớn, mong muốn nâng đỡ và dạy dỗ. Đây là con số hiếm. Thách thức là không gánh hết nỗi đau của người khác lên vai mình.",
    strengths: ["Giàu lòng trắc ẩn", "Có khả năng chữa lành", "Truyền cảm hứng bằng việc làm", "Tận tụy"],
    challenges: ["Hy sinh quá mức", "Cầu toàn", "Mệt mỏi vì trách nhiệm"],
    work: "Hợp với giáo dục, tư vấn, chăm sóc, nghệ thuật, các hoạt động cộng đồng.",
    relationships: "Bạn yêu thương vô điều kiện. Học cách để người khác chăm sóc lại mình.",
    growth: "Yêu thương có ranh giới mới bền; bạn không cần cứu tất cả mọi người.",
  },
};

/** Đặc tính ngắn của từng con số, dùng cho Sứ mệnh, Linh hồn, Nhân cách và các số phụ. */
export const TRAITS: Record<number, { keyword: string; soul: string; expression: string; personality: string; birthday: string }> = {
  1: { keyword: "độc lập, khởi xướng", soul: "được tự quyết, tự khẳng định mình và đi con đường riêng", expression: "dẫn dắt, mở đầu, đưa ra sáng kiến", personality: "tự tin, quyết đoán, có phần mạnh mẽ", birthday: "khả năng tự lập và bắt đầu mọi việc" },
  2: { keyword: "hợp tác, tinh tế", soul: "được yêu thương, gắn bó và sống hài hòa với người khác", expression: "kết nối, hòa giải, hỗ trợ", personality: "dịu dàng, dễ gần, khiêm tốn", birthday: "sự tinh tế và khả năng làm việc cùng người khác" },
  3: { keyword: "sáng tạo, biểu đạt", soul: "được thể hiện bản thân và mang niềm vui đến mọi người", expression: "nói, viết, sáng tạo, truyền cảm hứng", personality: "vui vẻ, duyên dáng, cởi mở", birthday: "khiếu ăn nói và óc sáng tạo" },
  4: { keyword: "ổn định, kỷ luật", soul: "có nền tảng vững chắc, an toàn và trật tự", expression: "tổ chức, xây dựng, làm việc có hệ thống", personality: "đáng tin, nghiêm túc, chỉn chu", birthday: "sự chăm chỉ và đầu óc tổ chức" },
  5: { keyword: "tự do, trải nghiệm", soul: "được tự do khám phá, thay đổi và trải nghiệm", expression: "thích nghi, quảng bá, kết nối rộng", personality: "năng động, cuốn hút, linh hoạt", birthday: "sự linh hoạt và ham trải nghiệm" },
  6: { keyword: "trách nhiệm, yêu thương", soul: "được chăm lo cho gia đình và tạo ra một mái ấm hài hòa", expression: "chăm sóc, giáo dục, làm đẹp", personality: "ấm áp, chu đáo, đáng tin cậy", birthday: "tinh thần trách nhiệm và óc thẩm mỹ" },
  7: { keyword: "chiều sâu, phân tích", soul: "được hiểu thấu sự thật và có không gian riêng để suy ngẫm", expression: "nghiên cứu, phân tích, chuyên sâu", personality: "điềm tĩnh, kín đáo, sâu sắc", birthday: "khả năng phân tích và trực giác" },
  8: { keyword: "bản lĩnh, thành tựu", soul: "được thành công, tự chủ và có ảnh hưởng", expression: "quản lý, điều hành, đạt mục tiêu", personality: "mạnh mẽ, chuyên nghiệp, có uy", birthday: "óc quản lý và tinh thần hướng tới kết quả" },
  9: { keyword: "nhân ái, lý tưởng", soul: "được cống hiến cho điều có ý nghĩa với nhiều người", expression: "phục vụ, truyền cảm hứng, nghệ thuật", personality: "rộng lượng, bao dung, có phong thái", birthday: "lòng trắc ẩn và tầm nhìn rộng" },
  11: { keyword: "trực giác, cảm hứng", soul: "được sống theo lý tưởng tinh thần và truyền cảm hứng", expression: "khai sáng, dẫn dắt bằng tầm nhìn", personality: "nhạy cảm, cuốn hút, khác biệt", birthday: "trực giác mạnh và sức truyền cảm hứng" },
  22: { keyword: "kiến tạo, tầm nhìn", soul: "được xây dựng điều gì đó lớn lao và bền vững", expression: "biến tầm nhìn thành hệ thống thực tế", personality: "vững vàng, có tầm, đáng tin", birthday: "khả năng biến ý tưởng lớn thành việc cụ thể" },
  33: { keyword: "yêu thương, dẫn dắt", soul: "được nâng đỡ và chữa lành cho người khác", expression: "dạy dỗ, chăm sóc ở quy mô lớn", personality: "hiền hậu, bao dung, truyền cảm", birthday: "lòng yêu thương và khả năng nâng đỡ" },
};
