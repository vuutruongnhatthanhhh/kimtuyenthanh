import Link from "next/link";
import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { BRANCHES, ELEMENT_NAMES, STEMS, STEM_ELEMENTS } from "@/modules/lich/can-chi";
import { HIDDEN_STEMS, TEN_GOD_NAMES } from "../engine/tables";
import { TEN_GOD_ORDER } from "../interpretation/summary";
import type { BaziArticleSlug } from "./articles-index";
import { DAY_MASTERS } from "./day-masters";
import { RELATION_TEXT } from "./others";
import { TEN_GODS } from "./ten-gods";

const JIE: [string, string, string][] = [
  ["Lập Xuân", "Dần", "khoảng 4/2"], ["Kinh Trập", "Mão", "khoảng 6/3"], ["Thanh Minh", "Thìn", "khoảng 5/4"], ["Lập Hạ", "Tỵ", "khoảng 6/5"],
  ["Mang Chủng", "Ngọ", "khoảng 6/6"], ["Tiểu Thử", "Mùi", "khoảng 7/7"], ["Lập Thu", "Thân", "khoảng 8/8"], ["Bạch Lộ", "Dậu", "khoảng 8/9"],
  ["Hàn Lộ", "Tuất", "khoảng 8/10"], ["Lập Đông", "Hợi", "khoảng 7/11"], ["Đại Tuyết", "Tý", "khoảng 7/12"], ["Tiểu Hàn", "Sửu", "khoảng 6/1"],
];

