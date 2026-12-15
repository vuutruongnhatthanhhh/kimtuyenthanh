import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { BRANCHES, NAP_AM, STEMS, nameOf } from "@/modules/lich/can-chi";
import { GROUP_NAMES, LUNAR_HOLIDAYS, TERMS, THAN, TRUC, XIU, type Group } from "../data/tables";
import type { CalendarArticleSlug } from "./articles-index";

const GROUPS: Group[] = ["dong", "bac", "tay", "nam"];
const sixty = Array.from({ length: 60 }, (_, i) => nameOf({ stem: i % 10, branch: i % 12 }));

export const CALENDAR_ARTICLE_BODY: Record<CalendarArticleSlug, ReactNode> = {
  "am-lich-viet-nam": (
    <>
      <P>Lịch người Việt quen gọi là “âm lịch” thực ra là <strong>âm dương lịch</strong>. Tháng đi theo Mặt Trăng, còn năm và mùa lại bám theo Mặt Trời. Vì vậy Tết luôn rơi vào cuối tháng Một hoặc trong tháng Hai dương lịch, không trôi khắp năm như lịch thuần âm.</P>
      <H>Tháng bắt đầu từ trăng mới</H>
      <P>Ngày mồng một là ngày có thời điểm trăng mới (Sóc), khi Mặt Trăng nằm giữa Trái Đất và Mặt Trời. Một tuần trăng dài trung bình khoảng 29,53 ngày, nên tháng âm có 29 ngày (tháng thiếu) hoặc 30 ngày (tháng đủ). Không có quy luật đủ thiếu xen kẽ cố định; mọi thứ phụ thuộc vào giờ trăng mới thực tế.</P>
      <H>Đông chí neo tháng Một, trung khí quyết định tháng nhuận</H>
      <P>Tháng có chứa ngày Đông chí luôn là tháng Một (tháng 11 âm). Mười hai tuần trăng chỉ khoảng 354 ngày, ngắn hơn năm Mặt Trời gần 11 ngày. Cứ hai ba năm, giữa hai lần Đông chí sẽ có 13 tuần trăng. Khi đó tháng đầu tiên không chứa trung khí nào (xem bài 24 tiết khí) trở thành tháng nhuận, mang cùng số với tháng liền trước.</P>
      <Table head={["Năm âm lịch", "Tháng nhuận"]} rows={[["2020 Canh Tý", "Tháng 4 nhuận"], ["2023 Quý Mão", "Tháng 2 nhuận"], ["2025 Ất Tỵ", "Tháng 6 nhuận"], ["2028 Mậu Thân", "Tháng 5 nhuận"]]} />
      <H>Vì sao lịch Việt khác lịch Trung Quốc</H>
      <P>Cách tính giống nhau, nhưng “ngày” được xác định theo giờ địa phương. Việt Nam dùng múi giờ UTC+7, Trung Quốc dùng UTC+8. Nếu trăng mới rơi vào khoảng 23 giờ đến nửa đêm giờ Hà Nội, ở Bắc Kinh đã là ngày hôm sau, nên mồng một hai nước có thể lệch nhau một ngày.</P>
      <P>Năm 1967 miền Bắc chính thức chuyển sang tính lịch theo UTC+7. Ngay Tết Mậu Thân 1968, miền Bắc đón Tết ngày 29/01 trong khi miền Nam, còn theo lịch cũ, đón Tết ngày 30/01. Năm 1985 còn lệch hẳn một tháng: Việt Nam ăn Tết Ất Sửu ngày 21/01/1985, Trung Quốc ngày 20/02/1985, vì tháng nhuận rơi khác nhau.</P>
      <H>Lịch trên Kim Tuyền Thanh</H>
      <P>Kim Tuyền Thanh tính trăng mới và vị trí Mặt Trời bằng công thức thiên văn (Jean Meeus, “Astronomical Algorithms”), theo giờ Việt Nam, cho các năm 1900 đến 2100. Kết quả được đối chiếu từng ngày với một thư viện lịch độc lập, và với các ngày Tết đã biết.</P>
    </>
  ),
  "can-chi": (
    <>
      <P>Người xưa ghi ngày, tháng, năm, giờ bằng cặp <strong>can chi</strong>: một trong mười thiên can ghép với một trong mười hai địa chi. Can và chi cùng tiến một bước mỗi lần, nên phải sau 60 lần mới quay lại cặp ban đầu: đó là vòng lục thập hoa giáp.</P>
      <Table head={["", "Thứ tự"]} rows={[["Mười can", STEMS.join(", ")], ["Mười hai chi", BRANCHES.join(", ")]]} />
      <H>Can chi năm</H>
      <P>Năm âm lịch có số chia 60 bằng 4 là năm Giáp Tý (1984, 2044). Từ đó đếm tiếp: 2024 Giáp Thìn, 2025 Ất Tỵ, 2026 Bính Ngọ. Năm can chi đổi vào mồng một Tết, còn trong Tử Vi, Bát Tự thì đổi vào tiết Lập xuân.</P>
      <H>Can chi tháng</H>
      <P>Chi tháng cố định: tháng Giêng là Dần, tháng Hai là Mão… tháng Chạp là Sửu. Can tháng suy từ can năm theo phép “ngũ hổ độn”: năm Giáp, Kỷ thì tháng Giêng là Bính Dần; năm Ất, Canh thì Mậu Dần; năm Bính, Tân thì Canh Dần; năm Đinh, Nhâm thì Nhâm Dần; năm Mậu, Quý thì Giáp Dần. Tháng nhuận dùng can chi của tháng chính.</P>
      <H>Can chi ngày và giờ</H>
      <P>Can chi ngày chạy liên tục suốt hàng nghìn năm, không phụ thuộc tháng hay năm, nên chỉ cần biết số ngày Julius là tính được. Ví dụ 01/01/2000 là ngày Mậu Ngọ. Giờ chia 12 canh, mỗi canh hai tiếng, bắt đầu từ giờ Tý (23 giờ đến 1 giờ); can giờ Tý suy từ can ngày.</P>
      <H>Sáu mươi hoa giáp</H>
      <P>{sixty.join(", ")}.</P>
      <H>Nạp âm</H>
      <P>Mỗi hai cặp liền nhau chung một nạp âm, tổng cộng 30 nạp âm. “Mệnh” năm sinh mà người Việt hay nói (như Hải Trung Kim) chính là nạp âm của can chi năm. Lịch vạn niên cũng ghi nạp âm của ngày.</P>
      <Table head={["Cặp can chi", "Nạp âm"]} rows={NAP_AM.slice(0, 10).map((n, i) => [`${sixty[i * 2]}, ${sixty[i * 2 + 1]}`, n.name])} />
    </>
  ),
  "24-tiet-khi": (
    <>
      <P>Tiết khí chia đường đi một năm của Mặt Trời trên bầu trời (hoàng đạo) thành 24 đoạn, mỗi đoạn 15°. Vì đi theo Mặt Trời, tiết khí gần như cố định trên lịch dương: Lập xuân luôn khoảng 4–5/2, Đông chí khoảng 21–22/12. Đây là phần “dương” trong âm dương lịch, giúp nhà nông canh mùa vụ.</P>
      <H>Tiết và khí</H>
      <P>Mười hai điểm ở 15°, 45°, 75°… gọi là <strong>tiết</strong> (tiết lệnh), đánh dấu đầu tháng theo tiết khí: Lập xuân mở tháng Dần, Kinh trập mở tháng Mão… Mười hai điểm còn lại ở 0°, 30°, 60°… gọi là <strong>trung khí</strong>. Tháng âm nào không chứa trung khí sẽ là tháng nhuận.</P>
      <Table head={["Tiết khí", "Kinh độ", "Mùa", "Ý nghĩa"]} rows={TERMS.map((t) => [`${t.name} (${t.han})`, `${t.longitude}°`, t.season, t.meaning])} />
      <H>Tiết khí trong đời sống</H>
      <P>Ca dao còn giữ nhiều kinh nghiệm theo tiết: “Thanh minh trong tiết tháng Ba” là mùa tảo mộ; mưa ngâu đến quanh tiết Xử thử. Trong Bát Tự, tháng sinh tính theo tiết chứ không theo mồng một, nên người sinh ngày 3/2 có thể vẫn thuộc tháng Sửu của năm trước.</P>
      <P>Trên Kim Tuyền Thanh, giờ bắt đầu của mỗi tiết được tính theo giờ Việt Nam, sai số khoảng một hai phút. Tiết bắt đầu lúc nào trong ngày thì cả ngày đó được tính vào tiết mới.</P>
    </>
  ),
  "hoang-dao-hac-dao": (
    <>
      <P>Lịch vạn sự xếp mười hai “thần” lần lượt trực các ngày. Sáu thần được xem là tốt (hoàng đạo), sáu thần còn lại là xấu (hắc đạo). Thứ tự của 12 thần luôn cố định:</P>
      <Table head={["Thứ tự", "Thần", "Loại"]} rows={THAN.map((t, i) => [String(i + 1), `${t.name} (${t.han})`, t.hoangDao ? "Hoàng đạo" : "Hắc đạo"])} />
      <H>Tính ngày hoàng đạo</H>
      <P>Vị trí của Thanh Long phụ thuộc chi của tháng. Người xưa có câu: “Dần Thân gia Tý, Mão Dậu gia Dần, Thìn Tuất gia Thìn, Tỵ Hợi gia Ngọ, Tý Ngọ gia Thân, Sửu Mùi gia Tuất”. Nghĩa là tháng Dần (tháng Giêng) và tháng Thân (tháng Bảy), Thanh Long đóng ở ngày Tý; các thần sau xếp tiếp theo ngày Sửu, Dần… Như vậy ngày hoàng đạo của tháng Giêng là Tý, Sửu, Thìn, Tỵ, Mùi, Tuất.</P>
      <P>Kim Tuyền Thanh tính theo tháng âm lịch, như lịch vạn niên phổ biến ở Việt Nam. Một số sách Trung Hoa tính theo tháng tiết khí, nên ngày đầu hoặc cuối tháng có thể khác.</P>
      <H>Giờ hoàng đạo</H>
      <P>Cũng câu thơ ấy áp dụng cho giờ, chỉ thay chi tháng bằng chi ngày. Ngày Tý hoặc Ngọ, Thanh Long đóng ở giờ Thân, nên giờ hoàng đạo là Tý, Sửu, Mão, Ngọ, Thân, Dậu. Ngày nào cũng có sáu giờ hoàng đạo.</P>
      <H>Nên hiểu thế nào</H>
      <P>Hoàng đạo hay hắc đạo là cách người xưa sắp xếp thời gian, không phải dự báo. Một nửa số ngày là hoàng đạo; ngày hắc đạo vẫn là ngày bình thường để làm việc, học tập, gặp gỡ. Nếu gia đình coi trọng, có thể dùng để chọn giữa những ngày mình đã sẵn sàng.</P>
    </>
  ),
  "thap-nhi-truc": (
    <>
      <P>Mười hai trực (Kiến Trừ thập nhị khách) là một vòng 12 ngày khác. Ngày có chi trùng chi tháng là trực Kiến; các ngày sau lần lượt Trừ, Mãn, Bình… Khi sang tiết mới (đầu tháng tiết khí), có một ngày lặp lại trực của ngày trước để vòng trực khớp lại với tháng mới.</P>
      <Table head={["Trực", "Thường hợp", "Thường tránh"]} rows={TRUC.map((t) => [`${t.name} (${t.han})`, t.good, t.avoid])} />
      <H>Tháng của trực là tháng tiết khí</H>
      <P>Khác với ngày hoàng đạo, trực tính theo tháng tiết khí: tháng Dần bắt đầu từ Lập xuân, tháng Mão từ Kinh trập… Vì thế trực không đổi vào mồng một âm lịch mà đổi vào ngày giao tiết.</P>
      <H>Trực trong việc chọn ngày</H>
      <P>Trong công cụ chọn ngày của Kim Tuyền Thanh, mỗi việc gắn với vài trực hợp: cưới hỏi chọn Định, Thành, Khai; khai trương chọn Mãn, Định, Thành, Khai… Đó là gợi ý phổ biến trong lịch vạn sự, không phải quy tắc bắt buộc.</P>
    </>
  ),
  "nhi-thap-bat-tu": (
    <>
      <P>Người xưa chia dải trời mà Mặt Trăng đi qua thành 28 chòm sao (tú), chia đều bốn phương, mỗi phương bảy chòm gắn với một linh vật. Trong lịch vạn sự, 28 tú lần lượt trực mỗi ngày theo vòng 28 ngày, khớp với tuần lễ bảy ngày (28 = 4 × 7).</P>
      {GROUPS.map((g) => (
        <div key={g}>
          <H>{GROUP_NAMES[g]}</H>
          <P>{XIU.filter((x) => x.group === g).map((x) => `${x.full} (${x.han}, ${x.good ? "tốt" : "xấu"})`).join("; ")}.</P>
        </div>
      ))}
      <H>Tên gọi</H>
      <P>Mỗi sao có tên ba chữ, như Giác Mộc Giao: Giác là tên chòm, Mộc là một trong “thất diệu” (Nhật, Nguyệt, Hỏa, Thủy, Mộc, Kim, Thổ, cũng là tên bảy ngày trong tuần ở phương Đông), Giao là con vật tượng trưng. Theo lịch cũ có 14 sao tốt và 14 sao xấu.</P>
      <P>Mốc tính trên Kim Tuyền Thanh: ngày 01/01/2000 là sao Vị. Vòng sao chạy đều, không phụ thuộc tháng hay năm.</P>
    </>
  ),
  "ngay-kieng-dan-gian": (
    <>
      <P>Bên cạnh hoàng đạo và trực, dân gian còn truyền nhau một số ngày âm lịch “nên tránh” khi làm việc lớn. Biết để hiểu phong tục và để tôn trọng người lớn trong nhà, không phải để lo lắng.</P>
      <Table head={["Tên", "Ngày âm lịch", "Theo truyền khẩu"]} rows={[
        ["Tam nương", "3, 7, 13, 18, 22, 27 mọi tháng", "Gắn với truyền thuyết về các mỹ nhân làm khuynh đảo triều đại xưa."],
        ["Nguyệt kỵ", "5, 14, 23 mọi tháng", "“Mùng năm, mười bốn, hăm ba, đi chơi cũng thiệt nữa là đi buôn.”"],
        ["Dương Công kỵ nhật", "13/1, 11/2, 9/3, 7/4, 5/5, 3/6, 8/7, 29/7, 27/8, 25/9, 23/10, 21/11, 19/12", "Tương truyền do thầy địa lý Dương Quân Tùng soạn."],
      ]} />
      <H>Nên hiểu thế nào</H>
      <P>Cộng lại, các ngày kiêng chiếm khoảng một phần ba số ngày trong tháng. Nếu tránh hết, cùng với ngày hắc đạo và các trực xấu, gần như không còn ngày nào. Vì thế các nhà soạn lịch xưa cũng chỉ dùng chúng cho việc thật lớn như cưới hỏi, làm nhà, và xem xét cùng nhiều yếu tố khác.</P>
      <P>Kim Tuyền Thanh đánh dấu các ngày này trong lịch và bỏ chúng khỏi gợi ý chọn ngày, để gia đình nào coi trọng thì yên tâm. Ngoài ra, một ngày bất kỳ vẫn là ngày bình thường để học tập, làm việc, gặp gỡ.</P>
    </>
  ),
  "le-tet-co-truyen": (
    <>
      <P>Phần lớn lễ tết cổ truyền của người Việt tính theo âm lịch, nên mỗi năm rơi vào một ngày dương lịch khác. Trang Ngày lễ của Kim Tuyền Thanh đổi sẵn từng ngày cho năm bạn chọn.</P>
      <Table head={["Ngày âm", "Lễ tết"]} rows={LUNAR_HOLIDAYS.map((h) => [`${h.day}/${h.month}`, h.note ? `${h.name}. ${h.note}` : h.name])} />
      <H>Tết Nguyên Đán</H>
      <P>Tết bắt đầu từ đêm Giao thừa, ngày cuối tháng Chạp. Tháng Chạp thiếu thì Giao thừa là ngày 29, như đêm 28/01/2025 trước Tết Ất Tỵ. Theo Bộ luật Lao động 2019, người lao động được nghỉ Tết 5 ngày; lịch nghỉ cụ thể do Chính phủ công bố mỗi năm.</P>
      <H>Rằm và mồng một</H>
      <P>Mồng một và ngày rằm (15) hằng tháng là dịp nhiều gia đình thắp hương, đi chùa, ăn chay. Ba ngày rằm lớn là Thượng nguyên (rằm tháng Giêng), Trung nguyên (rằm tháng Bảy) và Hạ nguyên (rằm tháng Mười).</P>
      <H>Giỗ Tổ Hùng Vương</H>
      <P>Mùng 10 tháng Ba âm lịch là ngày nghỉ lễ chính thức. Tín ngưỡng thờ cúng Hùng Vương ở Phú Thọ được UNESCO ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại năm 2012.</P>
      <H>Ông Công ông Táo</H>
      <P>Ngày 23 tháng Chạp, các gia đình cúng tiễn Táo quân về trời, nhiều nơi thả cá chép. Đây cũng là mốc bắt đầu dọn dẹp, sửa soạn đón Tết.</P>
    </>
  ),
};
