/**
 * Nội dung chung của năm Đinh Mùi 2027, ai cũng đọc được không cần lá số. Ban biên soạn Kim Tuyền Thanh diễn đạt lại
 * theo quan niệm phổ biến; mọi câu là xu hướng gợi ý, không phải lời tiên đoán.
 */
export const YEAR_2027 = {
  year: 2027,
  label: "Đinh Mùi",
  /** Năm Bát Tự và lịch tiết khí đổi tại Lập Xuân. */
  switchNote: "Theo Bát Tự, năm Đinh Mùi bắt đầu từ Lập Xuân (khoảng 4/2/2027), không phải từ mùng một Tết. Người sinh trước Lập Xuân vẫn tính theo năm trước.",
  headline: "Lửa đèn ấm, đất giữa hạ: một năm chín dần",
  intro: [
    "Đinh là lửa của ngọn đèn, của bếp nhà: nhỏ, bền và soi sáng những việc tinh tế hơn là đốt bùng cả cánh đồng. Mùi là đất khô ấm của tháng giữa hạ, bên trong còn giữ Đinh hỏa, Ất mộc và Kỷ thổ. Hỏa sinh Thổ, nên năm 2027 mang khí “ấm và chín”: hợp để nuôi dưỡng, hoàn thiện và bồi đắp hơn là phá cũ dựng mới ồ ạt.",
    "Nạp âm của năm là Thiên Hà Thủy, nước trên trời. Cái tên nhắc một điều thực tế: nước ở trên cao thì chưa tưới được cây, phải có mây tụ đủ rồi mưa mới xuống. Nói cách khác, việc bạn gieo từ những năm trước nhiều khả năng bắt đầu cho thấy kết quả, còn việc mới nên được gieo từng bước nhỏ và kiên nhẫn.",
    "Đây là cách đọc theo truyền thống, mang tính tham khảo. Mỗi người có lá số khác nhau nên cùng một năm có thể là năm thuận với người này và là năm nhiều áp lực với người khác. Phần dưới đây là bức tranh chung; phần dành riêng cho bạn nằm ở trang kết quả.",
  ],
  themes: [
    { title: "Công việc: tay nghề và chi tiết được trọng", text: "Hỏa nhỏ mà bền nên những nghề cần sự tỉ mỉ, chăm sóc, chuyên môn và dịch vụ có nhiều chỗ để tỏa sáng. Người làm đều tay, giữ lời, giữ chất lượng sẽ được ghi nhận hơn người chỉ ồn ào." },
    { title: "Tiền bạc: có đà nhưng dễ rò rỉ", text: "Hỏa sinh Thổ là hình ảnh của việc sinh ra rồi giữ lại, nhưng chi nhỏ lặt vặt, chi theo cảm xúc và khoản “vui vẻ” cho người khác lại dễ làm đầy rồi hụt. Năm hợp để xây thói quen tiết kiệm có hệ thống hơn là săn cơ hội nhanh." },
    { title: "Quan hệ: ấm, gần gũi, cần lời nói thật", text: "Mùi là cung của sự chăm sóc, tình thân. Gia đình và bạn bè thân có xu hướng gắn kết hơn, nhưng Đinh hỏa nóng ở lời nói: những câu nói dễ làm nhau tổn thương vì mệt mỏi cũng nhiều hơn." },
    { title: "Sức khỏe: nóng trong, tiêu hóa, giấc ngủ", text: "Hỏa và Thổ cùng nhiều thường được nhắc tới với chuyện nóng trong, mất ngủ, tiêu hóa và áp lực. Đây là gợi ý lối sống chứ không phải chẩn đoán; có triệu chứng bất thường hãy đi khám." },
  ],
  taiTue: {
    intro: "Theo quan niệm dân gian, năm nay những tuổi sau thường được nhắc là có quan hệ với Thái Tuế (chi Mùi). Đó là những tuổi cần chủ động hơn trong kế hoạch và giữ sức, không phải điều chắc chắn xấu.",
    list: [
      ["Mùi", "Trị Thái Tuế (năm tuổi)"],
      ["Sửu", "Xung Thái Tuế, đồng thời nằm trong bộ hình Sửu, Tuất, Mùi"],
      ["Tuất", "Hình và phá Thái Tuế"],
      ["Tý", "Hại Thái Tuế"],
    ] as [string, string][],
    good: "Ngọ lục hợp với Mùi; Mão và Hợi cùng bộ tam hợp Hợi, Mão, Mùi nên thường được xem là có nhiều thuận lợi từ quan hệ và sự giúp đỡ.",
  },
  dos: ["Hoàn thiện những việc dang dở thay vì mở thêm quá nhiều việc mới", "Xây nếp tiết kiệm và quỹ dự phòng đều đặn", "Chăm sóc quan hệ gần gũi bằng hành động nhỏ, thường xuyên", "Giữ giờ ngủ, bữa ăn và vận động đều"],
  donts: ["Đầu tư chạy theo tin đồn hay lời hứa lãi nhanh", "Nói lời nặng khi mệt hoặc nóng giận", "Cố ép mọi việc nhanh vì cảm giác “năm nay phải thành”"],
};

