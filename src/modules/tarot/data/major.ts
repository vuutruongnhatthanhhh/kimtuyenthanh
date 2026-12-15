/**
 * 22 lá Ẩn chính (Major Arcana). Ban biên soạn Kim Tuyền Thanh diễn đạt lại ý nghĩa phổ biến trong truyền thống tarot hiện đại;
 * dùng như gợi ý để tự đặt câu hỏi, không phải lời tiên đoán.
 */
export interface MajorText {
  slug: string;
  name: string;
  en: string;
  icon: string;
  up: string;
  rev: string;
  upright: string;
  reversed: string;
  love: string;
  work: string;
  advice: string;
}

export const MAJOR: MajorText[] = [
  {
    slug: "ke-kho", name: "Kẻ Khờ", en: "The Fool", icon: "Footprints",
    up: "Khởi đầu, hồn nhiên, tự do, dám bước", rev: "Liều lĩnh, chần chừ, thiếu chuẩn bị",
    upright: "Một bước chân vào điều chưa biết với trái tim nhẹ tênh. Kẻ Khờ mời bạn bắt đầu điều mới mà không cần biết hết đường đi, tin vào sự tò mò và tinh thần ham học của mình.",
    reversed: "Hoặc bạn đang lao vào mà chưa nhìn kỹ, hoặc ngược lại, nỗi sợ khiến bạn đứng mãi ở mép vực. Cân nhắc một chút, rồi vẫn dám bước.",
    love: "Một khởi đầu tươi mới, hoặc làm mới cách hai người ở bên nhau bằng sự hồn nhiên.",
    work: "Thời điểm thử hướng đi mới, học kỹ năng mới, nhận dự án chưa từng làm.",
    advice: "Đi nhẹ, mang theo sự tò mò, và chấp nhận rằng mình chưa cần biết mọi thứ.",
  },
  {
    slug: "nha-ao-thuat", name: "Nhà Ảo Thuật", en: "The Magician", icon: "Wand",
    up: "Hành động, kỹ năng, ý chí, biến ý tưởng thành thật", rev: "Phân tán, thiếu tập trung, dùng tài không đúng chỗ",
    upright: "Bạn có đủ công cụ trong tay. Nhà Ảo Thuật nói về khả năng tập trung ý chí để biến ý tưởng thành việc cụ thể. Đây là lúc hành động, không chỉ nghĩ.",
    reversed: "Năng lực có, nhưng đang bị phân tán hoặc chưa được dùng đúng mục đích. Hãy chọn một việc và dồn sức vào đó.",
    love: "Chủ động bày tỏ, nói rõ điều mình muốn; giao tiếp là phép màu của quan hệ.",
    work: "Thuận lợi để trình bày ý tưởng, khởi động dự án, thể hiện kỹ năng.",
    advice: "Bắt tay vào làm với những gì bạn đang có.",
  },
  {
    slug: "nu-tu-te", name: "Nữ Tư Tế", en: "The High Priestess", icon: "BookOpen",
    up: "Trực giác, tĩnh lặng, hiểu biết bên trong, bí ẩn", rev: "Phớt lờ trực giác, bí mật, mất kết nối với mình",
    upright: "Câu trả lời không nằm ở tiếng ồn bên ngoài. Nữ Tư Tế mời bạn lắng lại, quan sát và tin vào cảm nhận sâu bên trong trước khi hành động.",
    reversed: "Bạn có thể đang nghe quá nhiều ý kiến người khác mà quên hỏi chính mình. Dành chút thời gian yên tĩnh.",
    love: "Có những điều chưa được nói ra; kiên nhẫn và lắng nghe nhiều hơn nói.",
    work: "Chưa phải lúc quyết; quan sát, tìm hiểu thêm thông tin.",
    advice: "Im lặng một chút để nghe tiếng nói bên trong.",
  },
  {
    slug: "hoang-hau", name: "Hoàng Hậu", en: "The Empress", icon: "Flower2",
    up: "Nuôi dưỡng, sung túc, sáng tạo, gần gũi thiên nhiên", rev: "Bỏ bê bản thân, phụ thuộc, sáng tạo bị nghẽn",
    upright: "Hoàng Hậu là mùa màng bội thu: chăm sóc, sáng tạo, tận hưởng vẻ đẹp đời sống. Điều bạn vun đắp đang lớn lên.",
    reversed: "Bạn chăm lo cho mọi người mà quên chính mình, hoặc mạch sáng tạo đang tắc. Hãy nuôi dưỡng bản thân trước.",
    love: "Ấm áp, quan tâm, gần gũi; nuôi dưỡng nhau bằng những điều nhỏ.",
    work: "Ý tưởng sáng tạo đơm hoa; môi trường làm việc dễ chịu giúp bạn phát huy.",
    advice: "Chăm sóc mình như chăm một khu vườn.",
  },
  {
    slug: "hoang-de", name: "Hoàng Đế", en: "The Emperor", icon: "Crown",
    up: "Cấu trúc, kỷ luật, lãnh đạo, ổn định", rev: "Cứng nhắc, kiểm soát, thiếu kỷ luật",
    upright: "Hoàng Đế mang đến trật tự: kế hoạch rõ, ranh giới rõ, trách nhiệm rõ. Đây là lúc xây nền vững bằng kỷ luật.",
    reversed: "Quá nhiều kiểm soát làm mọi thứ ngột ngạt, hoặc quá ít kỷ luật làm mọi thứ chệch hướng. Tìm điểm cân bằng.",
    love: "Sự ổn định và cam kết; cẩn thận đừng biến quan tâm thành kiểm soát.",
    work: "Lập kế hoạch, nhận vai trò dẫn dắt, sắp xếp lại quy trình.",
    advice: "Đặt khung rõ ràng, rồi giữ lời với chính mình.",
  },
  {
    slug: "giao-hoang", name: "Giáo Hoàng", en: "The Hierophant", icon: "Landmark",
    up: "Truyền thống, học hỏi, người thầy, giá trị chung", rev: "Phá khuôn, nghi ngờ quy tắc, tự tìm đường",
    upright: "Giáo Hoàng nói về kiến thức được truyền lại, những giá trị chung và người dẫn dắt. Học từ người đi trước sẽ giúp bạn.",
    reversed: "Bạn đang thấy quy tắc cũ không còn hợp. Không sao: hãy tìm con đường phù hợp với giá trị của chính mình.",
    love: "Cam kết, những giá trị chung, sự đồng thuận của gia đình.",
    work: "Học thêm, tìm người hướng dẫn, làm theo quy trình đã được kiểm chứng.",
    advice: "Hỏi người có kinh nghiệm trước khi tự mày mò.",
  },
  {
    slug: "tinh-nhan", name: "Tình Nhân", en: "The Lovers", icon: "Heart",
    up: "Gắn kết, lựa chọn theo giá trị, hòa hợp", rev: "Mất cân bằng, lựa chọn lệch giá trị, do dự",
    upright: "Tình Nhân không chỉ nói về tình yêu, mà về những lựa chọn xuất phát từ giá trị thật của bạn. Một sự gắn kết chân thành đang có mặt.",
    reversed: "Có độ vênh giữa điều bạn muốn và điều bạn đang làm, hoặc giữa hai người. Thành thật với mình là bước đầu.",
    love: "Hòa hợp, đồng điệu; hoặc một lựa chọn quan trọng trong quan hệ.",
    work: "Một lựa chọn cần dựa trên giá trị của bạn; hợp tác ăn ý.",
    advice: "Chọn điều phù hợp với con người bạn muốn trở thành.",
  },
  {
    slug: "co-xe", name: "Cỗ Xe", en: "The Chariot", icon: "Shield",
    up: "Quyết tâm, tiến lên, làm chủ, chiến thắng bản thân", rev: "Mất phương hướng, giằng co, thiếu kiểm soát",
    upright: "Cỗ Xe là ý chí đưa bạn tiến lên dù có những lực kéo ngược chiều. Tập trung vào đích đến, bạn sẽ đi được.",
    reversed: "Bạn có thể đang bị kéo về nhiều hướng. Dừng lại xác định lại đích, rồi mới đi tiếp.",
    love: "Cùng nhau vượt qua thử thách; đừng để cái tôi làm chệch hướng.",
    work: "Đẩy nhanh tiến độ, giữ kỷ luật, vượt qua cạnh tranh.",
    advice: "Cầm chắc dây cương và nhìn về phía trước.",
  },
  {
    slug: "suc-manh", name: "Sức Mạnh", en: "Strength", icon: "Flame",
    up: "Can đảm dịu dàng, kiên nhẫn, tự chủ", rev: "Tự nghi ngờ, mất bình tĩnh, kiệt sức",
    upright: "Sức mạnh thật không đến từ cơ bắp mà từ sự kiên nhẫn và lòng trắc ẩn. Bạn có thể thuần hóa cảm xúc mạnh bằng sự dịu dàng.",
    reversed: "Bạn đang nghi ngờ khả năng của mình hoặc đã quá mệt. Nghỉ ngơi cũng là một cách mạnh mẽ.",
    love: "Kiên nhẫn và bao dung giúp quan hệ vượt qua những lúc căng thẳng.",
    work: "Bền bỉ, mềm mỏng mà vững vàng trong các tình huống khó.",
    advice: "Đối xử với mình và người khác bằng sự dịu dàng kiên định.",
  },
  {
    slug: "an-si", name: "Ẩn Sĩ", en: "The Hermit", icon: "Lamp",
    up: "Nội tâm, tìm kiếm, tĩnh tại, soi sáng", rev: "Cô lập, trốn tránh, lạc lối",
    upright: "Ẩn Sĩ cầm đèn đi vào trong. Đây là lúc lùi lại khỏi ồn ào, suy ngẫm và tìm câu trả lời cho riêng mình.",
    reversed: "Ở một mình quá lâu có thể thành cô lập. Hoặc bạn đang né tránh việc nhìn vào bên trong. Tìm sự cân bằng.",
    love: "Cần khoảng không riêng; tôn trọng nhu cầu một mình của nhau.",
    work: "Thời gian nghiên cứu sâu, làm việc độc lập, đánh giá lại hướng đi.",
    advice: "Dành thời gian một mình để nghe rõ mình hơn.",
  },
  {
    slug: "banh-xe-so-phan", name: "Bánh Xe Số Phận", en: "Wheel of Fortune", icon: "ShipWheel",
    up: "Chu kỳ, thay đổi, cơ hội, bước ngoặt", rev: "Kháng cự thay đổi, giai đoạn chững lại",
    upright: "Bánh xe luôn quay: không có gì đứng yên. Một giai đoạn mới đang mở ra; hãy linh hoạt đón nhận.",
    reversed: "Mọi thứ có vẻ chậm hoặc đi xuống. Đây cũng là một phần của chu kỳ; tập trung vào những gì bạn kiểm soát được.",
    love: "Giai đoạn mới trong quan hệ; thay đổi mang đến cơ hội gần nhau hơn.",
    work: "Cơ hội bất ngờ; linh hoạt để nắm bắt.",
    advice: "Thuận theo nhịp đổi thay thay vì chống lại nó.",
  },
  {
    slug: "cong-ly", name: "Công Lý", en: "Justice", icon: "Scale",
    up: "Công bằng, trung thực, trách nhiệm, nhân quả", rev: "Thiếu khách quan, né trách nhiệm",
    upright: "Công Lý nhắc rằng mọi lựa chọn đều có hệ quả. Nhìn sự việc khách quan, trung thực và nhận phần trách nhiệm của mình.",
    reversed: "Có điều gì đó chưa công bằng, hoặc bạn đang không nhìn thẳng vào phần của mình. Thành thật sẽ gỡ được nút.",
    love: "Cân bằng cho và nhận; nói chuyện thẳng thắn, công bằng.",
    work: "Quyết định cần dựa trên dữ kiện; giấy tờ, thỏa thuận cần rõ ràng.",
    advice: "Cân nhắc kỹ, rồi hành động đúng với lương tâm.",
  },
  {
    slug: "nguoi-treo-nguoc", name: "Người Treo Ngược", en: "The Hanged Man", icon: "Hourglass",
    up: "Tạm dừng, buông bỏ, nhìn từ góc khác", rev: "Trì hoãn vô ích, hy sinh không cần thiết",
    upright: "Đôi khi phải dừng lại và nhìn thế giới lộn ngược mới thấy điều mới. Chấp nhận khoảng chờ này như một món quà.",
    reversed: "Bạn đang chờ đợi điều không đến, hoặc hy sinh mà không ai cần. Đến lúc quyết định rồi.",
    love: "Thay đổi góc nhìn về người kia; buông kỳ vọng cũ.",
    work: "Dự án tạm chững; dùng thời gian này để nhìn lại cách làm.",
    advice: "Thử nhìn vấn đề từ phía ngược lại.",
  },
  {
    slug: "su-chuyen-hoa", name: "Sự Chuyển Hóa (Death)", en: "Death", icon: "Sprout",
    up: "Kết thúc để bắt đầu, chuyển hóa, buông bỏ", rev: "Níu kéo cái cũ, sợ thay đổi",
    upright: "Lá bài này hầu như không bao giờ nói về cái chết theo nghĩa đen. Nó nói về một giai đoạn khép lại để cái mới nảy mầm, như lá rụng để cây ra chồi.",
    reversed: "Bạn đang giữ chặt điều đã hết thời. Buông ra sẽ nhẹ hơn bạn nghĩ.",
    love: "Một kiểu quan hệ cũ kết thúc để một kiểu mới, trưởng thành hơn, bắt đầu.",
    work: "Khép lại một vai trò hoặc cách làm cũ, mở ra hướng mới.",
    advice: "Để cái cũ đi, để chỗ cho cái mới.",
  },
  {
    slug: "tiet-do", name: "Tiết Độ", en: "Temperance", icon: "Droplets",
    up: "Cân bằng, điều độ, hòa trộn, kiên nhẫn", rev: "Thái quá, mất cân bằng, vội vàng",
    upright: "Tiết Độ là nghệ thuật pha trộn vừa đủ. Đi chậm, kết hợp những mặt đối lập, và tìm nhịp sống hài hòa.",
    reversed: "Có điều gì đó đang thái quá: làm quá nhiều, ăn ngủ thất thường, cảm xúc dồn nén. Điều chỉnh từng chút.",
    love: "Thỏa hiệp, nhường nhịn, cùng tìm nhịp chung.",
    work: "Phối hợp nhóm, dung hòa ý kiến, làm đều đặn.",
    advice: "Mọi thứ vừa đủ là đẹp.",
  },
  {
    slug: "ac-quy", name: "Ác Quỷ", en: "The Devil", icon: "Link",
    up: "Ràng buộc, cám dỗ, thói quen khó bỏ, bóng tối bên trong", rev: "Giải phóng, nhận ra xiềng xích, lấy lại quyền tự chủ",
    upright: "Ác Quỷ chỉ ra những sợi xích ta tự đeo: thói quen, nỗi sợ, sự phụ thuộc. Nhìn thẳng vào chúng là bước đầu để tháo ra; xích trong lá bài vốn lỏng.",
    reversed: "Bạn đang nhận ra điều trói buộc mình và bắt đầu thoát ra. Tiếp tục.",
    love: "Để ý những kiểu quan hệ dựa trên kiểm soát hay phụ thuộc; ham muốn mạnh mẽ.",
    work: "Đừng để áp lực hay tiền bạc khiến bạn làm trái giá trị của mình.",
    advice: "Gọi tên điều đang trói buộc bạn.",
  },
  {
    slug: "toa-thap", name: "Tòa Tháp", en: "The Tower", icon: "Zap",
    up: "Đổ vỡ đột ngột, sự thật lộ ra, thức tỉnh", rev: "Né tránh thay đổi cần thiết, đổ vỡ từ từ",
    upright: "Tòa Tháp là tia sét làm sụp những gì xây trên nền yếu. Lúc đầu khó chịu, nhưng nó dọn chỗ để xây lại vững hơn, thật hơn.",
    reversed: "Bạn biết điều gì đó cần thay đổi nhưng đang trì hoãn. Chủ động thay đổi sẽ đỡ chấn động hơn.",
    love: "Một sự thật cần được nói ra; vượt qua được thì quan hệ thật hơn.",
    work: "Kế hoạch phải xem lại từ gốc; cơ hội xây cái mới vững hơn.",
    advice: "Để cái không vững đổ xuống, rồi xây lại trên nền thật.",
  },
  {
    slug: "ngoi-sao", name: "Ngôi Sao", en: "The Star", icon: "Star",
    up: "Hy vọng, chữa lành, cảm hứng, bình an", rev: "Mất niềm tin, nản lòng, thiếu kết nối",
    upright: "Sau giông bão là bầu trời sao. Ngôi Sao mang hy vọng, sự chữa lành và niềm tin rằng mọi thứ sẽ ổn dần.",
    reversed: "Bạn đang mệt và mất niềm tin. Hãy bắt đầu lại từ những niềm vui nhỏ nhất.",
    love: "Chữa lành, cởi mở, tin tưởng trở lại.",
    work: "Cảm hứng mới, tầm nhìn dài hạn; làm điều có ý nghĩa với bạn.",
    advice: "Giữ một ngọn hy vọng nhỏ và chăm cho nó sáng.",
  },
  {
    slug: "mat-trang", name: "Mặt Trăng", en: "The Moon", icon: "Moon",
    up: "Mơ hồ, tiềm thức, trực giác, nỗi sợ", rev: "Sương mù tan dần, sự thật sáng tỏ",
    upright: "Dưới ánh trăng mọi thứ không rõ ràng. Có thể bạn đang lo lắng vì chưa đủ thông tin. Đi chậm, tin trực giác nhưng kiểm lại điều mình sợ.",
    reversed: "Những lo âu đang dịu xuống; bạn bắt đầu nhìn rõ điều trước đây mơ hồ.",
    love: "Có điều chưa rõ hoặc chưa nói ra; tránh suy diễn, hãy hỏi thẳng.",
    work: "Thông tin chưa đầy đủ; đừng vội ký kết hay quyết định lớn.",
    advice: "Phân biệt điều bạn biết với điều bạn sợ.",
  },
  {
    slug: "mat-troi", name: "Mặt Trời", en: "The Sun", icon: "Sun",
    up: "Niềm vui, thành công, rõ ràng, sức sống", rev: "Niềm vui bị che khuất, lạc quan quá mức",
    upright: "Lá bài sáng nhất bộ: niềm vui, sự ấm áp, thành công và rõ ràng. Hãy để mình được vui và được thấy.",
    reversed: "Niềm vui vẫn ở đó, chỉ hơi bị mây che. Hoặc bạn đang kỳ vọng quá mức; giữ chân trên đất.",
    love: "Ấm áp, vui vẻ, cởi mở với nhau.",
    work: "Được ghi nhận, kết quả tốt, năng lượng dồi dào.",
    advice: "Cho phép mình vui với những gì đang có.",
  },
  {
    slug: "phan-xet", name: "Phán Xét", en: "Judgement", icon: "BellRing",
    up: "Thức tỉnh, nhìn lại, tiếng gọi, tha thứ", rev: "Tự phán xét khắt khe, bỏ lỡ tiếng gọi",
    upright: "Một tiếng chuông gọi bạn nhìn lại hành trình, rút bài học và bước sang chương mới với sự rõ ràng hơn.",
    reversed: "Bạn có thể đang tự trách quá nhiều. Tha thứ cho mình để đi tiếp.",
    love: "Nhìn lại, tha thứ, làm mới cam kết.",
    work: "Đánh giá lại sự nghiệp; có thể bạn đang được gọi về một hướng đi đúng hơn.",
    advice: "Rút bài học, rồi thả quá khứ đi.",
  },
  {
    slug: "the-gioi", name: "Thế Giới", en: "The World", icon: "Globe",
    up: "Hoàn thành, trọn vẹn, hội nhập, thành tựu", rev: "Chưa trọn, thiếu một bước cuối",
    upright: "Một vòng đã khép lại trọn vẹn. Thế Giới là cảm giác hoàn thành, hòa hợp và sẵn sàng cho chu kỳ tiếp theo.",
    reversed: "Còn một chút nữa thôi. Hoàn tất những việc dang dở trước khi bắt đầu điều mới.",
    love: "Hòa hợp, trọn vẹn, cảm giác ở đúng chỗ.",
    work: "Hoàn thành dự án, đạt mục tiêu, mở rộng ra thế giới rộng hơn.",
    advice: "Ăn mừng điều đã làm được.",
  },
];

export const ROMAN = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI"];
