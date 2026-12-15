import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { MODERN_RULER, SIGN_ELEMENT, TRADITIONAL_RULER } from "../engine/chart";
import { PLANET_IDS } from "../engine/ephemeris";
import type { AstroArticleSlug } from "./articles-index";
import { ASPECT_TEXT, HOUSES, PLANETS } from "./planets";
import { ELEMENT_TEXT, MODALITY_TEXT, SIGNS } from "./signs";

const rulerName = (i: number) => (MODERN_RULER[i] === TRADITIONAL_RULER[i] ? PLANETS[MODERN_RULER[i]].name : `${PLANETS[MODERN_RULER[i]].name} (cổ điển: ${PLANETS[TRADITIONAL_RULER[i]].name})`);

export const ASTRO_ARTICLE_BODY: Record<AstroArticleSlug, ReactNode> = {
  "chiem-tinh-la-gi": (
    <>
      <P>Chiêm tinh học phương Tây đọc vị trí Mặt Trời, Mặt Trăng và các hành tinh tại thời điểm và nơi bạn sinh. Hình ảnh bầu trời lúc ấy gọi là bản đồ sao (natal chart). Môn này bắt nguồn từ Lưỡng Hà, phát triển ở Hy Lạp cổ đại rồi được làm mới vào thế kỷ 20 theo hướng tâm lý học.</P>
      <H>Ba lớp của một bản đồ sao</H>
      <P><strong className="text-ink">Hành tinh</strong> là “cái gì”: mỗi hành tinh là một phần trong con người bạn (cảm xúc, tư duy, tình cảm…). <strong className="text-ink">Cung hoàng đạo</strong> là “như thế nào”: phong cách mà phần đó biểu hiện. <strong className="text-ink">Nhà</strong> là “ở đâu”: lĩnh vực đời sống nơi nó hoạt động. Góc chiếu cho biết các phần ấy phối hợp hay giằng co.</P>
      <H>Hoàng đạo nhiệt đới</H>
      <P>Chiêm tinh phương Tây tính cung theo mùa: Bạch Dương bắt đầu tại điểm xuân phân, không theo vị trí các chòm sao thật. Do hiện tượng tuế sai, hai hệ này đã lệch nhau gần một cung. Chiêm tinh Ấn Độ (Vệ Đà) dùng hoàng đạo theo chòm sao nên cung của bạn ở đó có thể khác.</P>
      <H>Giới hạn</H>
      <P>Vị trí hành tinh là dữ liệu thiên văn có thể kiểm chứng; còn ý nghĩa gán cho chúng là hệ thống biểu tượng, chưa được khoa học chứng minh có khả năng mô tả tính cách hay dự đoán tương lai. Hãy đọc bản đồ sao như một tấm gương gợi mở, không phải bản án.</P>
    </>
  ),
  "12-cung-hoang-dao": (
    <>
      <P>Hoàng đạo là đường đi biểu kiến của Mặt Trời trên bầu trời trong một năm, chia đều thành mười hai cung, mỗi cung 30°. Ngày giao cung dưới đây là gần đúng; mỗi năm có thể lệch một ngày, nên người sinh quanh ngày giao cung nên lập bản đồ đầy đủ để biết chắc.</P>
      <Table head={["Cung", "Ngày (gần đúng)", "Nguyên tố", "Chủ tinh"]} rows={SIGNS.map((s, i) => [s.name, s.dates, ELEMENT_TEXT[SIGN_ELEMENT[i]].name, rulerName(i)])} />
      <H>Từ khóa từng cung</H>
      <Table head={["Cung", "Từ khóa"]} rows={SIGNS.map((s) => [s.name, s.keywords])} />
    </>
  ),
  "cac-hanh-tinh": (
    <>
      <P>Trong chiêm tinh, Mặt Trời và Mặt Trăng cũng được gọi chung là “hành tinh”. Bảy thiên thể đầu (Mặt Trời tới Sao Thổ) đi tương đối nhanh, gọi là hành tinh cá nhân và xã hội. Ba hành tinh ngoài đi rất chậm nên mang tính thế hệ.</P>
      <Table head={["Hành tinh", "Từ khóa", "Một vòng hoàng đạo"]} rows={PLANET_IDS.map((id, i) => [PLANETS[id].name, PLANETS[id].keyword, ["1 năm", "27,3 ngày", "khoảng 1 năm", "khoảng 1 năm", "khoảng 2 năm", "khoảng 12 năm", "khoảng 29,5 năm", "khoảng 84 năm", "khoảng 165 năm", "khoảng 248 năm"][i]])} />
      <H>Nghịch hành</H>
      <P>Khi Trái Đất vượt qua một hành tinh (hoặc bị một hành tinh trong vượt qua), hành tinh đó trông như đi lùi vài tuần. Trong bản đồ cá nhân, hành tinh nghịch hành được hiểu là năng lượng hướng vào trong hơn. Chuyện “Sao Thủy nghịch hành làm hỏng mọi việc” là cách nói phóng đại phổ biến trên mạng.</P>
    </>
  ),
  "cung-moc": (
    <>
      <P>Khi người ta hỏi “bạn cung gì”, câu trả lời thường là cung Mặt Trời. Nhưng một bản đồ sao có ít nhất ba điểm quan trọng ngang nhau.</P>
      <Table head={["Điểm", "Nói về", "Cần gì để tính"]} rows={[["Mặt Trời", "Con người cốt lõi, hướng muốn tỏa sáng", "Ngày sinh"], ["Mặt Trăng", "Cảm xúc, nhu cầu an toàn", "Ngày sinh, tốt nhất có giờ (Mặt Trăng đổi cung mỗi 2–3 ngày)"], ["Cung mọc", "Phong thái, ấn tượng đầu tiên", "Giờ sinh chính xác và nơi sinh"]]} />
      <H>Vì sao cung mọc cần giờ sinh</H>
      <P>Trái Đất quay một vòng mỗi ngày nên cả mười hai cung lần lượt mọc ở chân trời phía đông, trung bình mỗi cung khoảng hai giờ. Lệch nửa giờ có thể đổi cung mọc nếu bạn sinh gần lúc giao cung. Cung mọc cũng là điểm bắt đầu của nhà 1 nên quyết định toàn bộ mười hai nhà.</P>
      <H>Chủ tinh bản đồ</H>
      <P>Hành tinh cai quản cung mọc được gọi là chủ tinh bản đồ, như “người dẫn đường” của cả bản đồ. Ví dụ cung mọc Thiên Bình thì chủ tinh là Sao Kim; nhà mà Sao Kim đứng sẽ là lĩnh vực được nhấn mạnh trong đời.</P>
    </>
  ),
  "12-nha": (
    <>
      <P>Nếu cung hoàng đạo chia bầu trời theo mùa, thì nhà chia bầu trời theo chuyển động quay của Trái Đất trong ngày, bắt đầu từ cung mọc.</P>
      <Table head={["Nhà", "Lĩnh vực"]} rows={HOUSES.map((h) => [h.name, h.area])} />
      <H>Các hệ chia nhà</H>
      <P>Có nhiều cách chia nhà. Trọn cung (Whole Sign) là cách cổ nhất: mỗi cung là một nhà, nhà 1 là cả cung mọc. Placidus, phổ biến trong chiêm tinh hiện đại, chia theo thời gian và cho các nhà rộng hẹp khác nhau, gặp khó ở vĩ độ cao. Kim Tuyền Thanh dùng Whole Sign vì đơn giản, rõ ràng và dùng được ở mọi nơi; hành tinh nằm sát ranh giới có thể được hệ khác xếp sang nhà kế bên.</P>
      <P>Nhà trống (không có hành tinh) không có nghĩa là lĩnh vực đó kém quan trọng; nó vận hành theo phong cách của cung nằm ở nhà đó và của chủ tinh cung ấy.</P>
    </>
  ),
  "goc-chieu": (
    <>
      <P>Góc chiếu là khoảng cách góc đặc biệt giữa hai hành tinh trên vòng hoàng đạo. Các góc này lấy từ việc chia vòng tròn cho 1, 2, 3, 4, 6.</P>
      <Table head={["Góc chiếu", "Góc", "Ý nghĩa"]} rows={(Object.keys(ASPECT_TEXT) as (keyof typeof ASPECT_TEXT)[]).map((k) => [ASPECT_TEXT[k].name, `${({ conjunction: 0, sextile: 60, square: 90, trine: 120, opposition: 180 })[k]}°`, ASPECT_TEXT[k].about])} />
      <H>Biên độ (orb)</H>
      <P>Hai hành tinh hiếm khi cách nhau đúng 90° hay 120°, nên người ta chấp nhận một biên độ vài độ. Góc càng khít thì càng mạnh. Mỗi trường phái dùng biên độ hơi khác nhau; Kim Tuyền Thanh dùng 8° cho giao hội và đối đỉnh, 7° cho vuông và tam hợp, 4° cho lục hợp, nới thêm 2° khi có Mặt Trời hoặc Mặt Trăng.</P>
      <H>Góc “xấu” không xấu</H>
      <P>Vuông góc và đối đỉnh tạo căng thẳng, nhưng chính căng thẳng là động lực để thay đổi. Nhiều bản đồ của người thành công có nhiều góc vuông. Tam hợp dễ chịu nhưng đôi khi khiến người ta ỷ lại vào tài năng sẵn có.</P>
    </>
  ),
  "nguyen-to-tinh-chat": (
    <>
      <P>Mỗi cung hoàng đạo mang một nguyên tố và một tính chất. Ghép bốn nguyên tố với ba tính chất cho ra đúng mười hai cung.</P>
      <Table head={["Nguyên tố", "Các cung", "Khi nổi bật"]} rows={(Object.keys(ELEMENT_TEXT) as (keyof typeof ELEMENT_TEXT)[]).map((k) => [ELEMENT_TEXT[k].name, ELEMENT_TEXT[k].signs, ELEMENT_TEXT[k].many])} />
      <Table head={["Tính chất", "Các cung", "Khi nổi bật"]} rows={(Object.keys(MODALITY_TEXT) as (keyof typeof MODALITY_TEXT)[]).map((k) => [MODALITY_TEXT[k].name, MODALITY_TEXT[k].signs, MODALITY_TEXT[k].many])} />
      <H>Bốn nguyên tố khác ngũ hành</H>
      <P>Bốn nguyên tố của chiêm tinh phương Tây (Lửa, Đất, Khí, Nước) đến từ triết học Hy Lạp, khác với ngũ hành Kim, Mộc, Thủy, Hỏa, Thổ của phương Đông. Hai hệ không quy đổi trực tiếp được cho nhau. Ví dụ, cung Kim Ngưu là Đất trong chiêm tinh, không liên quan đến mệnh Thổ trong Tử Vi.</P>
    </>
  ),
};
