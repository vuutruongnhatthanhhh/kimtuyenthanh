import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { HEXAGRAMS } from "../data/hexagrams";
import { TRIGRAMS } from "../data/trigrams";
import type { IchingArticleSlug } from "./articles-index";

const cell = (upper: string, lower: string) => {
  const h = HEXAGRAMS.find((x) => x.upper === upper && x.lower === lower)!;
  return `${h.n}. ${h.name}`;
};

export const ICHING_ARTICLE_BODY: Record<IchingArticleSlug, ReactNode> = {
  "kinh-dich-la-gi": (
    <>
      <P>Kinh Dịch (Dịch Kinh, hay Chu Dịch) là một trong những sách cổ nhất của Trung Hoa. Phần lõi gồm 64 quẻ, mỗi quẻ có một lời quẻ và sáu lời hào, hình thành vào khoảng đầu thời Chu, gần ba nghìn năm trước, và ban đầu là sách dùng để bói.</P>
      <H>Truyền thuyết và lịch sử</H>
      <P>Theo truyền thống, Phục Hy vạch ra tám quẻ đơn, Văn Vương chồng chúng thành 64 quẻ và viết lời quẻ, Chu Công viết lời hào, còn Khổng Tử soạn phần chú giải gọi là Thập Dực (mười cánh). Giới nghiên cứu hiện nay cho rằng văn bản hình thành dần qua nhiều thế hệ, và phần Thập Dực được viết muộn hơn, khoảng thời Chiến Quốc đến đầu nhà Hán.</P>
      <H>Từ sách bói đến triết học</H>
      <P>Nhờ phần chú giải, Kinh Dịch trở thành kinh điển hàng đầu của Nho giáo và ảnh hưởng sâu tới Đạo giáo, y học, phong thủy, Tử Vi. Ý tưởng cốt lõi: mọi thứ luôn biến đổi (Dịch), nhưng biến đổi theo quy luật, và người hiểu quy luật thì biết ứng xử đúng thời.</P>
      <P>Ở Việt Nam, Kinh Dịch được học trong khoa cử Nho học suốt nhiều thế kỷ và được nhiều học giả dịch, chú giải sang tiếng Việt.</P>
      <H>Ở Kim Tuyền Thanh</H>
      <P>Lời quẻ, lời tượng và lời hào được diễn ý sang tiếng Việt hiện đại, rút gọn, kèm gợi ý ứng dụng. Chúng tôi coi Kinh Dịch là một kho ngôn ngữ để suy ngẫm về hoàn cảnh của mình, không phải lời tiên tri. Quẻ được gieo ngay trên máy bạn và không được lưu lại.</P>
    </>
  ),
  "am-duong-va-hao": (
    <>
      <P>Đơn vị nhỏ nhất của Kinh Dịch là hào: vạch liền là hào dương (cứng, chủ động), vạch đứt là hào âm (mềm, tiếp nhận). Ba hào chồng lên thành một quẻ đơn (tám khả năng), hai quẻ đơn chồng lên thành một quẻ kép sáu hào (64 khả năng).</P>
      <H>Đọc từ dưới lên</H>
      <P>Hào được đếm từ dưới lên: hào 1 gọi là hào Sơ, hào 6 là hào Thượng. Hào dương gọi là Cửu (số 9), hào âm là Lục (số 6), nên ta có những tên như Sơ Cửu, Lục Nhị, Cửu Tam, Thượng Lục. Ba hào dưới là hạ quái (nội quái, bên trong), ba hào trên là thượng quái (ngoại quái, bên ngoài).</P>
      <H>Ý nghĩa vị trí</H>
      <Table head={["Hào", "Gợi ý truyền thống"]} rows={[
        ["1 (Sơ)", "Khởi đầu, chưa lộ diện, nền móng"],
        ["2", "Giữa hạ quái: người làm việc thực tế, thường tốt"],
        ["3", "Ranh giới trên của hạ quái: chuyển tiếp, dễ gặp nguy"],
        ["4", "Ngay dưới vị chủ: người cận kề, cần thận trọng"],
        ["5", "Giữa thượng quái: vị trí chủ đạo, thường tốt nhất"],
        ["6 (Thượng)", "Vượt quá, kết thúc hoặc đứng ngoài sự việc"],
      ]} />
      <H>Trung, chính và ứng</H>
      <P>Hào 2 và 5 ở giữa mỗi quẻ đơn nên gọi là đắc trung, tượng cho sự cân bằng. Vị trí 1, 3, 5 là vị dương, 2, 4, 6 là vị âm; hào dương ở vị dương hoặc hào âm ở vị âm gọi là đắc chính. Các cặp hào 1–4, 2–5, 3–6 gọi là ứng nhau: nếu một âm một dương thì có sự hô ứng, giúp đỡ.</P>
      <P>Những nguyên tắc này giải thích vì sao cùng một hào dương mà ở chỗ này thì tốt, ở chỗ khác lại cần thận trọng.</P>
    </>
  ),
  "bat-quai": (
    <>
      <P>Tám quẻ đơn là bộ chữ cái của Kinh Dịch. Mỗi quẻ đơn có một hình tượng thiên nhiên, một phẩm chất, một vai trong gia đình và nhiều liên hệ khác.</P>
      <Table head={["Quẻ", "Tượng", "Ngũ hành", "Gia đình", "Phẩm chất", "Hướng (Hậu Thiên)"]} rows={TRIGRAMS.map((t) => [`${t.name} ${t.han}`, t.image, t.element, t.family, t.quality, t.direction])} />
      <H>Tiên Thiên và Hậu Thiên</H>
      <P>Có hai cách xếp bát quái quen thuộc. Tiên Thiên (gắn với Phục Hy) xếp các quẻ đối nhau thành cặp: Trời đối Đất, Núi đối Đầm, Sấm đối Gió, Nước đối Lửa; thứ tự Càn 1, Đoài 2, Ly 3, Chấn 4, Tốn 5, Khảm 6, Cấn 7, Khôn 8 được dùng trong Mai Hoa Dịch Số. Hậu Thiên (gắn với Văn Vương) xếp theo vòng mùa và phương hướng, là cách dùng trong phong thủy.</P>
      <H>Từng quẻ</H>
      {TRIGRAMS.map((t) => <P key={t.id}><strong className="text-ink">{t.name} ({t.image}).</strong> {t.about} Trên cơ thể ứng với {t.body.toLowerCase()}, con vật tượng trưng là {t.animal.toLowerCase()}.</P>)}
    </>
  ),
  "cach-gieo-que": (
    <>
      <P>Cách gieo phổ biến nhất hiện nay dùng ba đồng xu. Quy ước một mặt là dương (3 điểm), mặt kia là âm (2 điểm). Mỗi lần gieo cả ba đồng và cộng lại, được một hào; gieo sáu lần, lần đầu là hào dưới cùng.</P>
      <Table head={["Tổng", "Kết quả", "Tên", "Xác suất"]} rows={[
        ["6", "Ba mặt âm", "Lão âm: hào âm động", "1/8"],
        ["7", "Một dương, hai âm", "Thiếu dương: hào dương tĩnh", "3/8"],
        ["8", "Hai dương, một âm", "Thiếu âm: hào âm tĩnh", "3/8"],
        ["9", "Ba mặt dương", "Lão dương: hào dương động", "1/8"],
      ]} />
      <H>Vì sao 7 là dương, 8 là âm?</H>
      <P>Khi hai đồng giống nhau, đồng còn lại “quyết định”: một dương giữa hai âm thì hào là dương. Đây là quy ước truyền thống, tương ứng với ý của Kinh Dịch rằng cái hiếm làm chủ.</P>
      <H>Cỏ thi</H>
      <P>Cách cổ hơn dùng 50 cọng cỏ thi, chia và đếm theo một nghi thức dài. Xác suất khác đồng xu: hào dương động (9) dễ ra hơn hào âm động (6). Cách đồng xu xuất hiện muộn hơn nhưng đơn giản nên phổ biến.</P>
      <H>Ở Kim Tuyền Thanh</H>
      <P>Mục gieo xu trực tuyến dùng nguồn ngẫu nhiên mã hóa của trình duyệt (crypto.getRandomValues), cho đúng xác suất của ba đồng xu thật. Nếu muốn, bạn có thể tự gieo xu ở nhà rồi nhập kết quả.</P>
      <H>Tâm thế khi gieo</H>
      <P>Người xưa dặn: hỏi một lần, rõ ràng, thành tâm. Gieo lại nhiều lần để tìm quẻ mình thích thì quẻ mất ý nghĩa, như lời quẻ Mông: hỏi hai ba lần là nhờn.</P>
    </>
  ),
  "hao-dong-bien-que": (
    <>
      <P>Hào 6 và 9 là hào động: chúng đang ở cực điểm và sắp chuyển sang mặt ngược lại. Quẻ gieo được gọi là bản quẻ; đổi các hào động âm thành dương, dương thành âm, ta được biến quẻ (chi quẻ), chỉ hướng sự việc đang đi tới.</P>
      <H>Đọc theo số hào động</H>
      <P>Khi có nhiều lời để đọc, nên đọc lời nào trước? Quy tắc được dùng rộng rãi nhất là của Chu Hy đời Tống, trong sách Dịch học khải mông:</P>
      <Table head={["Số hào động", "Đọc chính"]} rows={[
        ["0", "Lời quẻ của bản quẻ"],
        ["1", "Lời của hào động ấy"],
        ["2", "Lời của hai hào động, hào trên là chính"],
        ["3", "Lời quẻ của bản quẻ và biến quẻ, bản quẻ là chính"],
        ["4", "Lời hai hào không động của biến quẻ, hào dưới là chính"],
        ["5", "Lời hào duy nhất không động của biến quẻ"],
        ["6", "Quẻ Càn đọc Dụng Cửu, quẻ Khôn đọc Dụng Lục; quẻ khác đọc lời quẻ của biến quẻ"],
      ]} />
      <P>Kim Tuyền Thanh làm theo bảng này và ghi rõ quy tắc đang dùng ở phần kết quả. Đây là một quy ước, không phải luật bắt buộc; nhiều người đọc cả bản quẻ, các hào động và biến quẻ rồi tự tổng hợp.</P>
      <H>Hỗ quẻ</H>
      <P>Lấy hào 2, 3, 4 của bản quẻ làm hạ quái và hào 3, 4, 5 làm thượng quái, ta được hỗ quẻ (quẻ nhân). Hỗ quẻ được xem là diễn biến bên trong, phần “ruột” của sự việc mà bên ngoài chưa thấy.</P>
      <H>Thác quẻ và tổng quẻ</H>
      <P>Đảo âm dương cả sáu hào được thác quẻ (quẻ đối), như Càn và Khôn. Lật quẻ ngược từ trên xuống được tổng quẻ, như Thái và Bĩ. Đây là hai cách nhìn sự việc từ phía bên kia, rất hữu ích khi bạn đang kẹt trong một góc nhìn.</P>
    </>
  ),
  "mai-hoa-dich-so": (
    <>
      <P>Mai Hoa Dịch Số được gắn với Thiệu Ung (Thiệu Khang Tiết), học giả đời Bắc Tống. Tương truyền ông thấy hai con chim sẻ tranh nhau trên cành mai rơi xuống đất, liền lấy thời điểm ấy lập quẻ; vì thế phép này mang tên hoa mai.</P>
      <H>Lập quẻ theo thời gian</H>
      <P>Cách lập quẻ phổ biến nhất trong Mai Hoa dùng năm, tháng, ngày âm lịch và giờ:</P>
      <Table head={["Bước", "Cách tính"]} rows={[
        ["Số năm", "Thứ tự địa chi của năm: Tý 1, Sửu 2, … Hợi 12"],
        ["Thượng quái", "(năm + tháng + ngày) chia 8, lấy số dư (dư 0 tính là 8)"],
        ["Hạ quái", "(năm + tháng + ngày + giờ) chia 8, lấy số dư"],
        ["Hào động", "(năm + tháng + ngày + giờ) chia 6, lấy số dư (dư 0 tính là 6)"],
        ["Số giờ", "Thứ tự địa chi của giờ: Tý 1 (23h–1h), Sửu 2, … Hợi 12"],
      ]} />
      <P>Số dư được đổi ra quẻ theo thứ tự Tiên Thiên: Càn 1, Đoài 2, Ly 3, Chấn 4, Tốn 5, Khảm 6, Cấn 7, Khôn 8.</P>
      <H>Ví dụ</H>
      <P>Mùng 1 Tết năm Giáp Thìn (10/2/2024), giờ Ngọ. Năm Thìn là 5, tháng 1, ngày 1: 5 + 1 + 1 = 7, ra Cấn (núi) là thượng quái. Giờ Ngọ là 7: 7 + 7 = 14, chia 8 dư 6, ra Khảm (nước) là hạ quái. 14 chia 6 dư 2: hào 2 động. Quẻ là Sơn Thủy Mông, động hào 2.</P>
      <H>Ghi chú</H>
      <P>Kim Tuyền Thanh tính lịch âm theo múi giờ Việt Nam. Giờ Tý từ 23h được tính là giờ Tý nhưng vẫn giữ ngày của lịch dương hôm đó; một số trường phái tính sang ngày hôm sau. Mai Hoa đầy đủ còn xét thể dụng, ngũ hành sinh khắc và nhiều phép lập quẻ khác (theo số, theo chữ, theo vật), chưa có ở đây.</P>
    </>
  ),
  "64-que": (
    <>
      <P>Mỗi quẻ kép là một quẻ đơn ở trên (thượng quái) chồng lên một quẻ đơn ở dưới (hạ quái). Tìm hàng của hạ quái và cột của thượng quái để ra số và tên quẻ theo thứ tự Văn Vương.</P>
      <Table head={["Hạ \\ Thượng", ...TRIGRAMS.map((t) => t.name)]} rows={TRIGRAMS.map((lo) => [lo.name, ...TRIGRAMS.map((up) => cell(up.id, lo.id))])} />
      <H>Cách gọi tên</H>
      <P>Tên đầy đủ của một quẻ ghép tượng của thượng quái, tượng của hạ quái và tên quẻ: Thiên (trời), Trạch (đầm), Hỏa (lửa), Lôi (sấm), Phong (gió), Thủy (nước), Sơn (núi), Địa (đất). Ví dụ Địa Thiên Thái là đất ở trên, trời ở dưới. Tám quẻ có hai nửa giống nhau gọi là quẻ thuần: Thuần Càn, Thuần Khôn, …</P>
      <H>Thứ tự Văn Vương</H>
      <P>Thứ tự 64 quẻ trong sách đi từng cặp: quẻ sau thường là quẻ trước lật ngược (như Truân và Mông), hoặc đảo âm dương nếu lật ngược vẫn như cũ (như Càn và Khôn). Sách mở đầu bằng Trời và Đất, kết thúc bằng Ký Tế (đã xong) và Vị Tế (chưa xong): một vòng không bao giờ đóng hẳn.</P>
    </>
  ),
};