export const BAZI_ARTICLE_BODY: Record<BaziArticleSlug, ReactNode> = {
  "bat-tu-la-gi": (
    <>
      <P>Bát Tự nghĩa là tám chữ: can và chi của năm, tháng, ngày, giờ sinh. Bốn cặp can chi ấy xếp thành bốn cột nên còn gọi là Tứ Trụ. Môn này thường được gọi là Tử Bình, theo tên Từ Tử Bình đời Tống, người được cho là đã lấy can ngày làm trung tâm để luận mệnh.</P>
      <P>Khác với Tử Vi dùng hơn trăm sao biểu tượng, Bát Tự chỉ làm việc với tám chữ và quan hệ ngũ hành giữa chúng. Mọi thứ xoay quanh một chữ: can của ngày sinh, gọi là Nhật chủ, đại diện cho chính bạn.</P>
      <H>Đọc một lá số theo thứ tự nào</H>
      <P>Thường bắt đầu từ Nhật chủ và mùa sinh để biết Nhật chủ mạnh hay yếu. Sau đó xem ngũ hành phân bố ra sao, các chữ khác đóng vai trò gì với Nhật chủ (thập thần), giữa chúng có hợp có xung không. Cuối cùng đặt lá số cạnh đại vận mười năm và từng năm để thấy chủ đề của mỗi chặng.</P>
      <H>Giới hạn</H>
      <P>Bát Tự là hệ thống quan niệm truyền thống, chưa được khoa học chứng minh có khả năng dự đoán. Các trường phái còn khác nhau ở nhiều điểm như dụng thần hay cách cục. Hãy đọc lá số như một tấm gương để suy ngẫm, không phải bản án.</P>
      <P>Xem thêm: <Link href="/tu-vi/kien-thuc/tu-vi-va-bat-tu" className="text-gold-soft underline underline-offset-4">Phân biệt Tử Vi và Bát Tự</Link>.</P>
    </>
  ),
  "tiet-khi": (
    <>
      <P>Tử Vi đổi năm vào Tết và đổi tháng vào mồng một âm lịch. Bát Tự thì khác: năm đổi tại tiết Lập Xuân, tháng đổi tại mười hai tiết, là những mốc Mặt Trời đi được thêm 30 độ trên hoàng đạo. Vì vậy Bát Tự thực chất bám theo dương lịch và theo mùa.</P>
      <P>Hệ quả dễ nhầm: người sinh sau Tết nhưng trước Lập Xuân vẫn mang năm cũ trong Bát Tự, và ngược lại. Tháng nhuận âm lịch không có ý nghĩa gì trong Bát Tự.</P>
      <Table head={["Tiết", "Bắt đầu tháng", "Dương lịch"]} rows={JIE} />
      <H>Vì sao giờ giao tiết quan trọng</H>
      <P>Thời điểm giao tiết rơi vào một phút cụ thể, có thể giữa đêm. Người sinh trong vòng vài giờ quanh mốc đó cần giờ sinh chính xác, vì lệch một chút là đổi trụ tháng, thậm chí đổi trụ năm. Kim Tuyền Thanh tính thời điểm giao tiết theo thiên văn, sai số dưới một phút, và cảnh báo khi giờ sinh nằm sát mốc.</P>
    </>
  ),
  "nhat-chu": (
    <>
      <P>Mười thiên can, mỗi can mang một hình tượng thiên nhiên. Khi một can đứng ở trụ ngày, nó trở thành Nhật chủ và tô màu cho cách đọc cả lá số.</P>
      <Table head={["Nhật chủ", "Hình tượng", "Điểm mạnh"]} rows={DAY_MASTERS.map((d, i) => [`${STEMS[i]} ${ELEMENT_NAMES[STEM_ELEMENTS[i]]}`, d.title.split("–")[1].trim(), d.strengths.slice(0, 2).join(", ")])} />
      {DAY_MASTERS.map((d) => (
        <div key={d.title}>
          <H>{d.title}</H>
          <P>{d.image}</P>
          <P>{d.nature}</P>
        </div>
      ))}
    </>
  ),
  "thap-than": (
    <>
      <P>Thập thần là mười tên gọi cho quan hệ giữa Nhật chủ và một can khác, dựa trên hai điều: ngũ hành sinh hay khắc, và cùng hay khác âm dương. Cùng một can Canh, với Nhật chủ Giáp là Thất Sát, với Nhật chủ Ất lại là Chính Quan.</P>
      <Table head={["Thập thần", "Quan hệ", "Từ khóa"]} rows={TEN_GOD_ORDER.map((g) => [TEN_GOD_NAMES[g], TEN_GODS[g].relation, TEN_GODS[g].keywords])} />
      <H>Năm nhóm</H>
      <P>Mười thần gom thành năm cặp: Tỷ Kiếp (bản thân, bạn bè), Thực Thương (tài năng, biểu đạt), Tài (nguồn lực), Quan Sát (kỷ luật, áp lực), Ấn (học vấn, nuôi dưỡng). Không thần nào tốt hay xấu tuyệt đối; điều quan trọng là có cân bằng với Nhật chủ hay không.</P>
      {TEN_GOD_ORDER.map((g) => (
        <div key={g}>
          <H>{TEN_GOD_NAMES[g]}</H>
          <P>{TEN_GODS[g].essence}</P>
          <P>{TEN_GODS[g].light} {TEN_GODS[g].shadow}</P>
        </div>
      ))}
    </>
  ),
  "tang-can": (
    <>
      <P>Mỗi địa chi chứa một đến ba thiên can ẩn bên trong, gọi là tàng can. Can đầu tiên là khí chính, quyết định hành của chi; các can sau là khí giữa và khí phụ, yếu hơn. Nhờ tàng can, một chi có thể làm gốc cho thiên can cùng hành ở phía trên.</P>
      <Table head={["Địa chi", "Khí chính", "Khí giữa, khí phụ"]} rows={HIDDEN_STEMS.map((h, b) => [BRANCHES[b], STEMS[h[0]], h.slice(1).map((s) => STEMS[s]).join(", ") || "–"])} />
      <P>Một vài sách xếp thứ tự khí giữa và khí phụ của Tỵ khác nhau (Mậu trước Canh hay Canh trước Mậu). Khí chính thì thống nhất.</P>
    </>
  ),
  "suc-manh-nhat-chu": (
    <>
      <P>Mỗi mùa có một hành nắm quyền: xuân Mộc, hạ Hỏa, thu Kim, đông Thủy, còn bốn tháng cuối mùa (Thìn, Mùi, Tuất, Sửu) thuộc Thổ. So hành của Nhật chủ với hành của mùa sinh, ta có năm thế.</P>
      <Table
        head={["Thế", "Quan hệ với mùa", "Ý nghĩa"]}
        rows={[
          ["Vượng", "Cùng hành với mùa", "Mạnh nhất"],
          ["Tướng", "Được mùa sinh ra", "Mạnh, đang lên"],
          ["Hưu", "Sinh ra mùa", "Nghỉ, tiêu hao"],
          ["Tù", "Khắc hành của mùa", "Bị giam, phải gắng sức"],
          ["Tử", "Bị hành của mùa khắc", "Yếu nhất"],
        ]}
      />
      <H>Ba tiêu chí cơ bản</H>
      <P>Đắc lệnh: sinh vào mùa Vượng hoặc Tướng. Đắc địa: trong các địa chi có tàng can cùng hành làm gốc. Đắc thế: các chữ còn lại phần đông cùng hành hoặc sinh cho Nhật chủ. Có đủ hai, ba tiêu chí, nhất là đắc lệnh, thì Nhật chủ nghiêng về mạnh.</P>
      <P>Nhật chủ mạnh thì cần nơi tiêu hao (tài năng, nguồn lực, trách nhiệm); yếu thì cần nâng đỡ (học hỏi, đồng đội). Đó là phép phù ức, cách đọc phổ biến nhất. Các trường hợp đặc biệt như tòng cách hay điều hậu theo mùa cần xét riêng và các phái chưa thống nhất.</P>
    </>
  ),
  "hop-xung-hinh-hai": (
    <>
      <P>Các chữ trong lá số không đứng riêng lẻ. Chúng hút nhau (hợp), đẩy nhau (xung), giằng co (hình) hay làm phiền nhau (hại).</P>
      <H>Thiên can</H>
      <Table head={["Quan hệ", "Các cặp"]} rows={[["Ngũ hợp", "Giáp – Kỷ, Ất – Canh, Bính – Tân, Đinh – Nhâm, Mậu – Quý"], ["Tương xung", "Giáp – Canh, Ất – Tân, Bính – Nhâm, Đinh – Quý"]]} />
      <H>Địa chi</H>
      <Table
        head={["Quan hệ", "Các nhóm"]}
        rows={[
          ["Lục hợp", "Tý – Sửu, Dần – Hợi, Mão – Tuất, Thìn – Dậu, Tỵ – Thân, Ngọ – Mùi"],
          ["Tam hợp", "Thân Tý Thìn (Thủy), Hợi Mão Mùi (Mộc), Dần Ngọ Tuất (Hỏa), Tỵ Dậu Sửu (Kim)"],
          ["Tam hội", "Dần Mão Thìn (Mộc), Tỵ Ngọ Mùi (Hỏa), Thân Dậu Tuất (Kim), Hợi Tý Sửu (Thủy)"],
          ["Lục xung", "Tý – Ngọ, Sửu – Mùi, Dần – Thân, Mão – Dậu, Thìn – Tuất, Tỵ – Hợi"],
          ["Lục hại", "Tý – Mùi, Sửu – Ngọ, Dần – Tỵ, Mão – Thìn, Thân – Hợi, Dậu – Tuất"],
          ["Tương phá", "Tý – Dậu, Ngọ – Mão, Thân – Tỵ, Dần – Hợi, Thìn – Sửu, Tuất – Mùi"],
          ["Tam hình", "Dần Tỵ Thân, Sửu Tuất Mùi; Tý – Mão; tự hình Thìn, Ngọ, Dậu, Hợi"],
        ]}
      />
      {(["luc-hop", "tam-hop", "luc-xung", "luc-hai", "tam-hinh"] as const).map((k) => (
        <div key={k}><H>{RELATION_TEXT[k].name}</H><P>{RELATION_TEXT[k].text}</P></div>
      ))}
    </>
  ),
  "dai-van-luu-nien": (
    <>
      <P>Đại vận là chu kỳ mười năm. Các vận nối tiếp nhau trong vòng sáu mươi hoa giáp, bắt đầu từ trụ tháng: nam sinh năm can dương và nữ sinh năm can âm đi thuận, còn lại đi nghịch.</P>
      <H>Tuổi khởi vận</H>
      <P>Đếm khoảng thời gian từ lúc sinh tới tiết kế tiếp (đi thuận) hoặc tiết liền trước (đi nghịch). Ba ngày ứng với một năm, một ngày ứng với bốn tháng, hai giờ ứng với mười ngày. Vì vậy người sinh sát giờ giao tiết khởi vận rất sớm, người sinh giữa tháng khởi vận khoảng năm tuổi.</P>
      <H>Lưu niên</H>
      <P>Mỗi năm có can chi riêng, đổi tại Lập Xuân. Đặt can chi năm cạnh Nhật chủ cho biết chủ đề của năm qua thập thần; đặt chi năm cạnh các chi trong lá số cho biết năm đó xung hay hợp với vùng đời sống nào.</P>
      <P>Cả đại vận lẫn lưu niên chỉ gợi ý chủ đề để chuẩn bị, không phải lời báo trước điều gì chắc chắn xảy ra.</P>
    </>
  ),
};
