import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { DIRECTIONS, HOANG_OC, HOANG_OC_GOOD, KUA_NAMES, MOUNTAINS, STARS, elementColors, starsFor } from "../engine/bat-trach";
import type { FengShuiArticleSlug } from "./articles-index";

const ELEMENTS: Element[] = ["kim", "moc", "thuy", "hoa", "tho"];
const KUAS = [1, 9, 3, 4, 6, 7, 2, 8];

export const FENGSHUI_ARTICLE_BODY: Record<FengShuiArticleSlug, ReactNode> = {
  "phong-thuy-la-gi": (
    <>
      <P>Phong thủy nghĩa đen là gió và nước. Sách Táng thư đời Tấn viết: khí gặp gió thì tan, gặp nước thì dừng; người xưa tìm chỗ làm cho khí tụ lại, gọi là phong thủy. Ban đầu đây là thuật chọn đất làm mộ và dựng nhà, sau mở rộng sang bố trí bên trong ngôi nhà.</P>
      <H>Hai nhánh lớn</H>
      <P>Phái Hình thế xem hình dáng núi sông, đường sá, nhà cửa xung quanh: sau lưng có chỗ dựa, trước mặt thoáng đãng, hai bên có che chắn. Phái Lý khí dùng la bàn, bát quái, ngũ hành để tính phương hướng; Bát Trạch và Huyền Không Phi Tinh thuộc nhánh này.</P>
      <H>Bát Trạch ở Việt Nam</H>
      <P>Bát Trạch là trường phái phổ biến nhất ở Việt Nam vì dễ áp dụng: mỗi người có một cung phi theo năm sinh và giới tính, từ đó có bốn hướng tốt, bốn hướng kém. Kim Tuyền Thanh dùng Bát Trạch cho phần xem hướng nhà.</P>
      <H>Nên hiểu thế nào</H>
      <P>Nhiều lời khuyên phong thủy trùng với kinh nghiệm xây dựng: nhà có chỗ dựa vững, đón nắng gió hợp lý, lối đi thông thoáng. Phần tính hướng theo tuổi là quan niệm truyền thống, chưa được khoa học kiểm chứng. Hãy dùng phong thủy như một lăng kính để cân nhắc, không phải nỗi lo khiến mình phải đập phá, sửa chữa tốn kém.</P>
    </>
  ),
  "bat-trach": (
    <>
      <P>Bát Trạch chia không gian quanh tâm nhà thành tám hướng, mỗi hướng ứng với một quẻ của Hậu Thiên bát quái. Với mỗi cung phi, tám hướng nhận tám sao (du niên): bốn sao tốt và bốn sao kém.</P>
      <Table head={["Sao", "Chữ Hán", "Loại", "Quan niệm", "Hợp với"]} rows={STARS.map((s) => [s.name, s.han, s.good ? "Tốt" : "Kém", s.meaning, s.suits])} />
      <H>Bảng tám cung</H>
      <P>Mỗi hàng là một cung phi, mỗi cột là một hướng, ô là sao của hướng ấy.</P>
      <Table head={["Cung", ...DIRECTIONS.map((d) => d.name)]} rows={KUAS.map((k) => [KUA_NAMES[k], ...starsFor(k).map((s) => s.star.name)])} />
      <H>Hai cách dùng</H>
      <P>Cách thứ nhất xét theo người: lấy cung phi của gia chủ để chọn hướng cửa, hướng giường, hướng bàn làm việc. Cách thứ hai xét theo nhà: hướng tọa (lưng nhà) cho ra trạch quái, từ đó biết khu nào trong nhà tốt, khu nào kém. Nhà hợp người khi hai bên cùng nhóm Đông tứ hoặc Tây tứ.</P>
      <H>Tọa hung hướng cát</H>
      <P>Một nguyên tắc riêng của Bát Trạch dành cho bếp: bếp đặt ở khu hướng kém (tọa hung) để đè cái xấu, còn hướng bếp nhìn về hướng tốt (hướng cát). Nhà vệ sinh, kho cũng nên dồn về khu hướng kém để dành khu tốt cho cửa, phòng ngủ, phòng khách.</P>
    </>
  ),
  "dong-tay-tu-menh": (
    <>
      <P>Cung phi (quái mệnh) tính từ năm sinh âm lịch và giới tính. Tám cung chia làm hai nhóm:</P>
      <Table head={["Nhóm", "Các cung", "Bốn hướng hợp"]} rows={[
        ["Đông tứ mệnh", "Khảm, Ly, Chấn, Tốn", "Bắc, Nam, Đông, Đông Nam"],
        ["Tây tứ mệnh", "Càn, Khôn, Cấn, Đoài", "Tây Bắc, Tây Nam, Đông Bắc, Tây"],
      ]} />
      <H>Cách tính</H>
      <P>Cung phi đi theo chu kỳ 9 năm. Với nam, số quẻ giảm dần mỗi năm; với nữ, tăng dần. Lấy mốc năm 1990: nam là Khảm (1), nữ là số 5. Số 5 không có quẻ ở Bát Trạch: nam quy về Khôn, nữ quy về Cấn. Số quẻ đổi ra cung theo Lạc Thư: 1 Khảm, 2 Khôn, 3 Chấn, 4 Tốn, 6 Càn, 7 Đoài, 8 Cấn, 9 Ly.</P>
      <H>Năm âm lịch</H>
      <P>Năm sinh dùng để tính là năm âm lịch. Người sinh tháng 1 hoặc đầu tháng 2 dương lịch, trước Tết, thuộc năm âm lịch trước. Kim Tuyền Thanh tự đổi ngày sinh dương lịch ra năm âm theo múi giờ Việt Nam.</P>
      <H>Cung phi khác mệnh nạp âm</H>
      <P>Hay có nhầm lẫn: “mệnh Thổ” người ta nói khi chọn màu là mệnh nạp âm (như Lộ Bàng Thổ), tính từ can chi năm sinh, giống nhau cho nam và nữ. Cung phi là quẻ Bát Trạch, khác nhau giữa nam và nữ cùng năm. Hướng nhà dùng cung phi; màu sắc thường dùng nạp âm.</P>
      <P>Xem bảng cung mệnh theo từng năm sinh ở trang Tra cung mệnh.</P>
    </>
  ),
  "xac-dinh-huong-nha": (
    <>
      <P>Hướng nhà là hướng bạn nhìn ra khi đứng trong nhà, quay mặt ra cửa chính hoặc mặt tiền. Hướng ngược lại, phía lưng nhà, gọi là hướng tọa.</P>
      <H>Cách đo</H>
      <P>Dùng la bàn hoặc ứng dụng la bàn trên điện thoại (đã hiệu chỉnh). Đứng ở ngưỡng cửa hoặc giữa nhà, mặt nhìn thẳng ra ngoài, đọc số độ. Đo ba lần ở ba chỗ khác nhau rồi lấy số gần nhau nhất. Tránh đứng cạnh cửa sắt, xe máy, tủ lạnh hay dây điện vì kim loại và từ trường làm lệch kim.</P>
      <P>Với nhà ống mặt tiền hẹp, hướng nhà thường là hướng mặt tiền ra đường. Với căn hộ chung cư, nhiều người lấy hướng ban công hoặc cửa sổ lớn; có người lấy hướng cửa vào căn hộ. Hai cách cho kết quả khác nhau, nên ghi chú rõ mình đo theo cách nào.</P>
      <H>Tám cung và 24 sơn</H>
      <P>Mỗi cung rộng 45°. Bắc là 337,5°–22,5°, Đông Bắc 22,5°–67,5°, và cứ thế theo chiều kim đồng hồ. Mỗi cung lại chia ba sơn, mỗi sơn 15°, tổng cộng 24 sơn:</P>
      <Table head={["Cung", "Ba sơn", "Khoảng độ"]} rows={DIRECTIONS.map((d, i) => [d.name, MOUNTAINS.slice(i * 3, i * 3 + 3).join(", "), `${((d.angle - 22.5 + 360) % 360).toString().replace(".", ",")}° – ${(d.angle + 22.5).toString().replace(".", ",")}°`])} />
      <H>Ranh giới</H>
      <P>Hướng nằm sát ranh giới hai cung (trong vòng vài độ) được gọi là phạm không vong và thường được khuyên tránh. Lý do thực tế: chỉ cần đo lệch một chút là đã sang cung khác, nên kết luận không chắc chắn. Kim Tuyền Thanh sẽ nhắc khi số độ bạn nhập cách ranh giới dưới 3°.</P>
    </>
  ),
  "tuoi-lam-nha": (
    <>
      <P>Ở Việt Nam, trước khi động thổ, nhiều gia đình xem tuổi người đứng tên làm nhà theo ba tục lệ: Kim Lâu, Hoang Ốc và Tam Tai. Tất cả đều tính theo tuổi mụ, tức tuổi âm lịch cộng một.</P>
      <H>Kim Lâu</H>
      <P>Lấy tuổi mụ chia 9. Dư 1, 3, 6 hoặc 8 thì theo tục lệ là phạm Kim Lâu, được khuyên tránh làm nhà và cưới hỏi trong năm đó. Ví dụ tuổi mụ 37: 37 chia 9 dư 1, phạm Kim Lâu.</P>
      <H>Hoang Ốc</H>
      <P>Sáu cung xếp theo vòng tròn:</P>
      <Table head={["Cung", "Theo tục lệ"]} rows={HOANG_OC.map((h, i) => [h, HOANG_OC_GOOD[i] ? "Được coi là tốt" : "Được coi là nên tránh"])} />
      <P>Tuổi 10 đặt ở Nhất Cát, 20 ở Nhì Nghi, 30 ở Tam Địa Sát, cứ mỗi chục tuổi sang một cung. Sau đó đếm tiếp mỗi năm lẻ một cung. Ví dụ tuổi 37: 30 ở Tam Địa Sát, đếm thêm 7 cung thì đến Tứ Tấn Tài.</P>
      <H>Tam Tai</H>
      <P>Mỗi nhóm tam hợp có ba năm liền gọi là Tam Tai: tuổi Thân, Tý, Thìn gặp năm Dần, Mão, Thìn; tuổi Dần, Ngọ, Tuất gặp năm Thân, Dậu, Tuất; tuổi Hợi, Mão, Mùi gặp năm Tỵ, Ngọ, Mùi; tuổi Tỵ, Dậu, Sửu gặp năm Hợi, Tý, Sửu.</P>
      <H>Mượn tuổi</H>
      <P>Khi năm định làm nhà không hợp, nhiều gia đình nhờ một người thân hợp tuổi đứng ra làm lễ động thổ, gọi là mượn tuổi. Khi xong, người mượn tuổi làm thủ tục “bán” lại nhà tượng trưng cho gia chủ.</P>
      <H>Nên hiểu thế nào</H>
      <P>Đây là tục lệ văn hóa, không có cơ sở khoa học. Nếu cả nhà thấy yên tâm hơn khi chọn năm đẹp hoặc mượn tuổi, đó là điều tốt. Nhưng đừng để tục lệ khiến mình lỡ thời điểm thuận lợi về tài chính, giấy phép hay thời tiết.</P>
    </>
  ),
  "mau-sac-ngu-hanh": (
    <>
      <P>Khi chọn màu sơn, màu nội thất hay màu xe, người Việt thường nhìn vào mệnh ngũ hành theo nạp âm của năm sinh. Nguyên tắc: màu của chính hành mình (bản mệnh) và màu của hành sinh ra mình (tương sinh) là hợp; màu của hành khắc mình nên dùng ít.</P>
      <Table head={["Mệnh", "Màu bản mệnh", "Màu tương sinh", "Màu nên dùng ít"]} rows={ELEMENTS.map((e) => { const c = elementColors(e); return [ELEMENT_NAMES[e], c.own, c.support, c.avoid]; })} />
      <H>Vòng tương sinh, tương khắc</H>
      <P>Tương sinh: Mộc sinh Hỏa, Hỏa sinh Thổ, Thổ sinh Kim, Kim sinh Thủy, Thủy sinh Mộc. Tương khắc: Mộc khắc Thổ, Thổ khắc Thủy, Thủy khắc Hỏa, Hỏa khắc Kim, Kim khắc Mộc.</P>
      <H>Áp dụng mềm dẻo</H>
      <P>Một ngôi nhà có nhiều người với nhiều mệnh khác nhau. Màu tường chính nên trung tính, sáng, hợp với ánh sáng thực tế; màu theo mệnh có thể đưa vào đồ trang trí, rèm, gối, tranh. Đừng sơn cả căn phòng một màu đậm chỉ vì hợp mệnh nếu nó làm phòng tối và bí.</P>
    </>
  ),
  "ngoi-nha-tot": (
    <>
      <P>Nhiều điều phong thủy khuyên có lý do rất thực tế. Khi hiểu lý do, ta biết điều gì nên giữ, điều gì có thể linh hoạt.</P>
      <Table head={["Quan niệm", "Lý do thực tế"]} rows={[
        ["Nhà có hậu chẩm (chỗ dựa) phía sau", "Lưng nhà kín, tránh gió lạnh và người lạ từ phía sau"],
        ["Trước nhà có minh đường thoáng", "Đón ánh sáng, gió và tầm nhìn"],
        ["Tránh cửa chính thẳng cửa sau", "Tránh gió lùa, giữ kín đáo"],
        ["Bếp không đối bồn rửa, không dưới cửa sổ", "Lửa ổn định, an toàn, bếp gọn"],
        ["Không đặt giường dưới xà", "Tâm lý dễ chịu, dễ ngủ"],
        ["Nhà vệ sinh không ở giữa nhà", "Thông gió, tránh mùi"],
        ["Nhà sạch, gọn, nhiều cây xanh", "Sức khỏe và tinh thần tốt hơn"],
      ]} />
      <H>Khí hậu Việt Nam</H>
      <P>Ở miền Bắc và miền Trung, nhà hướng Nam, Đông Nam được ưa chuộng vì mát về mùa hè, tránh gió mùa đông bắc lạnh về mùa đông. Nhà hướng Tây thường nóng buổi chiều. Đây là kiến thức khí hậu, và khi chọn nhà nên cân nhắc cùng với hướng hợp tuổi.</P>
      <H>Khi không chọn được hướng</H>
      <P>Phần lớn chúng ta mua nhà theo vị trí, giá và nhu cầu, không theo hướng. Khi đó hãy tập trung vào những gì sửa được: bố trí giường, bàn làm việc, bàn thờ, bếp; giữ nhà sáng, thoáng. Không cần phá dỡ hay mua vật phẩm đắt tiền để “hóa giải”.</P>
    </>
  ),
};
