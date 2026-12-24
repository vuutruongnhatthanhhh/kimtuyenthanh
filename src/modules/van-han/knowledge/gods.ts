import type { TenGod } from "@/modules/bat-tu/domain/types";
import type { AreaId } from "../config";

/**
 * Chủ đề của một năm theo thập thần của can năm đối với Nhật chủ (cách đọc Tử Bình phổ biến).
 * Ban biên soạn Kim Tuyền Thanh diễn đạt lại. Mọi câu đều là xu hướng gợi ý, không phải lời tiên đoán.
 * `base` là điểm nền 1–5 của từng lĩnh vực trước khi xét hành năm có hợp lá số hay không.
 */
export interface AreaText { base: 1 | 2 | 3 | 4 | 5; text: string; advice: string }
export interface GodYear {
  /** Tiêu đề ngắn của cả năm. */
  theme: string;
  /** Hai câu mở đầu, đọc là hiểu năm này xoay quanh điều gì. */
  tagline: string;
  areas: Record<AreaId, AreaText>;
  dos: string[];
  donts: string[];
  /** Chủ đề của tháng mang thập thần này (cụm danh từ, đặt sau “Chủ đề tháng:”). */
  month: string;
}

export const GOD_YEAR: Record<TenGod, GodYear> = {
  "ty-kien": {
    theme: "Năm của bản lĩnh và những người đồng hành",
    tagline: "Năm nay bạn gặp nhiều “phiên bản” của chính mình: bạn bè, đồng nghiệp ngang tầm và cả cái tôi muốn tự quyết. Sức mình được nhân lên, nhưng phần phải chia cũng nhiều lên theo.",
    areas: {
      "su-nghiep": { base: 4, text: "Cơ hội đến qua cộng sự và những người cùng tầm. Hợp để lập nhóm, tự mở hướng riêng, đứng ra nhận phần việc mà trước giờ bạn còn ngại. Tiếng nói của bạn có trọng lượng hơn, nhưng va chạm với người ngang vai cũng dễ xảy ra hơn.", advice: "Chốt rõ vai trò và quyền quyết định bằng văn bản ngay từ đầu khi làm chung." },
      "tien-bac": { base: 3, text: "Cơ hội kiếm tiền không thiếu, song năm nay có thêm nhiều người cùng chia: chi cho bạn bè, góp vốn, cho vay, mừng cưới hỏi. Tiền vào khá dễ, giữ lại mới là chuyện cần kỷ luật.", advice: "Đặt hạn mức cho việc cho vay, bảo lãnh và góp vốn; chuyển một phần thu nhập vào tiết kiệm ngay khi nhận." },
      "tinh-cam": { base: 3, text: "Người độc thân dễ quen qua bạn bè, nhóm chung sở thích. Người đã có đôi thì mỗi bên đều cần không gian riêng, và những cuộc tranh luận nhỏ dễ biến thành chuyện “ai nhường ai”.", advice: "Nhường nhau một bước trước khi tranh luận; dành thời gian riêng cho nhau không có bạn bè đi cùng." },
      "suc-khoe": { base: 4, text: "Thể lực và ý chí khá vững. Điều cần để ý là tính nóng nảy, căng thẳng khi hơn thua và thói quen gắng sức quá mức để chứng tỏ.", advice: "Giữ nhịp tập đều và ngủ đủ; đừng đo sức mình bằng người khác." },
    },
    dos: ["Lập nhóm hoặc hợp tác với người cùng chí hướng", "Học thêm một kỹ năng để tự đứng vững", "Đặt mục tiêu riêng rõ ràng và theo đuổi đến cùng"],
    donts: ["Góp vốn, cho vay hay bảo lãnh bằng lời nói", "Cố thắng trong những tranh luận nhỏ"],
    month: "bạn bè, đồng nghiệp ngang vai và cạnh tranh",
  },
  "kiep-tai": {
    theme: "Năm của cạnh tranh và dám làm",
    tagline: "Năm nay thúc bạn hành động: nhiều đối thủ, nhiều đồng minh, nhiều lời rủ rê. Nhiệt huyết dâng cao, nên cũng dễ chi tiêu và cam kết theo cảm xúc.",
    areas: {
      "su-nghiep": { base: 3, text: "Môi trường cạnh tranh rõ hơn: thi đua doanh số, giành vị trí, giành khách. Người chủ động, dám nhận việc khó sẽ nổi lên; người đứng yên dễ bị lấn phần. Hợp tác vẫn được, nhưng quyền lợi cần minh bạch.", advice: "Chọn một mặt trận để dồn sức thay vì tranh ở mọi nơi." },
      "tien-bac": { base: 2, text: "Đây là kiểu năm tiền vào nhanh nhưng ra cũng nhanh: đầu tư theo phong trào, cho bạn bè vay, chi lớn vì cảm hứng. Cơ hội làm ăn có thật, song rủi ro hao hụt từ chính quyết định vội của bạn cũng có thật.", advice: "Với mọi khoản chi lớn, chờ qua đêm rồi mới quyết; tách tài khoản chi tiêu và tiết kiệm." },
      "tinh-cam": { base: 3, text: "Quan hệ sôi động, nhiều cơ hội gặp gỡ mới. Người đã có đôi dễ nảy sinh ghen tuông hoặc cảm giác bị so sánh; người độc thân nên tránh những mối quan hệ đến vội đi vội.", advice: "Nói thẳng điều bận tâm sớm, đừng để dồn thành hiểu lầm." },
      "suc-khoe": { base: 3, text: "Năng lượng dồi dào nhưng dễ dùng quá đà: thức khuya, uống nhiều, vận động mạnh quá sức. Chú ý chấn thương nhỏ và cơn nóng giận.", advice: "Xen kẽ ngày nghỉ thật sự giữa những đợt làm việc cường độ cao." },
    },
    dos: ["Chọn một mục tiêu lớn và dồn sức", "Rèn kỷ luật tài chính bằng quy tắc cố định", "Học cách đàm phán quyền lợi rõ ràng"],
    donts: ["Đầu tư theo phong trào hay lời rủ rê", "Cho vay, bảo lãnh số tiền bạn không chịu mất", "Quyết định lớn khi đang nóng"],
    month: "cạnh tranh, chi tiêu bốc đồng và lời rủ rê",
  },
  "thuc-than": {
    theme: "Năm của tài năng và sự thư thái",
    tagline: "Năm nay mở cho bạn không gian để làm điều mình giỏi theo cách thoải mái nhất. Sáng tạo, ăn nói duyên và sức khỏe tinh thần đều có đà đi lên.",
    areas: {
      "su-nghiep": { base: 4, text: "Tay nghề và ý tưởng của bạn được ghi nhận mà không cần phô trương. Hợp với công việc sáng tạo, giảng dạy, tư vấn, nội dung, ẩm thực hay bất cứ nghề nào cần sự khéo léo. Nhịp làm việc dễ chịu, ít bị ép.", advice: "Biến sở trường thành sản phẩm hoặc dịch vụ có tên riêng; đừng chỉ làm cho vui." },
      "tien-bac": { base: 4, text: "Tiền đến từ tài năng và sản phẩm của chính bạn, ổn định và êm hơn là bùng nổ. Thực Thần sinh tài nên các nguồn thu phụ, làm thêm theo sở thích có điều kiện phát triển.", advice: "Thử bán một sản phẩm hay kỹ năng nhỏ ngay trong năm; thu nhập nhỏ nhưng đều sẽ tạo đà." },
      "tinh-cam": { base: 4, text: "Bạn dễ thương, dễ gần và hay chăm sóc người khác nên quan hệ nhẹ nhàng, ấm áp. Thuận cho chuyện làm quen, nối lại tình cảm, hoặc chăm sóc gia đình. Với phụ nữ, đây cũng là năm thuận về con cái.", advice: "Nấu một bữa ăn, viết một lời nhắn, những việc nhỏ đều được trân trọng." },
      "suc-khoe": { base: 4, text: "Tinh thần thoải mái, ăn ngon ngủ tốt hơn. Điều cần để ý là dễ buông thả khẩu phần và lười vận động khi quá dễ chịu.", advice: "Giữ một thói quen vận động nhẹ cố định, đừng để sự thoải mái thành trì trệ." },
    },
    dos: ["Làm công khai điều mình giỏi: viết, dạy, nấu, thiết kế", "Mở một nguồn thu phụ từ sở trường", "Chăm sóc bản thân và gia đình"],
    donts: ["Trì hoãn vì “còn nhiều thời gian”", "Buông thả ăn uống, thức khuya"],
    month: "sáng tạo, thư thái và chăm sóc bản thân",
  },
  "thuong-quan": {
    theme: "Năm của sáng tạo và lời nói sắc",
    tagline: "Năm nay bạn muốn phá khuôn, nói điều mình nghĩ và làm theo cách của mình. Tài năng bật ra mạnh, nhưng lời nói và thái độ cũng dễ đụng chạm hơn bình thường.",
    areas: {
      "su-nghiep": { base: 3, text: "Ý tưởng mới, hướng đi khác biệt, kỹ năng nổi bật là điểm sáng. Hợp với việc tự do, nghệ thuật, kỹ thuật, kinh doanh riêng. Điểm cần dè chừng là quan hệ với cấp trên và quy định cứng: bạn dễ thấy khó chịu và thể hiện ra mặt.", advice: "Trình bày ý tưởng bằng số liệu và lợi ích cho người nghe, đừng chỉ bằng sự bất mãn." },
      "tien-bac": { base: 3, text: "Tiền đến từ kỹ năng, sáng tạo và việc tự làm; kém ổn định hơn lương cố định. Có lúc được lớn, có lúc hụt, nhất là khi bạn bỏ việc ổn định vì cảm hứng nhất thời.", advice: "Giữ quỹ dự phòng 3 đến 6 tháng chi tiêu trước khi đổi hướng sự nghiệp." },
      "tinh-cam": { base: 2, text: "Lời nói là con dao hai lưỡi. Bạn thẳng, thật và có sức hút, nhưng một câu nói quá sắc có thể làm tổn thương người thân. Với phụ nữ, năm này cần chú ý sự cân bằng giữa cái tôi và chuyện chồng con. Người độc thân dễ bị thu hút bởi người khác biệt, không theo khuôn.", advice: "Trước khi nói điều khó nghe, hỏi mình: nói để giải quyết hay để thắng?" },
      "suc-khoe": { base: 3, text: "Nhiều năng lượng sáng tạo nhưng dễ căng thẳng thần kinh, mất ngủ hoặc kiệt sức vì làm những việc mình say mê. Chú ý cổ họng, giọng nói, và nhịp nghỉ.", advice: "Đặt giờ tắt máy cố định mỗi tối." },
    },
    dos: ["Thử hướng mới, sản phẩm mới, cách làm mới", "Học nghề, học kỹ năng chuyên môn sâu", "Viết, thuyết trình, truyền đạt ý tưởng của mình"],
    donts: ["Công khai chỉ trích cấp trên hay người thân", "Bỏ việc ổn định khi chưa có kế hoạch thu nhập", "Hứa hẹn khi đang hứng khởi"],
    month: "ý tưởng mới và lời nói sắc",
  },
  "thien-tai": {
    theme: "Năm của cơ hội tiền bạc và sự năng động",
    tagline: "Năm nay thiên về chuyển động và cơ hội: nhiều mối làm ăn, nhiều khoản thu bất ngờ, nhiều người mới. Nhanh nhạy sẽ được thưởng, nhưng nhanh quá thì cũng dễ rơi.",
    areas: {
      "su-nghiep": { base: 4, text: "Hợp với kinh doanh, bán hàng, mở rộng thị trường, làm dự án có đầu ra rõ. Bạn dễ gặp đối tác, khách hàng và cơ hội ngoài kế hoạch. Công việc nhiều biến động nhưng đáng thử.", advice: "Nhận cơ hội mới khi nó phục vụ mục tiêu chính, đừng nhận chỉ vì đang rảnh." },
      "tien-bac": { base: 4, text: "Dòng tiền có thêm nguồn ngoài lương: hoa hồng, đầu tư nhỏ, việc tay trái, thưởng bất ngờ. Tiền dễ đến cũng dễ đi nếu bạn chi vì hứng thú hay đầu tư thiếu tìm hiểu.", advice: "Ghi lại từng khoản thu ngoài kế hoạch và quyết định ngay một phần cho tiết kiệm, một phần để tiêu." },
      "tinh-cam": { base: 3, text: "Xã giao nhiều, dễ gặp người mới và có sức hút. Quan hệ tình cảm thường gắn với công việc, bạn bè rộng. Người đã có đôi cần dành thời gian chất lượng; người độc thân nên chậm lại trước khi quyết.", advice: "Dành ít nhất một buổi mỗi tuần hoàn toàn cho người thân, không điện thoại." },
      "suc-khoe": { base: 3, text: "Đi lại nhiều, tiệc tùng nhiều, thất thường giờ giấc. Hệ tiêu hóa, giấc ngủ và vận động là ba chỗ cần giữ nhịp.", advice: "Giữ giờ ngủ và giờ ăn ngay cả khi lịch kín." },
    },
    dos: ["Mở rộng quan hệ, gặp đối tác mới", "Thử một khoản đầu tư nhỏ có tìm hiểu kỹ", "Đi, trải nghiệm, học điều mới"],
    donts: ["Rót tiền theo tin đồn hay lời hứa lợi nhuận cao", "Ôm nhiều dự án một lúc", "Phô trương tiêu xài khi vừa có tiền"],
    month: "cơ hội tiền bạc và người mới",
  },
  "chinh-tai": {
    theme: "Năm của thu nhập vững và nếp sống ổn định",
    tagline: "Năm nay thiên về gặt công sức của mình theo cách chắc chắn: thu nhập đều, kế hoạch rõ, đời sống có nếp. Không ồn ào, nhưng bền.",
    areas: {
      "su-nghiep": { base: 4, text: "Công việc đi vào quỹ đạo: được giao phần việc rõ ràng, có thu nhập tương xứng, có thể nâng cấp vị trí nhờ sự đáng tin. Hợp với việc quản lý ngân sách, vận hành, kế toán, kinh doanh ổn định.", advice: "Xây quy trình và hệ thống cho phần việc của bạn để công sức không phụ thuộc vào sức người." },
      "tien-bac": { base: 5, text: "Đây là một trong những năm thuận nhất về tiền bạc: thu nhập đều, khoản tiết kiệm có điều kiện lớn lên, người mua nhà, mua xe hay đầu tư dài hạn có cơ sở để bắt đầu. Tiền đến qua làm việc chăm chỉ, ít qua đường tắt.", advice: "Biến thu nhập đều thành tài sản: tiết kiệm có kỷ luật, bảo hiểm, đầu tư dài hạn." },
      "tinh-cam": { base: 4, text: "Đời sống tình cảm hướng về sự ổn định. Với nam giới, năm này thuận cho chuyện lập gia đình, vì Chính Tài cũng tượng trưng cho người vợ. Người đã có đôi thêm gắn kết, người độc thân dễ gặp người nghiêm túc.", advice: "Nói rõ kế hoạch tương lai với người bạn thương; sự rõ ràng giúp mối quan hệ vững hơn." },
      "suc-khoe": { base: 4, text: "Nếp sinh hoạt đều đặn là điểm cộng. Cần để ý chuyện ngồi nhiều, ăn uống thất thường vì công việc, và lo toan tiền bạc làm căng thẳng.", advice: "Đặt lịch khám sức khỏe định kỳ trong năm." },
    },
    dos: ["Lập kế hoạch tài chính cả năm", "Tăng thu nhập chính qua năng lực và chứng chỉ", "Mua tài sản thiết thực nếu đã có kế hoạch"],
    donts: ["Keo kiệt quá mức với bản thân và người thân", "Chạy theo kênh đầu tư kỳ vọng nhanh"],
    month: "thu nhập, tiết kiệm và kế hoạch",
  },
  "that-sat": {
    theme: "Năm của áp lực và bản lĩnh",
    tagline: "Năm nay có nhiều việc đè xuống một lúc: thử thách, cạnh tranh, người khó tính. Vượt được thì bạn mạnh lên rõ rệt; chạy né thì áp lực chỉ đổi chỗ.",
    areas: {
      "su-nghiep": { base: 3, text: "Công việc nặng và nhanh hơn, mục tiêu cao hơn, sếp hoặc đối tác khó tính hơn. Đây là năm rèn nghề: nếu chịu nhận phần việc khó, bạn có thể được đề bạt hoặc tạo được dấu ấn. Hợp với công việc có kỷ luật, cạnh tranh, kỹ thuật cao.", advice: "Chọn đúng một thử thách lớn để thắng, đừng đánh giá năng lực bằng tất cả các việc nhỏ." },
      "tien-bac": { base: 2, text: "Tiền vào được nhờ làm việc nặng nhọc hơn, nhưng cũng dễ phát sinh chi phí ngoài dự kiến: sửa chữa, phí phạt, tranh chấp. Không nên đặt cược lớn.", advice: "Giữ quỹ dự phòng và đọc kỹ mọi hợp đồng trước khi ký." },
      "tinh-cam": { base: 2, text: "Căng thẳng công việc dễ mang về nhà. Quan hệ dễ lệch khi một bên bận hoặc áp lực. Với phụ nữ, Thất Sát còn gợi hình ảnh người đàn ông mạnh, cá tính nên mối quan hệ có thể cuốn nhưng cũng nhiều sóng.", advice: "Tách giờ làm việc ra khỏi giờ ở bên người thân." },
      "suc-khoe": { base: 2, text: "Đây là lĩnh vực cần để ý nhất năm nay: kiệt sức, mất ngủ, căng cơ, dễ cáu gắt. Tai nạn nhỏ cũng dễ xảy ra khi vội.", advice: "Lên lịch nghỉ ngơi bắt buộc; khám khi có dấu hiệu bất thường, đừng đợi qua năm." },
    },
    dos: ["Nhận một thử thách có thể đo được kết quả", "Rèn thể lực, võ, thể thao có kỷ luật", "Học cách đặt ranh giới với yêu cầu vô lý"],
    donts: ["Đối đầu trực diện với người quyền lực hơn khi chưa chuẩn bị", "Đầu tư mạo hiểm", "Lái xe hoặc làm việc khi quá mệt"],
    month: "áp lực, thử thách và việc nặng",
  },
  "chinh-quan": {
    theme: "Năm của danh vị và kỷ cương",
    tagline: "Năm nay thiên về trật tự và được công nhận: có tiêu chuẩn rõ, có người đánh giá, có cơ hội được trọng dụng nếu bạn làm đúng bài bản.",
    areas: {
      "su-nghiep": { base: 5, text: "Thuận cho thăng tiến, nhận chức vụ, vào cơ quan nhà nước hay tổ chức lớn, thi tuyển, lấy chứng chỉ. Cấp trên và quy trình đứng về phía người làm đúng luật. Danh tiếng của bạn được củng cố qua kết quả cụ thể.", advice: "Chủ động đưa thành tích và đề xuất bằng văn bản; đúng quy trình là lợi thế của bạn." },
      "tien-bac": { base: 3, text: "Thu nhập đến chủ yếu từ lương, phụ cấp, thưởng theo vị trí hơn là từ đầu cơ. Ổn định nhưng không bùng nổ. Cần chú ý nghĩa vụ thuế, phí, quy định.", advice: "Hoàn thiện giấy tờ, thuế và hợp đồng để tránh phát sinh phiền phức." },
      "tinh-cam": { base: 4, text: "Với phụ nữ, Chính Quan gợi hình ảnh người chồng, người bạn đời nghiêm túc, nên năm này thuận cho hôn nhân hoặc gặp người đáng tin cậy. Với nam giới, quan hệ ổn định nhờ bạn có trách nhiệm hơn. Cần tránh quá cứng nhắc.", advice: "Đừng biến mối quan hệ thành một bảng quy tắc; để lại chỗ cho sự dễ chịu." },
      "suc-khoe": { base: 3, text: "Sức khỏe ổn nếu giữ nề nếp. Áp lực đến từ trách nhiệm và kỳ vọng khiến bạn dễ căng cơ, đau vai gáy và mất ngủ.", advice: "Xây thói quen thở sâu, đi bộ, giãn cơ giữa giờ làm." },
    },
    dos: ["Ứng tuyển, thi, xin thăng chức, lấy chứng chỉ", "Làm đúng quy trình và ghi chép kết quả", "Xây dựng uy tín cá nhân bền vững"],
    donts: ["Phá luật, đi đường tắt, làm giấy tờ cẩu thả", "Quá cứng nhắc với người thân", "Lo hình ảnh đến mức quên sức khỏe"],
    month: "công việc chính thức, kỷ cương và thăng tiến",
  },
  "thien-an": {
    theme: "Năm của học hỏi và chiêm nghiệm",
    tagline: "Năm nay thiên về hướng nội: học, nghiên cứu, nghĩ lại hướng đi. Tiến độ bên ngoài có thể chậm, nhưng bên trong bạn đang chuẩn bị cho một chặng khác.",
    areas: {
      "su-nghiep": { base: 3, text: "Hợp học thêm, đổi hướng nghề từ từ, làm việc chuyên môn sâu, nghiên cứu, viết lách, công nghệ, tâm lý, huyền học. Công việc có thể chậm hoặc nhiều giai đoạn chờ, hãy dùng khoảng chờ để đầu tư vào bản thân.", advice: "Chọn một khóa học hoặc kỹ năng dài hơi và cam kết với nó cả năm." },
      "tien-bac": { base: 2, text: "Tài chính không phải trọng tâm của năm, thu nhập đi ngang hoặc chậm. Dễ chi cho học hành, sách, thiết bị, đồ sưu tầm. Không hợp để đặt cược lớn.", advice: "Giữ ngân sách học tập rõ ràng; đầu tư cho kỹ năng thay vì cho đồ vật." },
      "tinh-cam": { base: 3, text: "Bạn muốn sâu và thật hơn là rộng và ồn. Nhu cầu ở một mình tăng, nên người thân có thể thấy bạn xa cách. Duyên đến qua lớp học, hội nhóm cùng quan tâm.", advice: "Nói với người thân khi bạn cần khoảng yên tĩnh, để họ không hiểu thành lạnh nhạt." },
      "suc-khoe": { base: 3, text: "Tinh thần trầm hơn, dễ nghĩ nhiều, mất ngủ vì lo xa. Thiền, đọc, viết nhật ký giúp ích. Chú ý tiêu hóa vì ăn uống thất thường khi mải nghĩ.", advice: "Đi bộ ngoài trời mỗi ngày để đầu óc được nghỉ." },
    },
    dos: ["Học một kỹ năng hoặc ngành mới", "Đọc, viết, nghiên cứu, thực hành thiền", "Làm rõ định hướng 3 đến 5 năm tới"],
    donts: ["Ôm đồm thêm nhiều dự án mới", "Nghĩ quá nhiều mà không hành động", "Tách mình khỏi người thân quá lâu"],
    month: "học hỏi, yên tĩnh và chuẩn bị",
  },
  "chinh-an": {
    theme: "Năm của quý nhân và nền tảng",
    tagline: "Năm nay có người đỡ phía sau: thầy, cấp trên, người lớn tuổi, môi trường tốt. Hợp để học, xin lời khuyên và xây nền chắc cho những năm sau.",
    areas: {
      "su-nghiep": { base: 4, text: "Có quý nhân giới thiệu, hướng dẫn hoặc đứng ra bảo đảm cho bạn. Thuận cho học tập, thi cử, xin học bổng, nhận bằng cấp, chuyển sang môi trường uy tín. Công việc đi vững hơn là nhanh.", advice: "Chủ động hỏi người đi trước; một cuộc trò chuyện đúng người có thể rút ngắn nhiều tháng." },
      "tien-bac": { base: 3, text: "Tiền không tăng vọt nhưng có nền: được hỗ trợ, được thừa hưởng hoặc có nơi để dựa. Hợp để củng cố tài sản đã có (nhà, đất, quỹ dự phòng) hơn là mạo hiểm.", advice: "Hoàn thiện giấy tờ tài sản, bảo hiểm và quỹ dự phòng trong năm này." },
      "tinh-cam": { base: 4, text: "Gia đình ấm, mẹ và người lớn trong nhà đóng vai trò quan trọng. Quan hệ ổn, hợp cho chuyện hai bên gia đình gặp gỡ, nhà cửa, chăm sóc cha mẹ. Người độc thân thường được giới thiệu qua người quen.", advice: "Nhận lời giới thiệu của người thân như một cơ hội để gặp, không phải áp lực." },
      "suc-khoe": { base: 4, text: "Cơ thể và tinh thần được nâng đỡ, hồi phục nhanh hơn. Lo xa và dựa dẫm quá mức là điều cần cân bằng.", advice: "Tận dụng năm tốt để chữa dứt điểm những vấn đề sức khỏe đã để lâu." },
    },
    dos: ["Học, thi, lấy chứng chỉ, xin học bổng", "Tìm một người thầy hoặc cố vấn", "Dành thời gian cho cha mẹ, người lớn tuổi"],
    donts: ["Dựa dẫm hoàn toàn vào người khác", "Ngủ quên trên chiến thắng cũ", "Chần chừ không dám bắt đầu"],
    month: "quý nhân, học hỏi và xin giúp đỡ",
  },
};
