import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { KUA_NAMES, kuaStar } from "../engine/compute";
import type { CompatArticleSlug } from "./articles-index";
import { KUA_STAR_TEXT } from "./texts";

const KUAS = [1, 2, 3, 4, 6, 7, 8, 9];

export const COMPAT_ARTICLE_BODY: Record<CompatArticleSlug, ReactNode> = {
  "xem-tuoi-vo-chong": (
    <>
      <P>Xem tuổi vợ chồng là tục lệ lâu đời ở Việt Nam và nhiều nước Á Đông. Trước khi dạm ngõ, gia đình hai bên thường nhờ người xem “tuổi có hợp không”, dựa trên năm sinh âm lịch của cô dâu, chú rể.</P>
      <H>Các phép xem phổ biến</H>
      <Table head={["Phép xem", "Dựa vào", "Xem gì"]} rows={[
        ["Ngũ hành nạp âm", "Can chi năm sinh", "Mệnh hai người sinh hay khắc nhau"],
        ["Thiên can", "Can năm sinh", "Ngũ hợp hay tương xung"],
        ["Địa chi", "Con giáp", "Tam hợp, lục hợp, xung, hình, hại"],
        ["Cung phi", "Năm sinh và giới tính", "Tám sao Bát trạch"],
        ["Bát Tự", "Ngày giờ sinh đầy đủ", "Nhật chủ, cung phối ngẫu, ngũ hành bổ trợ"],
      ]} />
      <H>Đọc cho đúng tinh thần</H>
      <P>Các phép xem này ra đời trong xã hội mà hôn nhân do gia đình sắp đặt, và việc xem tuổi giúp hai nhà yên tâm. Ngày nay, khi hai người tự tìm hiểu nhau, kết quả xem tuổi hữu ích nhất khi dùng như một cái cớ để trò chuyện: hai người khác nhau ở đâu, cần nhường nhau điều gì.</P>
      <P>Năm phép xem thường cho tín hiệu trái ngược nhau: tuổi xung mà mệnh sinh, cung phi tốt mà can xung. Điều đó cho thấy không có cặp nào “hoàn hảo” hay “hỏng” theo năm sinh. Kim Tuyền Thanh không chấm điểm để tránh tạo cảm giác như vậy.</P>
    </>
  ),
  "tam-hop-luc-hop-tu-hanh-xung": (
    <>
      <P>Mười hai con giáp xếp trên một vòng tròn. Vị trí tương đối giữa hai con giáp tạo ra các quan hệ hợp, xung, hình, hại.</P>
      <H>Tam hợp</H>
      <P>Bốn nhóm, mỗi nhóm ba con giáp cách nhau bốn vị trí, được xem là hợp nhau nhất:</P>
      <Table head={["Nhóm", "Hành"]} rows={[["Thân, Tý, Thìn", "Thủy"], ["Dần, Ngọ, Tuất", "Hỏa"], ["Hợi, Mão, Mùi", "Mộc"], ["Tỵ, Dậu, Sửu", "Kim"]]} />
      <H>Lục hợp (nhị hợp)</H>
      <P>Sáu cặp kết đôi: Tý Sửu, Dần Hợi, Mão Tuất, Thìn Dậu, Tỵ Thân, Ngọ Mùi. Lục hợp mang nghĩa bù trừ cho nhau.</P>
      <H>Tứ hành xung</H>
      <P>Ba nhóm bốn con giáp: Dần Thân Tỵ Hợi, Tý Ngọ Mão Dậu, Thìn Tuất Sửu Mùi. Trong mỗi nhóm, hai con giáp đối diện là lục xung (Dần Thân, Tỵ Hợi, Tý Ngọ, Mão Dậu, Thìn Tuất, Sửu Mùi). Dân gian hay sợ “tứ hành xung”, nhưng nghĩa gốc của xung là chuyển động và khác biệt. Hai người khác nhịp vẫn sống tốt nếu biết chia vai.</P>
      <H>Hình, hại, phá</H>
      <Table head={["Quan hệ", "Các cặp", "Gợi ý"]} rows={[
        ["Lục hại", "Tý Mùi, Sửu Ngọ, Dần Tỵ, Mão Thìn, Thân Hợi, Dậu Tuất", "Khó chịu ngấm ngầm, cần nói rõ"],
        ["Tương phá", "Tý Dậu, Ngọ Mão, Thân Tỵ, Dần Hợi, Thìn Sửu, Tuất Mùi", "Kế hoạch dễ gián đoạn, cần linh hoạt"],
        ["Tam hình", "Dần Tỵ Thân; Sửu Tuất Mùi", "Dễ cứng nhắc, tranh hơn thua"],
        ["Vô lễ hình", "Tý Mão", "Nhắc về sự tôn trọng"],
        ["Tự hình", "Thìn, Ngọ, Dậu, Hợi gặp chính nó", "Cùng khắt khe với bản thân"],
      ]} />
      <P>Một cặp có thể vừa hợp vừa phá (ví dụ Dần Hợi vừa lục hợp vừa tương phá). Sách xưa coi hợp mạnh hơn phá.</P>
    </>
  ),
  "nap-am-sinh-khac": (
    <>
      <P>Mỗi năm can chi có một “mệnh” gọi là ngũ hành nạp âm, ví dụ Canh Ngọ là Lộ Bàng Thổ, Giáp Tý là Hải Trung Kim. Hai năm liền nhau chung một mệnh nạp âm.</P>
      <H>Sinh và khắc</H>
      <Table head={["Tương sinh", "Tương khắc"]} rows={[["Kim sinh Thủy", "Kim khắc Mộc"], ["Thủy sinh Mộc", "Mộc khắc Thổ"], ["Mộc sinh Hỏa", "Thổ khắc Thủy"], ["Hỏa sinh Thổ", "Thủy khắc Hỏa"], ["Thổ sinh Kim", "Hỏa khắc Kim"]]} />
      <H>Khắc không có nghĩa là hại nhau</H>
      <P>Trong ngũ hành, khắc là chế ngự: nước dập lửa, nhưng cũng nhờ nước mà lửa không lan. Một mối quan hệ tương khắc thường có một người hay định hướng, một người hay bị gò. Khi người định hướng biết mềm, quan hệ khắc trở thành sự bổ sung kỷ luật.</P>
      <P>Một số sách còn xét chi tiết hơn, ví dụ Sa Trung Kim (vàng trong cát) cần lửa để thành hình nên không sợ Hỏa. Những ngoại lệ này cho thấy ngay trong truyền thống, sinh khắc cũng không được hiểu một cách máy móc.</P>
    </>
  ),
  "cung-phi-bat-trach": (
    <>
      <P>Cung phi (quái mệnh) là một trong tám quẻ, tính từ năm sinh âm lịch và giới tính. Bát trạch dùng cung phi chủ yếu để chọn hướng nhà, hướng cửa, hướng giường. Khi ghép hai người, quẻ của người này rơi vào một trong tám sao so với quẻ người kia.</P>
      <H>Cách tính</H>
      <P>Cộng hai số cuối năm sinh rồi rút về một chữ số. Sinh trước năm 2000: nam lấy 10 trừ, nữ lấy 5 cộng. Sinh từ năm 2000: nam lấy 9 trừ, nữ lấy 6 cộng. Kết quả rút về 1–9 (ra 0 thì tính là 9). Số 5 không có quẻ: nam là Khôn, nữ là Cấn.</P>
      <Table head={["Số", "1", "2", "3", "4", "6", "7", "8", "9"]} rows={[["Quẻ", ...KUAS.map((k) => KUA_NAMES[k])]]} />
      <H>Tám sao khi ghép đôi</H>
      <div className="mt-6 overflow-x-auto" role="region" aria-label="Bảng ghép cung phi" tabIndex={0}>
        <table className="w-full min-w-[40rem] text-center text-sm">
          <thead><tr className="border-b border-gold/50 text-muted"><th scope="col" className="py-2" />{KUAS.map((k) => <th key={k} scope="col" className="py-2 font-medium">{KUA_NAMES[k]}</th>)}</tr></thead>
          <tbody>{KUAS.map((r) => <tr key={r} className="border-b border-line/60"><th scope="row" className="py-2 pr-2 text-left font-medium text-ink">{KUA_NAMES[r]}</th>{KUAS.map((c) => { const s = kuaStar(r, c); return <td key={c} className={KUA_STAR_TEXT[s].tone === "thuan" ? "py-2 text-moc" : "py-2 text-soft"}>{KUA_STAR_TEXT[s].name}</td>; })}</tr>)}</tbody>
        </table>
      </div>
      <P>Bốn sao Sinh Khí, Thiên Y, Diên Niên, Phục Vị được xếp vào nhóm tốt; Họa Hại, Lục Sát, Ngũ Quỷ, Tuyệt Mệnh vào nhóm cần lưu ý. Tên các sao nghe nặng nề nhưng chỉ là cách đặt tên của sách xưa. Hai người khác nhóm vẫn có thể chọn hướng nhà dung hòa cho cả hai.</P>
    </>
  ),
  "so-hop-bat-tu": (
    <>
      <P>So hai lá số Bát Tự (hợp hôn) chi tiết hơn xem tuổi vì dùng cả ngày, giờ sinh. Kim Tuyền Thanh xét ba điểm cơ bản.</P>
      <H>Nhật chủ</H>
      <P>Can ngày đại diện cho chính mỗi người. Hai Nhật chủ ngũ hợp (Giáp Kỷ, Ất Canh, Bính Tân, Đinh Nhâm, Mậu Quý) là dấu hiệu gắn bó được nhắc nhiều nhất. Quan hệ sinh khắc giữa hai hành Nhật chủ cho biết ai hay nâng đỡ, ai hay định hướng.</P>
      <H>Cung phối ngẫu</H>
      <P>Địa chi ngày được gọi là cung phối ngẫu, nói về đời sống gần gũi nhất. Hai địa chi ngày hợp nhau gợi ý dễ hòa hợp trong sinh hoạt thường ngày; xung nhau gợi ý cần thỏa thuận rõ về nếp sống chung.</P>
      <H>Ngũ hành bổ trợ</H>
      <P>Mỗi lá số có hành thừa, hành thiếu. Khi hành nhiều trong lá số người này đúng là hành người kia đang cần, hai người thường cảm thấy dễ chịu, cân bằng khi ở cạnh nhau. Kim Tuyền Thanh dùng đánh giá vượng nhược đơn giản (đắc lệnh, đắc địa, đắc thế) nên phần này chỉ mang tính gợi ý.</P>
    </>
  ),
  "kim-lau-tam-tai": (
    <>
      <P>Khi chọn năm cưới, nhiều gia đình còn xét ba kiêng kỵ dân gian.</P>
      <H>Kim Lâu</H>
      <P>Tính tuổi mụ (tuổi âm cộng một) của cô dâu, chia cho 9. Dư 1, 3, 6 hoặc 8 là phạm Kim Lâu. Nhiều nơi có cách hóa giải như cưới sau ngày đông chí hoặc cô dâu xuất phát từ nhà người khác, cho thấy tục này vốn mềm dẻo.</P>
      <H>Tam tai</H>
      <P>Mỗi nhóm tam hợp có ba năm tam tai liên tiếp.</P>
      <Table head={["Tuổi", "Năm tam tai"]} rows={[["Thân, Tý, Thìn", "Dần, Mão, Thìn"], ["Dần, Ngọ, Tuất", "Thân, Dậu, Tuất"], ["Hợi, Mão, Mùi", "Tỵ, Ngọ, Mùi"], ["Tỵ, Dậu, Sửu", "Hợi, Tý, Sửu"]]} />
      <H>Năm xung tuổi</H>
      <P>Năm có địa chi đối xung với tuổi, ví dụ người tuổi Ngọ gặp năm Tý.</P>
      <H>Nên nhìn thế nào</H>
      <P>Đây là tục lệ, không có cơ sở khoa học. Nếu gia đình coi trọng, có thể chọn năm hoặc ngày phù hợp; nếu không, nhiều cặp vẫn cưới bình thường. Điều quan trọng là hai người và hai gia đình cùng thấy yên tâm.</P>
    </>
  ),
};

