import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { CONTROLLED_BY, GENERATED_BY } from "@/modules/phong-thuy/engine/bat-trach";
import { COMBOS } from "@/modules/sim-so/data/numbers";
import { CAR_COLORS, PLATE_COLORS } from "../data/plates";
import type { PlateArticleSlug } from "./articles-index";

const ELEMENTS: Element[] = ["kim", "moc", "thuy", "hoa", "tho"];

export const PLATE_ARTICLE_BODY: Record<PlateArticleSlug, ReactNode> = {
  "cau-tao-bien-so": (
    <>
      <P>Biển số xe ở Việt Nam gồm ba phần: mã tỉnh, sê-ri đăng ký và số thứ tự. Cách viết khác nhau một chút giữa ô tô và xe máy.</P>
      <Table head={["Phần", "Ô tô (ví dụ 51G-123.45)", "Xe máy (ví dụ 29-B1 123.45)"]} rows={[
        ["Mã tỉnh", "51: TP. Hồ Chí Minh", "29: Hà Nội"],
        ["Sê-ri", "G: một hoặc hai chữ cái", "B1: chữ cái kèm một chữ số"],
        ["Số thứ tự", "123.45: năm số (biển cũ có bốn số)", "123.45: năm số (biển cũ có bốn số)"],
      ]} />
      <H>Màu nền biển</H>
      <Table head={["Màu", "Dùng cho"]} rows={PLATE_COLORS.map((c) => [c.name, c.use])} />
      <H>Mã tỉnh</H>
      <P>Mỗi tỉnh, thành được cấp một hoặc vài mã hai số. Hà Nội và TP. Hồ Chí Minh có nhiều mã vì số lượng xe lớn. Bảng mã đầy đủ có ở trang Mã tỉnh của Kim Tuyền Thanh. Sau đợt sắp xếp đơn vị hành chính năm 2025, biển đã cấp vẫn giữ nguyên giá trị.</P>
      <H>Chữ cái có ý nghĩa gì</H>
      <P>Chữ cái trong sê-ri dùng để phân loại và đánh số đăng ký, không mang ý nghĩa trong quan niệm dân gian. Khi xem biển số, người ta chủ yếu để ý đến các chữ số.</P>
    </>
  ),
  "cach-xem-bien-so": (
    <>
      <P>Cách xem biển số trong dân gian khá giống xem sim: dựa vào cách đọc Hán Việt của con số, tổng nút và những cặp số quen thuộc. Phần được chú ý nhất là dãy số thứ tự (4 hoặc 5 số cuối).</P>
      <H>Số nút</H>
      <P>Cộng các chữ số của dãy số thứ tự, lấy hàng đơn vị. Ví dụ 123.45 có tổng 15, tức 5 nút; tổng 20 là 10 nút. Người chơi biển thường thích 9 và 10 nút. Một số nơi tính nút trên cả mã tỉnh; Kim Tuyền Thanh tính trên dãy số thứ tự vì đây là cách phổ biến hơn.</P>
      <H>Cặp số quen thuộc</H>
      <Table head={["Cặp", "Tên gọi"]} rows={COMBOS.filter((c) => c.code.length === 2).map((c) => [c.code, c.name])} />
      <H>Âm dương và ngũ hành</H>
      <P>Số lẻ là dương, số chẵn là âm; dãy số cân bằng được xem là hài hòa. Mỗi chữ số mang một hành theo Hà Đồ (1, 6 Thủy; 2, 7 Hỏa; 3, 8 Mộc; 4, 9 Kim; 5, 0 Thổ). Người kỹ tính so hành của các chữ số với mệnh của chủ xe.</P>
      <H>Những điều kiêng</H>
      <P>Có người ngại số 4 hay số 7 theo cách đọc âm, có người lại thích vì tứ quý, thần tài. Cùng một con số, mỗi vùng hiểu một khác. Không có cơ sở nào cho thấy biển số ảnh hưởng đến an toàn hay công việc của người lái.</P>
    </>
  ),
  "cac-dang-bien-dep": (
    <>
      <P>Biển “đẹp” được phân loại chủ yếu theo hình dạng dãy số thứ tự. Chúng dễ nhớ, hiếm, nên được nhiều người săn tìm.</P>
      <Table head={["Dạng", "Ví dụ", "Đặc điểm"]} rows={[
        ["Ngũ quý", "999.99", "Năm số giống nhau, hiếm nhất"],
        ["Tứ quý", "x88.88", "Bốn số cuối giống nhau"],
        ["Tam hoa", "xx6.66", "Ba số cuối giống nhau"],
        ["Sảnh tiến", "123.45, 567.89", "Cả dãy tăng đều từng bậc"],
        ["Số tiến", "xx7.89", "Ba số cuối tăng đều"],
        ["Số lặp", "x68.68", "Một cặp số lặp lại"],
        ["Số kép", "x11.88", "Hai cặp số đôi"],
        ["Số gánh", "123.21", "Đọc xuôi ngược như nhau"],
        ["Lộc phát, thần tài", "xxx.68, xxx.79", "Đuôi là cặp số mang ý đẹp"],
        ["Năm sinh", "x19.90", "Bốn số cuối là một năm"],
      ]} />
      <H>Giá trị thật của biển đẹp</H>
      <P>Một biển dễ nhớ giúp tìm xe trong bãi, giúp khách nhận ra xe của doanh nghiệp. Phần còn lại là sở thích và niềm vui riêng. Kim Tuyền Thanh không chấm điểm biển số và không xếp loại biển nào là “xấu”.</P>
    </>
  ),
  "que-kinh-dich-bien-so": (
    <>
      <P>Giống như với số điện thoại, người ta mượn cách lập quẻ theo con số của Mai Hoa Dịch Số để xem biển số. Chữ cái được bỏ qua, chỉ dùng các chữ số theo đúng thứ tự trên biển.</P>
      <H>Cách tính</H>
      <Table head={["Bước", "Cách tính", "Ví dụ 51G-123.45 (dãy 5112345)"]} rows={[
        ["Thượng quái", "Cộng nửa đầu của dãy số, chia 8 lấy dư (dư 0 lấy 8)", "5+1+1 = 7 → Cấn"],
        ["Hạ quái", "Cộng nửa sau, chia 8 lấy dư", "2+3+4+5 = 14, dư 6 → Khảm"],
        ["Hào động", "Cộng cả dãy, chia 6 lấy dư (dư 0 lấy 6)", "21, dư 3 → hào 3"],
      ]} />
      <P>Kết quả là quẻ Sơn Thủy Mông, hào 3 động biến thành Sơn Phong Cổ. Khi dãy số lẻ, nửa đầu ít hơn nửa sau một số.</P>
      <H>Nên hiểu thế nào</H>
      <P>Có nhiều cách chia khác: chỉ dùng số thứ tự, hoặc thêm giờ xem quẻ. Kết quả vì thế khác nhau giữa các nơi. Kinh Dịch nói về tình thế và cách ứng xử; quẻ của một biển số nên đọc như một lời nhắc để suy ngẫm, không phải lời phán về chiếc xe.</P>
    </>
  ),
  "mau-xe-hop-menh": (
    <>
      <P>Chọn màu xe theo mệnh dựa trên ngũ hành: màu của hành bản mệnh và hành sinh ra mệnh được xem là hợp; màu của hành khắc mệnh nên hạn chế. Mệnh ở đây là mệnh nạp âm theo năm sinh âm lịch.</P>
      <Table head={["Mệnh", "Màu bản mệnh", "Màu tương sinh", "Nên hạn chế"]} rows={ELEMENTS.map((e) => [ELEMENT_NAMES[e], CAR_COLORS[e].names, CAR_COLORS[GENERATED_BY[e]].names, CAR_COLORS[CONTROLLED_BY[e]].names])} />
      <H>Những điều thực tế</H>
      <Table head={["Yếu tố", "Điều nên biết"]} rows={[
        ["Dễ nhìn thấy", "Màu sáng như trắng, bạc, vàng dễ nhận ra hơn trên đường, nhất là lúc chạng vạng và trời mưa."],
        ["Nhiệt độ", "Xe màu tối hấp nhiệt nhiều hơn khi đỗ ngoài nắng."],
        ["Giữ vẻ sạch", "Bạc, ghi ít lộ bụi và vết xước nhỏ; đen bóng đẹp nhưng dễ lộ vết."],
        ["Bán lại", "Màu phổ biến (trắng, đen, bạc, xám) thường dễ bán lại hơn."],
      ]} />
      <H>Khi màu yêu thích không hợp mệnh</H>
      <P>Nếu bạn thích một màu thuộc hành khắc mệnh, hãy cứ chọn màu mình thích. Đi một chiếc xe làm mình vui có giá trị hơn một quy tắc chưa được kiểm chứng. Không cần dán thêm vật phẩm hay đổi màu xe để “hóa giải”.</P>
    </>
  ),
  "bien-dinh-danh-va-dau-gia": (
    <>
      <H>Biển số định danh</H>
      <P>Từ tháng 8 năm 2023, Việt Nam áp dụng biển số định danh: biển gắn với chủ xe thay vì gắn với chiếc xe. Khi bán hoặc đổi xe, chủ xe làm thủ tục thu hồi biển và biển được giữ lại để cấp cho xe khác của chính người đó trong một thời hạn nhất định. Nhờ vậy, người đã có một biển số ưng ý có thể dùng lâu dài.</P>
      <H>Đấu giá biển số</H>
      <P>Cũng từ năm 2023, biển số ô tô được đưa ra đấu giá trực tuyến. Người tham gia chọn biển trong danh sách, đặt cọc và trả giá. Những biển ngũ quý, sảnh tiến thường được trả giá rất cao. Trước khi tham gia, hãy đọc kỹ quy chế, tiền cọc và thời hạn làm thủ tục trên trang đấu giá chính thức.</P>
      <H>Bấm biển ngẫu nhiên</H>
      <P>Phần lớn người đăng ký xe vẫn nhận biển qua cách chọn ngẫu nhiên trên hệ thống. Kết quả là ngẫu nhiên thật, không có cách nào “chọn trước” một biển đẹp. Hãy cẩn thận với các dịch vụ hứa hẹn “bấm biển đẹp” có thu phí.</P>
      <P>Quy định về đăng ký xe có thể thay đổi; thông tin chính xác nhất là ở cơ quan công an nơi bạn đăng ký xe.</P>
    </>
  ),
  "binh-an-tren-duong": (
    <>
      <H>Tục cúng xe mới</H>
      <P>Nhiều gia đình có thói quen cúng khi nhận xe mới: một mâm lễ đơn giản gồm hoa, trái cây, nhang đèn, đặt trước đầu xe, để cầu mong đi đường bình an. Đây là nét văn hóa thể hiện sự cẩn trọng và lòng biết ơn. Làm hay không là tùy mỗi người; lễ đơn giản là đủ.</P>
      <H>Những điều thực sự giữ an toàn</H>
      <Table head={["Việc", "Vì sao"]} rows={[
        ["Bảo dưỡng định kỳ", "Phanh, lốp, đèn được kiểm tra thường xuyên giúp tránh hỏng hóc bất ngờ."],
        ["Thắt dây an toàn, đội mũ bảo hiểm đạt chuẩn", "Giảm mạnh mức độ chấn thương khi có va chạm."],
        ["Không lái xe khi đã uống rượu bia", "Rượu bia làm chậm phản xạ, và bị pháp luật nghiêm cấm."],
        ["Không dùng điện thoại khi lái", "Mất tập trung vài giây là đủ để không kịp xử lý tình huống."],
        ["Nghỉ ngơi khi đi đường dài", "Buồn ngủ khi lái nguy hiểm không kém say rượu."],
      ]} />
      <H>Biển đẹp, lái cẩn thận</H>
      <P>Một biển số đẹp có thể làm bạn vui mỗi lần nhìn thấy. Nhưng bình an trên đường đến từ chiếc xe được chăm sóc tốt và người lái tỉnh táo, tôn trọng luật giao thông.</P>
    </>
  ),
};