/** Từng tuổi (chi năm sinh) trong năm 2027. Quan hệ với Mùi được tính từ bảng hợp xung, không viết tay. */
export const CON_GIAP_2027: Record<number, { animal: string; text: string }> = {
  0: { animal: "Tý", text: "Tý và Mùi hại nhau: những hao tổn nhỏ, hiểu lầm âm thầm và chuyện lặt vặt kéo dài là điều cần để ý. Người tuổi Tý nhanh nhạy, nắm thông tin tốt; hãy dùng thế mạnh đó để rà lại giao kèo, giữ minh bạch với người thân và đừng để chuyện nhỏ tích lại." },
  1: { animal: "Sửu", text: "Sửu xung Mùi và còn nằm trong bộ hình Sửu, Tuất, Mùi, nên năm dễ nhiều chuyển động: đổi chỗ ở, đổi việc, đổi kế hoạch, hoặc giấy tờ rắc rối. Người tuổi Sửu vốn bền bỉ; cách tốt nhất là chủ động thay đổi có kế hoạch, chuẩn bị tài chính dự phòng và giữ sức khỏe." },
  2: { animal: "Dần", text: "Dần không xung hợp trực tiếp với Mùi nên năm là nền trung tính: thuận nghịch tùy ở bạn. Người tuổi Dần có chí và dám làm, nhưng nóng vội. Năm hợp để chọn một mục tiêu dài hơi, làm cho đến nơi thay vì đổi hướng liên tục." },
  3: { animal: "Mão", text: "Mão cùng bộ tam hợp Hợi, Mão, Mùi, thường được xem là năm có người đồng hành: dễ gặp đối tác hợp ý, quan hệ rộng, sáng tạo có đất dùng. Người tuổi Mão nên mở rộng mạng lưới quen biết và nhận lời hợp tác có chọn lọc." },
  4: { animal: "Thìn", text: "Thìn không có quan hệ trực tiếp với Mùi, nên cơ hội đến chủ yếu từ nỗ lực của bạn. Năm hợp để củng cố nền tảng, hoàn thiện kế hoạch, học thêm kỹ năng. Tránh khởi động quá nhiều việc cùng lúc." },
  5: { animal: "Tỵ", text: "Tỵ thuộc Hỏa, Mùi là Thổ chứa Hỏa, nên về hành có sự tương sinh: bạn dễ cho đi nhiều hơn nhận. Hợp với những việc đào tạo, hướng dẫn, chăm sóc, làm chuyên môn; chỉ cần nhớ giữ phần cho mình, nhất là chuyện tiền bạc." },
  6: { animal: "Ngọ", text: "Ngọ và Mùi lục hợp, một trong những quan hệ đẹp trong Địa chi: dễ được người khác hỗ trợ, quan hệ gần gũi gắn kết, có duyên làm ăn hoặc tình cảm. Điểm cần cẩn thận là dễ dựa dẫm hoặc ngại thay đổi vì quá thoải mái." },
  7: { animal: "Mùi", text: "Mùi là năm tuổi (trị Thái Tuế). Theo quan niệm dân gian, đây là năm nhiều biến động nhưng cũng là dịp đổi mới. Cách đón thường được khuyên là chủ động thay đổi có kế hoạch, giữ sức khỏe, thận trọng với quyết định lớn và giữ lòng tin ở người thân." },
  8: { animal: "Thân", text: "Thân không xung hợp trực tiếp với Mùi. Năm trung tính, hợp với việc cần linh hoạt, ứng biến, giao thương và học hỏi. Người tuổi Thân nên đặt mục tiêu rõ để sự khéo léo không bị phân tán." },
  9: { animal: "Dậu", text: "Dậu không có quan hệ trực tiếp với Mùi. Năm hợp những việc chuyên môn tỉ mỉ, chăm chút chi tiết, trình bày rõ ràng. Cần để ý lời nói: Dậu thường nói thẳng, và Đinh hỏa của năm khiến câu chữ dễ sắc hơn bình thường." },
  10: { animal: "Tuất", text: "Tuất hình và phá Mùi, đồng thời cùng nằm trong bộ Sửu, Tuất, Mùi. Theo quan niệm dân gian, cần cẩn thận giấy tờ, lời hứa, tranh chấp và những cam kết vội. Người tuổi Tuất trung thành nên dễ nhận trách nhiệm quá sức; hãy nói “không” đúng lúc." },
  11: { animal: "Hợi", text: "Hợi cùng bộ tam hợp Hợi, Mão, Mùi, thường được xem là thuận cho sáng tạo, nuôi dưỡng và gắn kết. Quan hệ gia đình và bạn bè ấm lên. Chuyện tiền bạc cần thận trọng vì Hợi dễ rộng tay với người thân." },
};

/** Tên gọi quan hệ của từng tuổi với chi Mùi, dùng cho nhãn ở trang tuổi. */
export const CON_GIAP_LABEL = { tri: "Năm tuổi", xung: "Xung", hinh: "Hình", hai: "Hại", pha: "Phá", "luc-hop": "Lục hợp", "tam-hop": "Tam hợp" } as const;
