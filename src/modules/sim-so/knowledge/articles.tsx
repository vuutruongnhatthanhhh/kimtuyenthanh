import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { TRIGRAMS } from "@/modules/kinh-dich/data/trigrams";
import { CONTROLLED_BY, GENERATED_BY } from "@/modules/phong-thuy/engine/bat-trach";
import { CARRIERS, COMBOS, DIGITS, PATTERN_INFO, PREFIX_CHANGES } from "../data/numbers";
import type { SimArticleSlug } from "./articles-index";

const ELEMENTS: Element[] = ["kim", "moc", "thuy", "hoa", "tho"];
const digitsOf = (e: Element) => DIGITS.filter((d) => d.element === e).map((d) => d.d).join(", ");

export const SIM_ARTICLE_BODY: Record<SimArticleSlug, ReactNode> = {
  "y-nghia-cac-con-so": (
    <>
      <P>Phần lớn ý nghĩa con số mà người Việt quen dùng đến từ cách đọc Hán Việt và từ thói quen buôn bán của cộng đồng người Hoa, nhất là người Quảng Đông. Một con số được coi là đẹp vì cách đọc của nó gần với một chữ mang ý tốt: bát gần phát, lục gần lộc.</P>
      <Table head={["Số", "Hán Việt", "Thường hiểu là", "Ghi chú"]} rows={DIGITS.map((d) => [String(d.d), d.han, d.word, d.folk])} />
      <H>Cùng một số, nhiều cách hiểu</H>
      <P>Số 7 bị một số người ngại vì “thất”, nhưng lại nằm trong 79 “thần tài lớn”. Số 4 bị kiêng ở nơi này, lại được ưa trong “tứ quý” ở nơi khác. Người phương Tây chuộng số 7, ngại số 13. Ý nghĩa con số vì thế là chuyện văn hóa và thói quen, không phải quy luật.</P>
      <H>Cặp số quen thuộc</H>
      <Table head={["Cặp", "Tên gọi", "Giải thích"]} rows={COMBOS.map((c) => [c.code, c.name, c.about])} />
      <H>Nên hiểu thế nào</H>
      <P>Một con số đẹp có thể làm bạn vui mỗi lần đọc, dễ nhớ với khách hàng. Đó là giá trị có thật. Nhưng không có bằng chứng nào cho thấy một dãy số làm thay đổi công việc, sức khỏe hay tiền bạc của người dùng nó.</P>
    </>
  ),
  "que-kinh-dich-sim": (
    <>
      <P>Cách lập quẻ từ số điện thoại mượn phương pháp “lấy số lập quẻ” của Mai Hoa Dịch Số, tương truyền do Thiệu Ung đời Tống đặt ra. Mai Hoa cho phép lập quẻ từ bất kỳ con số nào: thời gian, số chữ, số vật thấy trước mắt. Người xem sim áp dụng cho mười chữ số.</P>
      <H>Ba bước</H>
      <Table head={["Bước", "Cách tính", "Ví dụ với 0912 345 678"]} rows={[
        ["Thượng quái", "Cộng năm số đầu, chia 8 lấy dư (dư 0 lấy 8)", "0+9+1+2+3 = 15, dư 7 → Cấn"],
        ["Hạ quái", "Cộng năm số sau, chia 8 lấy dư", "4+5+6+7+8 = 30, dư 6 → Khảm"],
        ["Hào động", "Cộng cả mười số, chia 6 lấy dư (dư 0 lấy 6)", "45, dư 3 → hào 3 động"],
      ]} />
      <P>Kết quả: Cấn trên, Khảm dưới là quẻ Sơn Thủy Mông; hào 3 động biến thành Sơn Phong Cổ.</P>
      <H>Số Tiên Thiên của tám quẻ</H>
      <Table head={["Số", "Quẻ", "Tượng", "Hành"]} rows={[...TRIGRAMS].sort((a, b) => a.xian - b.xian).map((t) => [String(t.xian), t.name, t.image, t.element])} />
      <H>Các biến thể</H>
      <P>Có trang chia dãy số làm đôi theo cách khác, có trang bỏ số 0 đầu, có trang lấy cả số giờ hiện tại để tính hào động. Vì vậy cùng một số, mỗi nơi có thể cho ra một quẻ khác. Kim Tuyền Thanh dùng cách phổ biến nhất ở trên và ghi rõ từng bước để bạn tự kiểm tra.</P>
      <H>Đọc quẻ thế nào</H>
      <P>Mỗi quẻ trong Kinh Dịch là một tình thế, có lúc thuận, lúc cần kiên nhẫn. Không có quẻ nào là “xấu tuyệt đối”: quẻ Khốn dạy giữ mình lúc khó, quẻ Bĩ dạy chờ thời. Xem quẻ của số điện thoại nên coi như một lời nhắc để suy ngẫm, không phải lời phán về người dùng số.</P>
    </>
  ),
  "ngu-hanh-con-so": (
    <>
      <P>Hà Đồ là đồ hình cổ gắn mười con số với năm phương và năm hành. Các số đi thành cặp sinh – thành: số 1 đến 5 là số sinh, cộng 5 thành số thành 6 đến 10. Số 0 trong điện thoại được coi là 10.</P>
      <Table head={["Hành", "Các số", "Phương"]} rows={[["Thủy", digitsOf("thuy"), "Bắc"], ["Hỏa", digitsOf("hoa"), "Nam"], ["Mộc", digitsOf("moc"), "Đông"], ["Kim", digitsOf("kim"), "Tây"], ["Thổ", digitsOf("tho"), "Trung tâm"]]} />
      <H>So với mệnh</H>
      <P>Mệnh ở đây là mệnh nạp âm theo năm sinh âm lịch (ví dụ Canh Ngọ 1990 là Lộ Bàng Thổ). Theo quan niệm, số mang hành của mệnh hoặc hành sinh ra mệnh là tương hợp; số mang hành khắc mệnh thì nên ít.</P>
      <Table head={["Mệnh", "Số cùng hành", "Số sinh mệnh", "Số khắc mệnh"]} rows={ELEMENTS.map((e) => [ELEMENT_NAMES[e], digitsOf(e), digitsOf(GENERATED_BY[e]), digitsOf(CONTROLLED_BY[e])])} />
      <H>Có cách tính khác</H>
      <P>Một số nơi lấy hành theo Lạc Thư hoặc theo tổng nút, nên kết quả khác nhau. Kim Tuyền Thanh dùng Hà Đồ vì đây là cách phổ biến và minh bạch nhất. Dù tính cách nào, đó vẫn là quan niệm truyền thống.</P>
    </>
  ),
  "am-duong-va-nut": (
    <>
      <H>Âm dương</H>
      <P>Theo Kinh Dịch, số lẻ là dương (1, 3, 5, 7, 9), số chẵn là âm (0, 2, 4, 6, 8). Người xem sim thường chuộng dãy số mà số lẻ và số chẵn gần ngang nhau, gọi là âm dương cân bằng. Một số nơi còn xét theo giới tính: nam nghiêng dương, nữ nghiêng âm một chút.</P>
      <H>Số nút</H>
      <P>Nút là tổng các chữ số, chỉ lấy hàng đơn vị. Ví dụ tổng 45 là 5 nút, tổng 50 là 10 nút. Cách tính này phổ biến trong dân gian khi xem biển số xe và số điện thoại; 9 và 10 nút được ưa nhất, coi là “đầy đủ”.</P>
      <Table head={["Nút", "Cách hiểu dân gian"]} rows={[
        ["9", "Số lớn nhất của các số đơn, gợi sự trọn vẹn"],
        ["10", "Tròn đầy, viên mãn"],
        ["8", "Phát, được ưa gần như 9 và 10"],
        ["1–7", "Không có ý xấu; chỉ là ít được săn tìm"],
      ]} />
      <H>Thực chất</H>
      <P>Cả âm dương lẫn số nút đều là phép cộng, đếm đơn giản. Chúng giúp việc chọn số thêm thú vị, nhưng không nên vì một vài nút mà bỏ một số dễ nhớ, phù hợp với mình.</P>
    </>
  ),
  "cac-dang-sim-dep": (
    <>
      <P>Sim “đẹp” trên thị trường chủ yếu được phân loại theo hình dạng đuôi số. Giá trị của chúng đến từ việc dễ nhớ và hiếm, sau đó mới đến ý nghĩa.</P>
      <Table head={["Dạng", "Ví dụ", "Đặc điểm"]} rows={PATTERN_INFO.map((p) => [p.name, p.example, p.about])} />
      <H>Vì sao dễ nhớ lại quan trọng</H>
      <P>Với người kinh doanh, khách hàng nhớ được số là có thể gọi lại. Đuôi lặp, tiến hay năm sinh giúp người nghe nhớ số sau một lần đọc. Đây là lý do thực tế khiến các dạng sim này có giá cao, không cần đến yếu tố tâm linh.</P>
      <H>Không đẹp không có nghĩa là xấu</H>
      <P>Đa số số điện thoại không thuộc dạng đặc biệt nào. Kim Tuyền Thanh không chấm điểm hay xếp loại “xấu” cho số điện thoại; kết quả chỉ trình bày những gì dãy số có.</P>
    </>
  ),
  "dau-so-nha-mang": (
    <>
      <P>Số di động Việt Nam có 10 chữ số, bắt đầu bằng 0 và một trong các đầu 3, 5, 7, 8, 9. Ba số đầu cho biết nhà mạng đã cấp số ban đầu.</P>
      <Table head={["Nhà mạng", "Đầu số"]} rows={CARRIERS.map((c) => [c.name, c.prefixes.join(", ")])} />
      <H>Đợt đổi 11 số sang 10 số</H>
      <P>Từ tháng 9 năm 2018, các thuê bao 11 số được chuyển sang 10 số theo kế hoạch của Bộ Thông tin và Truyền thông. Phần đuôi giữ nguyên, chỉ đổi đầu số:</P>
      <Table head={["Nhà mạng", "Đầu số cũ → mới"]} rows={PREFIX_CHANGES.map(([a, b, c]) => [a, [b, c].filter(Boolean).join(", ")])} />
      <H>Chuyển mạng giữ số</H>
      <P>Từ cuối năm 2018, thuê bao có thể chuyển sang nhà mạng khác mà vẫn giữ nguyên số. Vì vậy đầu số chỉ cho biết nhà mạng gốc; muốn biết chắc nhà mạng hiện tại, bạn cần tra cứu với nhà mạng.</P>
    </>
  ),
  "chon-sim-tinh-tao": (
    <>
      <P>Một số điện thoại đi cùng bạn nhiều năm, gắn với tài khoản ngân hàng, mạng xã hội, giấy tờ. Vì vậy những điều thực tế cần được đặt trước ý nghĩa con số.</P>
      <H>Những điều nên ưu tiên</H>
      <Table head={["Điều", "Vì sao"]} rows={[
        ["Đăng ký đúng chính chủ", "Theo quy định, thuê bao di động phải đăng ký đúng thông tin chủ thuê bao. Sim không chính chủ có thể bị khóa, khó lấy lại khi mất."],
        ["Mua ở kênh chính thức hoặc đại lý uy tín", "Tránh mua phải sim đã từng gắn với tài khoản của người khác, hoặc bị thu hồi."],
        ["Dễ nhớ, dễ đọc", "Có giá trị thật với người kinh doanh và người lớn tuổi."],
        ["Giá trong khả năng", "Giá sim đẹp do thị trường quyết định, không có “giá trị phong thủy” nào được kiểm chứng."],
      ]} />
      <H>Cẩn thận với “sim cải vận”</H>
      <P>Một số nơi bán “sim phong thủy” kèm lời hứa đổi vận, chữa bệnh, giữ hạnh phúc gia đình, với giá rất cao. Không có cơ sở nào cho những lời hứa này. Nếu bạn thích một con số vì ý nghĩa của nó, hãy mua với giá bạn thấy xứng đáng cho niềm vui đó, không phải vì sợ.</P>
      <H>Đổi số có nên không</H>
      <P>Đổi số kéo theo việc cập nhật ngân hàng, giấy tờ, thông báo với người quen. Nếu số hiện tại không gây phiền gì, không cần đổi chỉ vì kết quả xem sim. Kim Tuyền Thanh không bán sim và không nhận hoa hồng từ bên bán sim nào.</P>
    </>
  ),
};
