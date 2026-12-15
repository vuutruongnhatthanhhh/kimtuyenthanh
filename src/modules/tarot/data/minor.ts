/**
 * 56 lá Ẩn phụ (Minor Arcana): bốn bộ, mỗi bộ 14 lá. Ban biên soạn Kim Tuyền Thanh diễn đạt lại ý nghĩa phổ biến.
 * Mỗi lá: [từ khóa xuôi, từ khóa ngược, ý nghĩa xuôi, ý nghĩa ngược].
 */
export type SuitId = "gay" | "coc" | "kiem" | "tien";
export interface SuitText { id: SuitId; name: string; en: string; element: string; icon: string; domain: string; about: string; love: string; work: string }

export const SUITS: SuitText[] = [
  { id: "gay", name: "Gậy", en: "Wands", element: "Lửa", icon: "Flame", domain: "đam mê, hành động, sáng tạo, ý chí", about: "Bộ Gậy là lửa: nhiệt huyết, cảm hứng, những dự định và nguồn năng lượng thôi thúc bạn hành động.", love: "Trong tình cảm, Gậy nói về sự hấp dẫn, nhiệt tình và lửa của quan hệ.", work: "Trong công việc, Gậy nói về khởi xướng, tham vọng và động lực." },
  { id: "coc", name: "Cốc", en: "Cups", element: "Nước", icon: "Wine", domain: "cảm xúc, tình cảm, trực giác, quan hệ", about: "Bộ Cốc là nước: cảm xúc, tình yêu, tình bạn, trực giác và đời sống nội tâm.", love: "Cốc là bộ bài trực tiếp nhất về tình cảm: gắn kết, cảm xúc và sự thấu hiểu.", work: "Trong công việc, Cốc nói về sự hài lòng, tinh thần đồng đội và làm việc bằng cả trái tim." },
  { id: "kiem", name: "Kiếm", en: "Swords", element: "Khí", icon: "Sword", domain: "suy nghĩ, lời nói, sự thật, quyết định", about: "Bộ Kiếm là khí: lý trí, ngôn từ, sự thật và những quyết định. Kiếm sắc hai mặt: cắt được rối rắm nhưng cũng có thể làm đau.", love: "Trong tình cảm, Kiếm nói về giao tiếp, sự thẳng thắn và những suy nghĩ chưa nói ra.", work: "Trong công việc, Kiếm nói về phân tích, tranh luận, quyết định và áp lực tinh thần." },
  { id: "tien", name: "Tiền", en: "Pentacles", element: "Đất", icon: "Coins", domain: "vật chất, công việc, sức khỏe thể chất, sự bền vững", about: "Bộ Tiền là đất: công việc, tiền bạc, nhà cửa, cơ thể và những gì cụ thể, bền lâu.", love: "Trong tình cảm, Tiền nói về sự ổn định, cam kết thực tế và cùng nhau xây dựng.", work: "Tiền là bộ bài trực tiếp nhất về công việc, tài chính và kỹ năng thực tế." },
];

export const RANKS = [
  { id: "at", name: "Át", en: "Ace", theme: "hạt giống, khởi đầu thuần khiết" },
  { id: "2", name: "2", en: "Two", theme: "cân bằng, lựa chọn, đôi lứa" },
  { id: "3", name: "3", en: "Three", theme: "phát triển, hợp tác, kết quả đầu tiên" },
  { id: "4", name: "4", en: "Four", theme: "ổn định, nền tảng, nghỉ ngơi" },
  { id: "5", name: "5", en: "Five", theme: "xáo trộn, thử thách, mất mát" },
  { id: "6", name: "6", en: "Six", theme: "hài hòa, cho và nhận, vượt qua" },
  { id: "7", name: "7", en: "Seven", theme: "đánh giá, kiên trì, thử lòng" },
  { id: "8", name: "8", en: "Eight", theme: "chuyển động, rèn luyện, thay đổi" },
  { id: "9", name: "9", en: "Nine", theme: "gần hoàn thành, độ chín" },
  { id: "10", name: "10", en: "Ten", theme: "hoàn tất một chu kỳ, kết quả trọn vẹn" },
  { id: "tieu-dong", name: "Tiểu Đồng", en: "Page", theme: "người học, tin tức, sự tò mò" },
  { id: "hiep-si", name: "Hiệp Sĩ", en: "Knight", theme: "hành động, theo đuổi, chuyển động" },
  { id: "nu-hoang", name: "Nữ Hoàng", en: "Queen", theme: "làm chủ từ bên trong, nuôi dưỡng" },
  { id: "vua", name: "Vua", en: "King", theme: "làm chủ ra bên ngoài, dẫn dắt" },
] as const;

