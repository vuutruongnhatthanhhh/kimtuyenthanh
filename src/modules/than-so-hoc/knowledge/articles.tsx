import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { ARROWS, type ArrowId } from "../engine/compute";
import type { NumerologyArticleSlug } from "./articles-index";
import { ARROW_TEXT, DIGIT, PERSONAL_YEAR } from "./cycles";
import { LIFE_PATH } from "./life-path";

const LP_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33];

export const NUMEROLOGY_ARTICLE_BODY: Record<NumerologyArticleSlug, ReactNode> = {
  "than-so-hoc-la-gi": (
    <>
      <P>Thần số học (numerology) là hệ thống gán ý nghĩa biểu tượng cho các con số, rồi dùng ngày sinh và họ tên để tìm ra những con số riêng của mỗi người. Hệ phổ biến nhất hiện nay mang tên Pythagoras, nhà toán học Hy Lạp cổ đại tin rằng vạn vật có thể hiểu qua con số.</P>
      <P>Thực ra phần lớn cách tính ta dùng hôm nay được định hình vào thế kỷ 20, qua các tác giả phương Tây như L. Dow Balliett và Juno Jordan. Ở Việt Nam, thần số học được biết đến rộng rãi từ khoảng năm 2020 qua các sách dịch.</P>
      <H>Ý tưởng chính</H>
      <P>Mỗi chữ cái ứng với một số từ 1 đến 9. Ngày sinh và họ tên được cộng lại rồi rút gọn về một chữ số (hoặc giữ 11, 22, 33). Mỗi con số mang một nhóm phẩm chất: 1 là độc lập, 2 là hợp tác, 3 là biểu đạt, cứ thế đến 9 là nhân ái.</P>
      <H>Giới hạn</H>
      <P>Thần số học chưa được khoa học chứng minh có khả năng mô tả tính cách hay dự đoán tương lai. Các mô tả thường đủ rộng để nhiều người thấy mình trong đó. Hãy dùng nó như một gợi ý để tự soi xét, đừng để nó quyết định việc học, việc làm hay chuyện hôn nhân.</P>
    </>
  ),
  "con-so-chu-dao": (
    <>
      <P>Con số chủ đạo, còn gọi là số đường đời, là con số quan trọng nhất. Nó tính từ ngày sinh dương lịch đầy đủ.</P>
      <H>Cách tính</H>
      <P>Rút gọn ngày, tháng, năm riêng rẽ, rồi cộng ba kết quả và rút gọn lần nữa. Ví dụ 20/05/1990: ngày 20 → 2, tháng 5, năm 1990 → 19 → 10 → 1. Cộng 2 + 5 + 1 = 8. Con số chủ đạo là 8.</P>
      <P>Một số sách cộng dồn mọi chữ số (2+0+0+5+1+9+9+0). Phần lớn trường hợp hai cách ra cùng kết quả; khi khác nhau, thường là cách rút gọn riêng làm lộ ra số 11, 22 hoặc 33. Kim Tuyền Thanh dùng cách rút gọn riêng và ghi thêm kết quả của cách kia để bạn tham khảo.</P>
      <H>Mười hai con số</H>
      <Table head={["Số", "Hình mẫu", "Từ khóa"]} rows={LP_NUMBERS.map((n) => [String(n), LIFE_PATH[n].title, LIFE_PATH[n].keywords])} />
    </>
  ),
  "so-chu-dao-11-22-33": (
    <>
      <P>Khi rút gọn, nếu gặp 11, 22 hoặc 33 thì dừng lại, không cộng tiếp. Ba số này được gọi là số Master, được xem là mang cường độ cao hơn số gốc của chúng (2, 4, 6).</P>
      <Table head={["Số", "Từ khóa", "Số gốc"]} rows={[["11", LIFE_PATH[11].keywords, "2"], ["22", LIFE_PATH[22].keywords, "4"], ["33", LIFE_PATH[33].keywords, "6"]]} />
      <H>Không phải là “cao cấp hơn”</H>
      <P>Số Master không có nghĩa là người đó giỏi hơn hay đặc biệt hơn. Cách hiểu phổ biến là tiềm năng lớn đi kèm áp lực lớn: người mang số 11 nhạy cảm mạnh, số 22 dễ bị đè nặng bởi tham vọng của chính mình. Nhiều người sống ở tần số của số gốc trong phần lớn cuộc đời, điều đó hoàn toàn bình thường.</P>
      <H>Ở đâu giữ, ở đâu không</H>
      <P>Kim Tuyền Thanh giữ số Master ở các con số chính (chủ đạo, sứ mệnh, linh hồn, nhân cách, ngày sinh, trưởng thành, đỉnh cao). Năm cá nhân, tháng cá nhân, thái độ và thử thách luôn rút về một chữ số.</P>
    </>
  ),
  "con-so-tu-ten": (
    <>
      <P>Họ tên đầy đủ khi sinh cho ra ba con số chính. Mỗi chữ cái quy đổi theo bảng Pythagoras.</P>
      <Table head={["Số", "Chữ cái"]} rows={[["1", "A J S"], ["2", "B K T"], ["3", "C L U"], ["4", "D M V"], ["5", "E N W"], ["6", "F O X"], ["7", "G P Y"], ["8", "H Q Z"], ["9", "I R"]]} />
      <H>Ba con số</H>
      <P><strong className="text-ink">Sứ mệnh</strong> (Expression) cộng mọi chữ cái, cho biết năng lực và cách bạn thể hiện mình. <strong className="text-ink">Linh hồn</strong> (Soul Urge) chỉ cộng nguyên âm, nói về khao khát bên trong. <strong className="text-ink">Nhân cách</strong> (Personality) cộng phụ âm, là ấn tượng đầu tiên người khác nhận được.</P>
      <P>Thêm hai con số phụ: <strong className="text-ink">Trưởng thành</strong> bằng chủ đạo cộng sứ mệnh, và <strong className="text-ink">Đam mê tiềm ẩn</strong> là chữ số xuất hiện nhiều nhất trong tên. Những chữ số không có mặt trong tên gọi là bài học cần học thêm.</P>
      <H>Tên tiếng Việt</H>
      <P>Bảng chữ được thiết kế cho tiếng Anh nên tên tiếng Việt cần vài quy ước. Kim Tuyền Thanh bỏ dấu, tính Đ là D, và coi Y luôn là nguyên âm vì trong tiếng Việt Y đọc như I. Mỗi từ trong tên được cộng và rút gọn riêng rồi mới cộng lại. Dùng tên khai sinh, không dùng tên gọi ở nhà hay tên sau khi đổi.</P>
      <P>Ví dụ “Trần An”: TRAN = 2+9+1+5 = 17 → 8; AN = 1+5 = 6. Sứ mệnh 8 + 6 = 14 → 5.</P>
    </>
  ),
  "bieu-do-ngay-sinh": (
    <>
      <P>Biểu đồ ngày sinh xếp các chữ số của ngày sinh vào lưới 3×3. Số 0 không có ô. Hàng trên là 3-6-9 (tư duy), hàng giữa là 2-5-8 (cảm xúc), hàng dưới là 1-4-7 (thể chất và thực hành).</P>
      <Table head={["Ô", "Ý nghĩa"]} rows={[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => [String(n), DIGIT[n].meaning])} />
      <H>Mũi tên (trục)</H>
      <P>Khi ba ô thẳng hàng đều có số, ta có một trục đầy, cho thấy phẩm chất nổi bật. Khi cả ba ô đều trống, đó là trục trống, gợi ý điều cần rèn. Có tám trục: ba hàng ngang, ba cột dọc và hai đường chéo.</P>
      <Table head={["Trục", "Khi đầy", "Khi trống"]} rows={(Object.keys(ARROWS) as ArrowId[]).map((id) => [ARROW_TEXT[id].name, ARROW_TEXT[id].full, ARROW_TEXT[id].empty])} />
      <P>Người sinh sau năm 2000 thường có nhiều số 2 và 0, nên ít ô có số hơn và hay có trục trống. Đây là đặc điểm chung của cả thế hệ, đừng đọc nó như khuyết điểm riêng. Theo cách đọc phổ biến, các chữ số trong họ tên có thể bù cho ô trống.</P>
    </>
  ),
  "dinh-cao-thu-thach": (
    <>
      <P>Đời người được chia làm bốn giai đoạn. Mỗi giai đoạn có một con số đỉnh cao (chủ đề, cơ hội) và một con số thử thách (bài học).</P>
      <H>Mốc tuổi</H>
      <P>Giai đoạn một kết thúc ở tuổi 36 trừ con số chủ đạo (rút về một chữ số). Người có chủ đạo 8 kết thúc giai đoạn đầu ở tuổi 28. Giai đoạn hai và ba mỗi giai đoạn chín năm, giai đoạn bốn kéo dài đến hết đời.</P>
      <H>Cách tính</H>
      <Table head={["Giai đoạn", "Đỉnh cao", "Thử thách"]} rows={[["1", "Tháng + ngày", "|tháng − ngày|"], ["2", "Ngày + năm", "|ngày − năm|"], ["3", "Đỉnh 1 + đỉnh 2", "|thử thách 1 − thử thách 2|"], ["4", "Tháng + năm", "|tháng − năm|"]]} />
      <P>Ngày, tháng, năm ở đây đã rút về một chữ số. Thử thách có thể bằng 0, nghĩa là không có bài học áp đặt từ bên ngoài, bạn được tự chọn hướng đi. Thử thách thứ ba thường được xem là bài học chính của cả đời.</P>
    </>
  ),
  "nam-ca-nhan": (
    <>
      <P>Mỗi năm dương lịch mang một con số cá nhân từ 1 đến 9, nối thành chu kỳ chín năm. Cách tính: ngày sinh + tháng sinh + năm đang xét, rút về một chữ số.</P>
      <P>Ví dụ người sinh 20/05, năm 2026: 2 + 5 + (2+0+2+6 = 10 → 1) = 8. Năm 2026 là năm cá nhân số 8 của người đó.</P>
      <Table head={["Năm", "Chủ đề", "Gợi ý"]} rows={[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => [String(n), PERSONAL_YEAR[n].theme, PERSONAL_YEAR[n].advice])} />
      <H>Tháng cá nhân</H>
      <P>Cộng năm cá nhân với số tháng dương lịch rồi rút gọn. Tháng cá nhân là nhịp nhỏ trong nhịp lớn của năm.</P>
      <H>Năm bắt đầu khi nào?</H>
      <P>Có trường phái tính năm cá nhân từ ngày sinh nhật thay vì từ 1/1. Kim Tuyền Thanh dùng năm dương lịch, cách phổ biến nhất, và coi khoảng giữa đầu năm với sinh nhật là giai đoạn chuyển tiếp.</P>
    </>
  ),
};
