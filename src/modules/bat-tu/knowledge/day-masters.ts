/**
 * Mười Nhật chủ (can ngày). Ban biên soạn Kim Tuyền Thanh diễn đạt lại hình tượng truyền thống phổ biến
 * trong sách Tử Bình; chưa trích dẫn ấn bản cụ thể.
 */
export interface DayMasterText {
  title: string;
  image: string;
  nature: string;
  strengths: string[];
  watch: string[];
  work: string;
  relationships: string;
  growth: string;
}

export const DAY_MASTERS: DayMasterText[] = [
  {
    title: "Giáp Mộc – cây đại thụ",
    image: "Giáp là cây cao thân thẳng, rễ sâu, vươn thẳng lên trời. Người xưa ví Giáp như cột kèo của một ngôi nhà: chắc chắn, chính trực, chịu được sức nặng.",
    nature: "Người Nhật chủ Giáp thường thẳng thắn, có lý tưởng và muốn đi đường đường chính chính. Bạn thích dẫn dắt hơn là theo sau, thích mở đường hơn là đi lại lối cũ.",
    strengths: ["Kiên định với nguyên tắc", "Có tầm nhìn dài hạn", "Che chở và nâng đỡ người khác", "Bền bỉ, không dễ bỏ cuộc"],
    watch: ["Cứng quá thì dễ gãy: khó xoay chuyển khi hoàn cảnh đổi", "Đôi khi tự tin đến mức ít lắng nghe", "Ngại nhờ vả, gánh hết một mình"],
    work: "Hợp những việc cần dựng nền móng và đi đường dài: quản lý, giáo dục, xây dựng tổ chức, nghiên cứu, những vai trò mà sự chính trực được coi trọng.",
    relationships: "Bạn đối xử thật lòng và bảo vệ người mình thương. Điều làm quan hệ thêm ấm là học cách mềm lại, để người khác cũng được góp ý và chăm sóc bạn.",
    growth: "Cây lớn cần đất tốt và mưa thuận: hãy chọn môi trường nuôi dưỡng mình, và đừng ngại uốn theo gió khi cần để giữ được gốc.",
  },
  {
    title: "Ất Mộc – hoa cỏ, dây leo",
    image: "Ất là cỏ hoa, cây dây leo: mềm mại mà sống dai, biết bám vào cột, vào tường để vươn lên. Gió lớn quật đổ cây to, nhưng cỏ chỉ rạp mình rồi đứng dậy.",
    nature: "Người Nhật chủ Ất thường tinh tế, khéo léo, giỏi thích nghi. Bạn hiểu lòng người, biết lúc nào nên tiến, lúc nào nên lùi.",
    strengths: ["Mềm dẻo, ứng biến nhanh", "Giỏi kết nối, tạo thiện cảm", "Có óc thẩm mỹ", "Kiên nhẫn đi đường vòng tới đích"],
    watch: ["Dễ dựa dẫm vào hoàn cảnh hay người khác", "Hay nghĩ nhiều, lo xa", "Có lúc chiều người đến quên mình muốn gì"],
    work: "Hợp những việc cần sự tinh tế và kết nối: thiết kế, nghệ thuật, tư vấn, truyền thông, chăm sóc khách hàng, đàm phán.",
    relationships: "Bạn ân cần và biết lắng nghe. Quan hệ bền hơn khi bạn nói rõ mong muốn của mình thay vì chờ người khác tự hiểu.",
    growth: "Hoa cỏ cần nắng: tìm những người và môi trường cho bạn ánh sáng, và tập đứng vững bằng chính gốc rễ của mình.",
  },
  {
    title: "Bính Hỏa – mặt trời",
    image: "Bính là mặt trời giữa trời: rực rỡ, ấm áp, chiếu sáng không phân biệt. Ở đâu có Bính, ở đó sáng sủa và có sức sống.",
    nature: "Người Nhật chủ Bính thường cởi mở, nhiệt tình, hào phóng. Bạn không giấu cảm xúc, thích được nhìn thấy và thích làm người khác vui.",
    strengths: ["Lạc quan, truyền năng lượng", "Hào sảng, rộng lượng", "Quyết đoán, dám đứng ra", "Thẳng thắn, không để bụng lâu"],
    watch: ["Nóng vội, làm nhiều thứ một lúc", "Dễ hứa nhiều hơn sức mình", "Không thích bị lu mờ, dễ phật lòng khi không được ghi nhận"],
    work: "Hợp những việc cần đứng trước đám đông và truyền cảm hứng: lãnh đạo, giảng dạy, bán hàng, sự kiện, truyền thông, khởi nghiệp.",
    relationships: "Bạn đem lại niềm vui cho người xung quanh. Hãy để ý cả những người trầm lặng, vì không phải ai cũng nói to được như bạn.",
    growth: "Mặt trời cũng có lúc lặn: học cách nghỉ ngơi, đi đến cùng một việc trước khi mở việc mới, để ánh sáng của bạn bền hơn.",
  },
  {
    title: "Đinh Hỏa – ngọn đèn, ánh nến",
    image: "Đinh là ngọn lửa đèn, ánh nến trong đêm: nhỏ mà bền, soi sáng một góc và sưởi ấm người ngồi gần. Ngọn đèn cần được che gió và có dầu để cháy lâu.",
    nature: "Người Nhật chủ Đinh thường sâu sắc, chu đáo, có đời sống nội tâm phong phú. Bạn quan sát kỹ, nghĩ kỹ, và tận tâm với những gì mình quý.",
    strengths: ["Tinh tế, chu đáo", "Tập trung sâu", "Có trực giác tốt", "Bền bỉ âm thầm"],
    watch: ["Dễ bị tác động bởi không khí xung quanh", "Hay giữ suy nghĩ trong lòng", "Có lúc đa nghi hoặc quá cẩn trọng"],
    work: "Hợp những việc cần chiều sâu và sự tận tâm: nghiên cứu, viết lách, tư vấn tâm lý, giáo dục, công nghệ, nghề thủ công tinh xảo.",
    relationships: "Bạn quan tâm bằng hành động nhỏ mà đều đặn. Nói ra điều mình cảm thấy sẽ giúp người khác hiểu sự ấm áp của bạn.",
    growth: "Ngọn đèn sáng nhất ở chỗ tối: tìm đúng nơi mình được cần đến, giữ nhịp đều và nuôi dưỡng nguồn năng lượng của mình.",
  },
  {
    title: "Mậu Thổ – núi lớn, đê điều",
    image: "Mậu là núi cao, là con đê chắn nước: dày, vững, im lặng mà đáng tin. Núi không chạy theo ai, nhưng ai cũng có thể dựa vào núi.",
    nature: "Người Nhật chủ Mậu thường điềm tĩnh, đáng tin, có trách nhiệm. Bạn không nói nhiều nhưng đã nhận việc thì làm đến nơi đến chốn.",
    strengths: ["Vững vàng trước biến động", "Giữ lời, đáng tin cậy", "Bao dung, che chở", "Thực tế, biết tích lũy"],
    watch: ["Chậm thay đổi, có lúc bảo thủ", "Ít bộc lộ cảm xúc nên dễ bị hiểu là lạnh lùng", "Ôm đồm trách nhiệm"],
    work: "Hợp những việc cần sự ổn định và tin cậy: quản trị, tài chính, bất động sản, hành chính, vận hành, những vai trò làm chỗ dựa cho tập thể.",
    relationships: "Bạn là chỗ dựa vững chắc. Đôi khi chỉ cần nói một câu quan tâm là người thân đã thấy gần bạn hơn nhiều.",
    growth: "Núi có cây mới đẹp, có suối mới sống: mở lòng đón cái mới, để sự vững vàng của bạn không thành nặng nề.",
  },
  {
    title: "Kỷ Thổ – ruộng vườn",
    image: "Kỷ là đất ruộng, đất vườn: mềm, ẩm, màu mỡ, chứa được hạt giống và nuôi lớn cây trồng. Kỷ không cao như núi nhưng nuôi sống muôn loài.",
    nature: "Người Nhật chủ Kỷ thường khiêm tốn, chu đáo, giỏi chăm lo. Bạn để ý chi tiết, biết sắp xếp và có khả năng dung hòa.",
    strengths: ["Biết vun đắp, nuôi dưỡng", "Tỉ mỉ, có tổ chức", "Hòa nhã, dễ gần", "Đa năng, học được nhiều thứ"],
    watch: ["Lo cho người khác mà quên mình", "Hay đắn đo, khó quyết", "Dễ bị cuốn vào việc vụn vặt"],
    work: "Hợp những việc cần sự chăm chút và điều phối: nhân sự, giáo dục, y tế cộng đồng, nông nghiệp, dịch vụ, quản lý dự án.",
    relationships: "Bạn quan tâm thực tế và bền bỉ. Hãy để người khác cũng chăm lo cho bạn, quan hệ sẽ cân bằng hơn.",
    growth: "Đất tốt cần được nghỉ: dành thời gian cho chính mình, và tin vào những gì mình đã gieo.",
  },
  {
    title: "Canh Kim – sắt thép, đao kiếm",
    image: "Canh là kim loại thô, là đao kiếm chưa mài: cứng, mạnh, quả quyết. Qua lửa rèn, Canh thành công cụ sắc bén và hữu ích.",
    nature: "Người Nhật chủ Canh thường cương trực, quyết đoán, trọng nghĩa khí. Bạn ghét vòng vo, thích hành động và dám chịu trách nhiệm.",
    strengths: ["Quyết đoán, dứt khoát", "Trọng nghĩa, bảo vệ lẽ phải", "Chịu được áp lực", "Hiệu quả, thẳng vào việc"],
    watch: ["Lời nói có thể làm người khác đau dù không cố ý", "Nóng nảy khi bị cản trở", "Khó chấp nhận cách làm khác mình"],
    work: "Hợp những việc cần sự quyết đoán và kỷ luật: kỹ thuật, cơ khí, pháp lý, an ninh, thể thao, quản lý khủng hoảng, khởi nghiệp.",
    relationships: "Bạn trung thành và đáng tin. Học cách nói mềm hơn một chút, sự tốt bụng của bạn sẽ dễ được nhận ra.",
    growth: "Thép tốt cần lửa rèn: thử thách là cơ hội để bạn sắc bén hơn, miễn là bạn chịu để mình được mài giũa.",
  },
  {
    title: "Tân Kim – châu ngọc, trang sức",
    image: "Tân là vàng bạc đã chế tác, là ngọc trai, đá quý: tinh xảo, sáng đẹp, quý giá. Tân cần được nâng niu và đặt đúng chỗ để tỏa sáng.",
    nature: "Người Nhật chủ Tân thường tinh tế, trọng thể diện, có gu thẩm mỹ. Bạn chú ý tiểu tiết, đặt tiêu chuẩn cao cho mình và cho công việc.",
    strengths: ["Sắc sảo, tinh tế", "Cầu toàn, chỉn chu", "Có duyên, biết cách trình bày", "Nhạy bén với giá trị"],
    watch: ["Dễ tổn thương khi bị chê", "Cầu toàn đến mức áp lực", "Có lúc để ý hình thức hơn nội dung"],
    work: "Hợp những việc cần sự tinh xảo và thẩm mỹ: thiết kế, thời trang, tài chính, kiểm định chất lượng, nghệ thuật, ngoại giao.",
    relationships: "Bạn chu đáo và tinh ý. Cho phép mình và người khác được không hoàn hảo, quan hệ sẽ thoải mái hơn.",
    growth: "Ngọc cần nước để sáng: tìm môi trường giúp bạn bộc lộ tài năng, và nhớ rằng giá trị của bạn không phụ thuộc lời khen.",
  },
  {
    title: "Nhâm Thủy – sông lớn, biển cả",
    image: "Nhâm là nước sông lớn, nước biển: mênh mông, chảy mạnh, chứa được nhiều. Nhâm đi đâu cũng tìm được đường, nuôi dưỡng cả một vùng.",
    nature: "Người Nhật chủ Nhâm thường thông minh, phóng khoáng, ham hiểu biết. Bạn thích tự do, thích đi xa, nghĩ rộng và giỏi nhìn toàn cảnh.",
    strengths: ["Nhanh trí, linh hoạt", "Bao dung, rộng rãi", "Giỏi kết nối và tổng hợp", "Dám khám phá"],
    watch: ["Dễ phân tán, khó theo đến cùng", "Không thích bị ràng buộc", "Có lúc tùy hứng"],
    work: "Hợp những việc cần sự linh hoạt và tầm nhìn: thương mại, logistics, du lịch, ngoại giao, công nghệ, truyền thông, chiến lược.",
    relationships: "Bạn cởi mở và dễ chịu. Sự ổn định đến khi bạn chọn cam kết với điều mình thật sự quý.",
    growth: "Sông cần bờ mới thành dòng: đặt cho mình vài giới hạn rõ ràng, năng lượng của bạn sẽ đi xa và sâu hơn.",
  },
  {
    title: "Quý Thủy – mưa móc, sương mai",
    image: "Quý là mưa nhỏ, sương mai, mạch nước ngầm: lặng lẽ, thấm sâu, nuôi cây cỏ mà không ồn ào. Quý thường làm việc lớn bằng những điều nhỏ.",
    nature: "Người Nhật chủ Quý thường nhạy cảm, giàu tưởng tượng, kín đáo. Bạn hiểu người qua những điều không nói ra, và có sức bền âm thầm.",
    strengths: ["Trực giác tốt, thấu cảm", "Kiên nhẫn, thấm dần", "Sáng tạo, giàu ý tưởng", "Khéo léo, mềm mỏng"],
    watch: ["Dễ lo âu, nghĩ nhiều", "Hay giữ trong lòng", "Có lúc thiếu tự tin để thể hiện"],
    work: "Hợp những việc cần sự tinh tế và chiều sâu: nghiên cứu, tâm lý, nghệ thuật, viết lách, phân tích, công tác xã hội, công nghệ.",
    relationships: "Bạn yêu thương sâu sắc và bền bỉ. Hãy cho người mình tin cậy biết bạn đang nghĩ gì, đừng để họ phải đoán.",
    growth: "Giọt nước nhỏ mà xuyên đá: tin vào sức mạnh của sự đều đặn, và cho mình cơ hội được nhìn thấy.",
  },
];