type Entry = [up: string, rev: string, upright: string, reversed: string];

export const MINOR: Record<SuitId, Entry[]> = {
  gay: [
    ["Cảm hứng, khởi đầu, tiềm năng", "Trì hoãn, thiếu động lực", "Một tia lửa cảm hứng mới: ý tưởng, dự án hay đam mê đang chờ bạn châm ngòi.", "Ý tưởng có nhưng chưa được bắt đầu, hoặc lửa đang yếu đi. Tìm lại lý do khiến bạn hào hứng."],
    ["Lập kế hoạch, tầm nhìn, quyết định hướng đi", "Sợ điều chưa biết, kế hoạch mơ hồ", "Bạn đứng nhìn xa, cân nhắc nên đi đâu tiếp. Thời điểm lên kế hoạch dài hạn.", "Bạn ngại rời vùng quen thuộc hoặc kế hoạch chưa rõ. Chọn một bước cụ thể đầu tiên."],
    ["Mở rộng, nhìn xa, chờ kết quả", "Chậm trễ, trở ngại bất ngờ", "Những gì đã gieo bắt đầu có kết quả; tầm nhìn của bạn đang mở rộng.", "Kết quả đến chậm hơn mong đợi. Kiên nhẫn và điều chỉnh kế hoạch."],
    ["Ăn mừng, mái ấm, cột mốc", "Bất ổn ở nhà, thiếu sự hòa hợp", "Một cột mốc đáng ăn mừng, cảm giác ấm áp, được chào đón.", "Không khí chung chưa hòa thuận, hoặc niềm vui bị trì hoãn. Tìm lại điểm chung."],
    ["Cạnh tranh, bất đồng, va chạm", "Tránh xung đột, căng thẳng ngầm", "Nhiều ý kiến va chạm nhau. Đây có thể là cạnh tranh lành mạnh giúp mọi người giỏi hơn.", "Bạn né tranh luận nhưng căng thẳng vẫn âm ỉ. Nói ra một cách bình tĩnh."],
    ["Được ghi nhận, thành công, tự tin", "Tự cao, sợ thất bại", "Thành quả được công nhận; bạn có quyền tự hào về nỗ lực của mình.", "Khen chê bên ngoài đang ảnh hưởng quá nhiều đến bạn. Ghi nhận bản thân từ bên trong."],
    ["Giữ vững lập trường, bảo vệ", "Mệt mỏi, muốn buông", "Bạn đang phải bảo vệ quan điểm hay vị trí của mình. Đứng vững là đúng.", "Bạn kiệt sức vì phải phòng thủ liên tục. Chọn trận nào đáng đánh."],
    ["Tốc độ, tin tức, tiến triển nhanh", "Chậm lại, vội vàng sai hướng", "Mọi thứ chuyển động nhanh; tin tức đến, việc tiến triển. Nắm bắt nhịp này.", "Vội quá dễ sai, hoặc mọi thứ đột ngột chững lại. Kiểm tra hướng đi."],
    ["Bền bỉ, kiên cường, gần đích", "Kiệt sức, phòng thủ quá mức", "Bạn đã đi gần hết chặng đường. Một chút bền bỉ nữa.", "Bạn quá mệt và nghi ngờ mọi thứ. Nhờ giúp đỡ không phải là yếu đuối."],
    ["Gánh nặng, trách nhiệm, quá tải", "Buông bớt, chia sẻ việc", "Bạn đang ôm quá nhiều. Việc gì cũng tự làm sẽ khiến bạn không nhìn thấy đường.", "Bạn bắt đầu đặt bớt gánh xuống. Phân việc, nói không với điều không cần."],
    ["Nhiệt tình, khám phá, tin vui", "Thiếu định hướng, hứng nhất thời", "Một tin tức hoặc ý tưởng mới khơi dậy sự hào hứng. Tinh thần ham học là điểm mạnh.", "Hứng thú đến nhanh rồi đi. Chọn một điều và theo đến cùng."],
    ["Hành động, phiêu lưu, nhiệt huyết", "Bốc đồng, nóng vội", "Năng lượng dồi dào, sẵn sàng lao vào cuộc phiêu lưu mới.", "Hăng quá thành liều. Hít thở trước khi hành động."],
    ["Tự tin, ấm áp, quyết đoán", "Ghen tị, thiếu tự tin", "Bạn tỏa sáng bằng sự tự tin và ấm áp, truyền cảm hứng cho người xung quanh.", "Bạn đang so sánh mình với người khác. Quay lại với điều bạn giỏi."],
    ["Lãnh đạo, tầm nhìn, dám làm", "Độc đoán, kỳ vọng quá cao", "Người dẫn dắt có tầm nhìn: bạn có khả năng kéo mọi người theo một mục tiêu lớn.", "Cẩn thận đừng áp đặt; lắng nghe giúp tầm nhìn thành hiện thực."],
  ],
  coc: [
    ["Tình cảm mới, cảm xúc tràn đầy", "Cảm xúc dồn nén, khép lòng", "Một nguồn cảm xúc mới đang tràn ra: tình yêu, sự cảm thông, niềm vui sáng tạo.", "Cảm xúc bị nén lại. Cho phép mình cảm nhận và bày tỏ."],
    ["Gắn kết, đồng điệu, hợp tác", "Mất cân bằng, hiểu lầm", "Sự gắn kết hai chiều: tình yêu, tình bạn hay cộng sự cùng nhịp.", "Có sự vênh nhau trong quan hệ. Trò chuyện để tìm lại điểm chung."],
    ["Tình bạn, ăn mừng, cộng đồng", "Xa cách, vui quá đà", "Niềm vui bên bạn bè, những dịp tụ họp và chia sẻ.", "Bạn thấy lạc lõng giữa đám đông, hoặc vui chơi lấn át việc khác."],
    ["Thờ ơ, tự vấn, bỏ lỡ", "Tỉnh ra, đón nhận cơ hội", "Bạn đang chán và chưa nhìn thấy điều tốt trước mắt. Mở mắt ra một chút.", "Bạn bắt đầu thoát khỏi sự uể oải và sẵn lòng đón điều mới."],
    ["Tiếc nuối, mất mát, buồn", "Chấp nhận, hồi phục", "Bạn đang tiếc điều đã qua. Nhưng vẫn còn những chiếc cốc đứng vững phía sau.", "Nỗi buồn đang lắng xuống; bạn bắt đầu nhìn về phía trước."],
    ["Kỷ niệm, hồn nhiên, tử tế", "Mắc kẹt trong quá khứ", "Kỷ niệm đẹp, sự tử tế giản dị, cảm giác trở về tuổi thơ.", "Bạn nhìn quá khứ qua lăng kính màu hồng. Sống cho hiện tại."],
    ["Lựa chọn, mơ mộng, ảo tưởng", "Tỉnh táo, rõ ràng", "Quá nhiều lựa chọn và giấc mơ. Không phải cái nào cũng thật.", "Bạn bắt đầu nhìn rõ đâu là điều thật sự quan trọng."],
    ["Rời đi, tìm ý nghĩa sâu hơn", "Sợ rời bỏ, chần chừ", "Bạn đang rời bỏ điều không còn nuôi dưỡng mình để đi tìm điều sâu sắc hơn.", "Bạn biết cần đi nhưng chưa dám. Hoặc rời đi chỉ để trốn tránh."],
    ["Mãn nguyện, ước mơ thành", "Thỏa mãn bề ngoài, tham", "Lá bài “điều ước”: cảm giác mãn nguyện với những gì mình có.", "Niềm vui bề ngoài chưa chạm tới bên trong. Hỏi mình thật sự cần gì."],
    ["Hạnh phúc trọn vẹn, gia đình", "Bất hòa, kỳ vọng lệch", "Hạnh phúc gia đình, sự hòa hợp cảm xúc lâu dài.", "Kỳ vọng về hạnh phúc của mỗi người khác nhau. Cùng nhau vẽ lại bức tranh chung."],
    ["Nhạy cảm, sáng tạo, tin nhắn tình cảm", "Non nớt cảm xúc, hờn dỗi", "Một tin vui về cảm xúc, ý tưởng sáng tạo, trực giác non trẻ.", "Cảm xúc đang chi phối hơi nhiều. Tập gọi tên cảm xúc trước khi phản ứng."],
    ["Lãng mạn, lời mời, theo đuổi trái tim", "Thất thường, hứa suông", "Người lãng mạn mang lời mời: theo đuổi điều trái tim mách bảo.", "Lời hứa đẹp nhưng chưa đi kèm hành động. Quan sát việc làm."],
    ["Thấu cảm, dịu dàng, trực giác", "Kiệt sức vì gánh cảm xúc người khác", "Bạn có khả năng lắng nghe và nâng đỡ người khác bằng lòng trắc ẩn.", "Bạn ôm cảm xúc của mọi người mà quên mình. Đặt ranh giới."],
    ["Điềm tĩnh, cân bằng cảm xúc, bao dung", "Kìm nén, thao túng cảm xúc", "Người làm chủ cảm xúc: bình tĩnh, khôn ngoan và bao dung.", "Bình tĩnh bề ngoài nhưng dồn nén bên trong. Cho phép mình thật hơn."],
  ],
  kiem: [
    ["Sự thật, rõ ràng, ý tưởng đột phá", "Rối rắm, hiểu sai", "Một ý tưởng sắc bén hoặc sự thật rõ ràng cắt xuyên qua mơ hồ.", "Suy nghĩ đang rối. Tạm dừng để sắp xếp lại."],
    ["Do dự, bế tắc, né tránh", "Thông tin mới, đưa ra quyết định", "Bạn đang bịt mắt để không phải chọn. Nhưng không chọn cũng là một lựa chọn.", "Thông tin mới giúp bạn thoát thế kẹt. Đến lúc quyết."],
    ["Tổn thương, buồn đau, sự thật khó nghe", "Hồi phục, tha thứ", "Một nỗi đau cần được thừa nhận. Khóc cũng là cách chữa lành.", "Vết thương đang lành dần. Buông bỏ những suy nghĩ khiến nỗi đau kéo dài."],
    ["Nghỉ ngơi, hồi sức, tĩnh dưỡng", "Bồn chồn, kiệt sức", "Cơ thể và tâm trí cần nghỉ. Lùi lại một chút để hồi sức.", "Bạn đã quá mệt mà vẫn chưa chịu nghỉ. Ưu tiên giấc ngủ."],
    ["Xung đột, thắng thua, cái giá", "Hòa giải, bỏ qua", "Thắng một cuộc tranh cãi nhưng có thể mất điều khác. Có đáng không?", "Bạn sẵn lòng làm hòa và cho qua. Một lựa chọn khôn ngoan."],
    ["Chuyển tiếp, rời xa sóng gió", "Mắc kẹt, chưa thể đi", "Bạn đang rời khỏi vùng nước động để tới nơi yên hơn.", "Bạn muốn đi nhưng còn vướng. Giải quyết việc dang dở trước."],
    ["Mưu lược, đi đường riêng, cẩn trọng", "Thú nhận, minh bạch", "Có thể cần một chiến thuật khéo léo, nhưng cẩn thận đừng đánh mất sự thẳng thắn.", "Điều giấu kín cần được nói ra; minh bạch giúp bạn nhẹ lòng."],
    ["Tự giới hạn, cảm giác mắc kẹt", "Thoát ra, nhìn thấy lối", "Bạn thấy bị mắc kẹt, nhưng phần lớn dây trói nằm trong suy nghĩ. Lối ra gần hơn bạn tưởng.", "Bạn bắt đầu tháo bỏ những niềm tin giới hạn mình."],
    ["Lo âu, mất ngủ, nghĩ quá nhiều", "Bình tâm lại, chia sẻ nỗi lo", "Những lo lắng ban đêm phóng to mọi thứ. Viết ra, nói ra để nhìn rõ chúng.", "Nỗi lo đang dịu đi. Tìm người tin cậy để chia sẻ."],
    ["Chạm đáy, kết thúc đau đớn", "Hồi phục, bắt đầu lại", "Một chương khó khăn đã đến điểm cuối. Từ đáy chỉ có thể đi lên; bình minh đang ló.", "Bạn đang đứng dậy sau khó khăn. Chậm mà chắc."],
    ["Tò mò, quan sát, tìm hiểu", "Nói nhiều, thiếu suy xét", "Tinh thần ham học, thích hỏi, quan sát kỹ trước khi nói.", "Lời nói đi trước suy nghĩ. Cẩn thận với tin đồn."],
    ["Quyết liệt, thẳng thắn, hành động nhanh", "Hấp tấp, lời nói sắc quá", "Lao thẳng tới mục tiêu với lý lẽ sắc bén.", "Nhanh quá dễ làm người khác tổn thương. Chậm lại, chọn lời."],
    ["Sáng suốt, độc lập, thẳng thắn", "Lạnh lùng, cay nghiệt", "Người phụ nữ của lý trí: nhìn rõ sự thật, nói thẳng mà công bằng.", "Sự thẳng thắn đang thành gay gắt. Thêm một chút ấm áp."],
    ["Lý trí, công bằng, uy tín", "Lạm quyền, cứng nhắc", "Người dẫn dắt bằng lý lẽ và sự công minh. Quyết định dựa trên sự thật.", "Lý trí mà thiếu cảm thông dễ thành độc đoán."],
  ],
  tien: [
    ["Cơ hội vật chất, khởi đầu vững", "Cơ hội bị bỏ lỡ, thiếu kế hoạch", "Một cơ hội cụ thể: công việc, thu nhập, dự án có thể phát triển bền vững.", "Cơ hội có nhưng thiếu kế hoạch để nắm. Chuẩn bị kỹ hơn."],
    ["Cân đối, xoay xở, linh hoạt", "Quá tải, mất cân bằng", "Bạn đang tung hứng nhiều việc cùng lúc và vẫn giữ được nhịp.", "Quá nhiều việc khiến bạn chao đảo. Bỏ bớt một quả bóng."],
    ["Hợp tác, tay nghề, làm việc nhóm", "Thiếu phối hợp, làm qua loa", "Kỹ năng được ghi nhận; làm việc nhóm cho ra sản phẩm tốt.", "Nhóm chưa ăn ý hoặc chất lượng chưa tới. Rà lại vai trò từng người."],
    ["Giữ gìn, tiết kiệm, an toàn", "Bám víu, keo kiệt hoặc chi tiêu quá tay", "Bạn đang giữ chặt những gì có để thấy an toàn. Tiết kiệm là tốt.", "Giữ quá chặt khiến bạn khép kín; hoặc ngược lại, chi tiêu đang vượt kiểm soát."],
    ["Khó khăn, thiếu thốn, cảm giác bị bỏ rơi", "Hồi phục, tìm được giúp đỡ", "Một giai đoạn eo hẹp. Nhưng sự giúp đỡ thường ở gần hơn bạn nghĩ; đừng ngại tìm.", "Khó khăn đang qua đi; bạn tìm được chỗ dựa."],
    ["Cho và nhận, hào phóng, chia sẻ", "Mất cân bằng cho nhận, có điều kiện", "Sự hào phóng: bạn đang ở vị trí giúp người khác hoặc được giúp.", "Cho và nhận chưa cân bằng, hoặc sự giúp đỡ đi kèm điều kiện."],
    ["Kiên nhẫn, đầu tư dài hạn, chờ thu hoạch", "Sốt ruột, nghi ngờ công sức", "Bạn đã gieo trồng; giờ là lúc kiên nhẫn chờ quả chín.", "Sốt ruột vì kết quả chậm. Xem lại cách làm thay vì bỏ cuộc."],
    ["Rèn luyện, tỉ mỉ, làm chủ tay nghề", "Cầu toàn, nhàm chán", "Chăm chỉ rèn tay nghề từng chút một. Công phu này sẽ được đền đáp.", "Lặp lại mà không còn hứng thú, hoặc cầu toàn quá mức."],
    ["Tự chủ, sung túc, thưởng thức thành quả", "Phụ thuộc, khoe khoang", "Bạn tự đứng vững và tận hưởng thành quả công sức của mình.", "Sự sung túc bề ngoài nhưng thiếu tự chủ bên trong."],
    ["Bền vững, gia đình, di sản", "Bất ổn tài chính gia đình", "Sự sung túc lâu dài, nền tảng gia đình vững, những gì để lại cho thế hệ sau.", "Có bất đồng về tiền bạc hay tài sản chung. Bàn bạc minh bạch."],
    ["Ham học, kế hoạch thực tế, cơ hội mới", "Thiếu tập trung, chần chừ", "Người học chăm chỉ, chuẩn bị cho một cơ hội học tập hay công việc mới.", "Có kế hoạch nhưng chưa bắt tay. Bắt đầu nhỏ."],
    ["Chăm chỉ, đáng tin, đều đặn", "Trì trệ, cứng nhắc", "Từng bước chắc chắn, làm đến nơi đến chốn.", "Đều đặn đến mức trì trệ. Thêm một chút đổi mới."],
    ["Chu đáo, thực tế, nuôi dưỡng", "Ôm đồm, bỏ bê bản thân", "Người chăm lo đời sống thực tế: tổ ấm, tài chính, sức khỏe, đều chu toàn.", "Lo cho mọi người mà quên mình. Cân bằng lại."],
    ["Thành đạt, vững vàng, quản lý giỏi", "Thực dụng, cứng nhắc vì tiền", "Người xây dựng sự nghiệp vững chắc, quản lý tài sản khôn ngoan.", "Coi trọng vật chất quá mức. Nhớ lại vì sao bạn bắt đầu."],
  ],
};
