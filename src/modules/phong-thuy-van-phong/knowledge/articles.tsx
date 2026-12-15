import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { STARS } from "@/modules/phong-thuy/engine/bat-trach";
import { PLANTS } from "../data/plants";
import { GOALS, plantFit } from "../engine/desk";
import type { OfficeArticleSlug } from "./articles-index";

const ELEMENTS: Element[] = ["kim", "moc", "thuy", "hoa", "tho"];
const starName = (id: string) => STARS.find((s) => s.id === id)?.name ?? id;

export const OFFICE_ARTICLE_BODY: Record<OfficeArticleSlug, ReactNode> = {
  "tu-tuong": (
    <>
      <P>Tứ tượng là bốn linh vật canh giữ bốn phương trong thiên văn cổ Trung Hoa: Thanh Long phương Đông, Bạch Hổ phương Tây, Chu Tước phương Nam, Huyền Vũ phương Bắc. Phái Hình thế mượn bốn hình ảnh này để mô tả một thế đất tốt: sau có núi dựa, trước có khoảng trống, hai bên có đồi che.</P>
      <H>Đặt vào bàn làm việc</H>
      <P>Khi ngồi vào bàn, bốn tượng không còn theo phương la bàn mà theo chính người ngồi:</P>
      <Table head={["Tượng", "Vị trí so với người ngồi", "Nên có", "Ví dụ ở văn phòng"]} rows={[
        ["Huyền Vũ", "Sau lưng", "Chỗ dựa vững, kín", "Tường, vách cao, tủ hồ sơ"],
        ["Chu Tước", "Trước mặt", "Khoảng trống thoáng, không chắn tầm nhìn", "Lối đi rộng, mặt bàn gọn"],
        ["Thanh Long", "Bên trái", "Cao hơn, động hơn một chút", "Kệ sách, đèn bàn, chậu cây"],
        ["Bạch Hổ", "Bên phải", "Thấp, tĩnh, gọn", "Khay giấy, điện thoại, đồ ít dùng"],
      ]} />
      <H>Câu “thà để Long cao ngàn trượng”</H>
      <P>Dân gian nói “thà để Thanh Long cao vạn trượng, không để Bạch Hổ ngóc đầu lên”. Ý là bên trái nên cao hơn bên phải. Ở bàn làm việc, điều này thường được hiểu là kệ cao, đèn đặt bên trái; bên phải để thoáng. Nếu bạn thuận tay trái, đặt chuột và giấy tờ hay dùng bên trái cho tiện cũng không sao: thuận tay quan trọng hơn quy ước.</P>
      <H>Vì sao còn hợp lý</H>
      <P>Tứ tượng thực chất mô tả một chỗ ngồi được che chắn phía sau, nhìn thấy phía trước. Tâm lý học môi trường gọi đó là thế “nhìn mà không bị nhìn” (prospect–refuge): người ta thường thấy dễ chịu hơn khi lưng có chỗ dựa và tầm nhìn mở ra phía trước. Đó là lý do bài học cổ này vẫn đáng tham khảo khi xếp chỗ ngồi.</P>
    </>
  ),
  "vi-tri-chu-dong": (
    <>
      <P>Vị trí chủ động (command position) là chỗ ngồi mà từ đó bạn nhìn thấy cửa ra vào nhưng không ngồi thẳng hàng với cửa. Đây là nguyên tắc được nhắc nhiều nhất trong phong thủy văn phòng, ở cả phái Hình thế lẫn phong thủy hiện đại.</P>
      <H>Ba điều cơ bản</H>
      <Table head={["Nên", "Tránh", "Lý do thực tế"]} rows={[
        ["Lưng tựa tường hoặc vách đặc", "Lưng quay ra lối đi, cửa ra vào, cửa sổ lớn", "Người đi lại sau lưng dễ làm giật mình, mất tập trung"],
        ["Nhìn thấy cửa, chéo góc với cửa", "Ngồi thẳng trục cửa", "Luồng người, gió, tiếng ồn dồn thẳng vào bàn"],
        ["Khoảng trống trước mặt", "Mặt sát tường, sát vách", "Tầm mắt có chỗ nghỉ, đỡ bí bách"],
      ]} />
      <H>Khi không chọn được chỗ</H>
      <P>Văn phòng mở thường xếp chỗ sẵn. Nếu phải ngồi quay lưng ra lối đi, bạn có thể dùng ghế lưng cao, đặt một kệ thấp hoặc chậu cây phía sau để tạo cảm giác có chỗ dựa. Nếu không nhìn thấy cửa, một chiếc gương nhỏ trên bàn đủ để biết ai đang đến. Những điều chỉnh nhỏ này không cần xin phép ai, cũng không tốn kém.</P>
      <H>Đừng quên công thái học</H>
      <P>Chỗ ngồi tốt còn là chỗ ngồi đúng tư thế: mép trên màn hình ngang hoặc thấp hơn tầm mắt một chút, màn hình cách mắt khoảng một sải tay, khuỷu tay gần vuông góc, bàn chân đặt chạm sàn. Ánh sáng chiếu từ bên cạnh thay vì sau lưng hay thẳng vào mắt. Một chỗ “hợp phong thủy” mà khiến bạn mỏi cổ mỗi ngày thì chưa phải chỗ tốt.</P>
    </>
  ),
  "huong-ngoi-theo-tuoi": (
    <>
      <P>Theo Bát Trạch, mỗi người có một cung phi tính từ năm sinh và giới tính, cho ra bốn hướng tốt và bốn hướng kém. Với bàn làm việc, hướng được xét là hướng bạn nhìn khi ngồi, tức hướng mặt, không phải hướng lưng ghế.</P>
      <H>Chọn hướng theo mục tiêu</H>
      <P>Bốn hướng tốt mang bốn sắc thái khác nhau. Kim Tuyền Thanh xếp thứ tự ưu tiên theo việc bạn cần nhất:</P>
      <Table head={["Mục tiêu", "Phù hợp với", "Thứ tự ưu tiên"]} rows={GOALS.map((g) => [g.name, g.about, g.order.map(starName).join(" → ")])} />
      <H>Bốn sao tốt nói gì</H>
      <Table head={["Sao", "Quan niệm", "Hợp với"]} rows={STARS.filter((s) => s.good).map((s) => [s.name, s.meaning, s.suits])} />
      <H>Xác định hướng ngồi</H>
      <P>Đứng sau ghế, nhìn theo hướng mặt khi bạn ngồi làm việc, cầm la bàn (hoặc ứng dụng la bàn trên điện thoại) song song mặt đất, tránh xa máy tính và đồ kim loại khoảng nửa mét. Số độ đọc được là hướng ngồi. Nếu kết quả nằm sát ranh giới hai hướng, nên đo lại ở vài điểm.</P>
      <H>Hướng chỉ là một yếu tố</H>
      <P>Khi hướng tốt buộc bạn quay lưng ra cửa, chói nắng hay ngồi sát nhà vệ sinh, hãy ưu tiên chỗ ngồi chủ động và ánh sáng trước. Trong phong thủy, hình thế (bố cục thực tế) thường được xem là gốc, lý khí (phương hướng) là phần tinh chỉnh.</P>
    </>
  ),
  "phong-giam-doc": (
    <>
      <P>Phòng giám đốc là nơi ra quyết định và tiếp khách quan trọng, nên được bàn nhiều trong phong thủy văn phòng. Phần lớn lời khuyên xoay quanh một ý: người đứng đầu cần chỗ ngồi vững, kín đáo và nhìn bao quát.</P>
      <H>Vị trí phòng</H>
      <P>Quan niệm truyền thống chuộng phòng nằm sâu bên trong, xa cửa chính, không nằm cuối hành lang dài thẳng tắp, không sát nhà vệ sinh hay thang máy. Lý do thực tế: yên tĩnh, ít người qua lại, cuộc trao đổi riêng không bị nghe thấy.</P>
      <H>Bàn và ghế</H>
      <Table head={["Phần", "Quan niệm", "Thực tế"]} rows={[
        ["Sau lưng", "Tường đặc, có thể treo tranh núi", "Không ai đi sau lưng, không lộ màn hình"],
        ["Trước mặt", "Khoảng trống rộng (minh đường)", "Đủ chỗ cho ghế khách, đi lại thoải mái"],
        ["Ghế", "Lưng cao, có tay vịn", "Đỡ lưng tốt khi ngồi lâu"],
        ["Bàn", "Chắc chắn, góc bo tròn", "Không va vào góc nhọn"],
        ["Ghế khách", "Thấp hơn hoặc ngang ghế chủ", "Đừng để khách ngồi ngược sáng khó nhìn mặt"],
      ]} />
      <H>Những điều thường được khuyên tránh</H>
      <P>Ngồi quay lưng ra cửa sổ lớn, dưới xà ngang lộ, đối diện thẳng cửa ra vào; bàn kê chéo khiến sau lưng trống. Phòng quá rộng mà ít đồ cũng được cho là “tán khí”, thực tế là khó tạo không khí ấm cúng khi tiếp khách.</P>
      <H>Một lời nhắc</H>
      <P>Uy tín của người lãnh đạo đến từ cách làm việc với con người. Phòng ngồi đẹp giúp tạo ấn tượng, nhưng không thay được quyết định tốt. Không cần mua tượng, đá hay vật phẩm đắt tiền để “trấn” văn phòng.</P>
    </>
  ),
  "cay-xanh-van-phong": (
    <>
      <P>Cây xanh là cách đơn giản nhất để văn phòng có sức sống. Phong thủy gắn mỗi loại cây với một hoặc vài hành theo màu lá, màu hoa, dáng cây; người ta thường chọn cây có hành bản mệnh hoặc hành sinh ra mệnh mình.</P>
      <H>Cây theo mệnh</H>
      <P>Bảng dưới đây liệt kê những cây trong danh sách của Kim Tuyền Thanh được xem là hợp với từng mệnh (có hành bản mệnh hoặc hành sinh ra mệnh):</P>
      <Table head={["Mệnh", "Cây hợp"]} rows={ELEMENTS.map((e) => [ELEMENT_NAMES[e], PLANTS.filter((p) => plantFit(e, p) === "hop").map((p) => p.name).join(", ")])} />
      <H>Chọn theo ánh sáng trước</H>
      <P>Cây hợp mệnh mà héo vì thiếu nắng thì không còn ý nghĩa. Chỗ xa cửa sổ, chỉ có đèn: chọn cây chịu bóng như lưỡi hổ, kim tiền, trầu bà, ngọc ngân. Gần cửa sổ có ánh sáng gián tiếp: hồng môn, lan ý, lan hồ điệp. Sen đá và xương rồng cần nắng trực tiếp, đặt trong phòng máy lạnh thường không sống lâu.</P>
      <H>Lưu ý an toàn</H>
      <P>Nhiều cây cảnh phổ biến chứa tinh thể canxi oxalat (trầu bà, lan ý, vạn lộc, hồng môn, ngọc ngân): nhai phải sẽ rát miệng, cần để xa tầm với trẻ nhỏ và thú cưng nếu bạn làm việc ở nhà. Xương rồng có gai nên tránh đặt sát chỗ tay hay với tới. Nước trong bình thủy canh cần thay định kỳ để không thành chỗ muỗi đẻ.</P>
      <H>Cây lọc không khí đến đâu</H>
      <P>Thí nghiệm của NASA năm 1989 cho thấy cây hút được một số chất bay hơi trong buồng kín nhỏ. Các tổng hợp về sau (như Cummings và Waring, 2019) tính ra rằng trong một căn phòng thật, cần hàng trăm chậu cây mới bằng hiệu quả của thông gió bình thường. Vì vậy, hãy xem cây là thứ làm không gian dễ chịu hơn, còn chất lượng không khí trông vào việc mở cửa, quạt thông gió và máy lọc.</P>
    </>
  ),
  "lam-viec-tai-nha": (
    <>
      <P>Làm việc tại nhà khiến ranh giới giữa nghỉ ngơi và công việc mờ đi. Phong thủy và kinh nghiệm thực tế gặp nhau ở chỗ: nên có một góc riêng, ổn định, dành cho công việc.</P>
      <H>Chọn góc</H>
      <Table head={["Nên", "Tránh", "Vì sao"]} rows={[
        ["Góc phòng khách, phòng làm việc riêng, hốc tường gần cửa sổ", "Đặt bàn làm việc trên giường hoặc ngay cạnh giường", "Giường gắn với nghỉ ngơi; làm việc trên giường dễ khó ngủ, đau lưng"],
        ["Lưng tựa tường, nhìn ra phòng", "Quay lưng ra cửa phòng", "Người nhà đi vào không làm bạn giật mình"],
        ["Ánh sáng chiếu bên cạnh", "Ngồi ngược sáng hoặc màn hình đối cửa sổ", "Khi họp trực tuyến, mặt bạn không bị tối; màn hình không bị chói"],
        ["Phông nền gọn", "Phía sau là đống đồ, quần áo phơi", "Đồng nghiệp nhìn thấy khi bật camera"],
      ]} />
      <H>Ranh giới trong ngày</H>
      <P>Một thói quen đánh dấu đầu và cuối ngày làm việc (dọn bàn, tắt đèn bàn, gập máy) giúp đầu óc chuyển trạng thái, giống như bước ra khỏi văn phòng. Nếu không có phòng riêng, một tấm bình phong hay kệ sách ngăn đôi cũng đủ tạo cảm giác “đang ở chỗ làm”.</P>
      <H>Hướng ngồi ở nhà</H>
      <P>Bạn có thể dùng công cụ xem bàn làm việc của Kim Tuyền Thanh để tìm hướng hợp tuổi trong góc làm việc ở nhà. Khi hướng tốt không khả thi, ưu tiên chỗ yên tĩnh và đủ sáng.</P>
    </>
  ),
  "khoa-hoc-va-van-phong": (
    <>
      <P>Một số lời khuyên phong thủy văn phòng trùng với kết quả nghiên cứu về môi trường làm việc. Phần còn lại, đặc biệt là phương hướng theo tuổi, chưa được kiểm chứng. Bài này tóm lại những gì có cơ sở để bạn biết nên ưu tiên điều gì.</P>
      <H>Ánh sáng</H>
      <P>Ánh sáng tự nhiên và tầm nhìn ra ngoài cửa sổ thường gắn với cảm giác dễ chịu và giấc ngủ tốt hơn ở nhân viên văn phòng. Ánh sáng chiếu từ bên cạnh giảm chói màn hình. Đây là cơ sở thực tế cho lời khuyên “văn phòng phải sáng sủa”.</P>
      <H>Tiếng ồn và sự riêng tư</H>
      <P>Các khảo sát về văn phòng mở cho thấy tiếng nói chuyện và việc bị nhìn thấy liên tục là nguồn phàn nàn lớn, ảnh hưởng đến khả năng tập trung. Lời khuyên “lưng có chỗ dựa, không ngồi giữa lối đi” giải quyết đúng điều này.</P>
      <H>Cây xanh</H>
      <P>Có bằng chứng cây xanh giúp người làm việc thấy dễ chịu và hài lòng hơn với chỗ ngồi. Tác dụng lọc không khí của vài chậu cây thì rất nhỏ so với thông gió.</P>
      <H>Tư thế và vận động</H>
      <P>Ngồi lâu một tư thế là nguyên nhân phổ biến của mỏi cổ vai gáy. Chỉnh màn hình, ghế, và đứng dậy đi lại sau mỗi khoảng một giờ có ích hơn mọi cách bài trí.</P>
      <H>Gọn gàng</H>
      <P>Nghiên cứu về sự bừa bộn cho thấy nhiều vật thể trong tầm mắt cạnh tranh sự chú ý. Phong thủy gọi đó là khí bị tắc; khoa học gọi là quá tải thị giác. Cùng một lời khuyên: dọn bàn.</P>
      <H>Vậy nên ưu tiên gì</H>
      <Table head={["Thứ tự", "Việc nên làm", "Cơ sở"]} rows={[
        ["1", "Đủ sáng, không chói, thoáng khí", "Có nghiên cứu ủng hộ"],
        ["2", "Ghế, bàn, màn hình đúng tư thế", "Có nghiên cứu ủng hộ"],
        ["3", "Lưng có chỗ dựa, thấy được lối vào", "Hợp tâm lý, phong thủy cũng khuyên"],
        ["4", "Bàn gọn, có cây xanh", "Hợp tâm lý, phong thủy cũng khuyên"],
        ["5", "Hướng ngồi hợp tuổi, màu hợp mệnh", "Quan niệm truyền thống, để tham khảo"],
      ]} />
    </>
  ),
};
