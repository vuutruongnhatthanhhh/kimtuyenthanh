import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { CONTROLLED_BY, GENERATED_BY } from "@/modules/phong-thuy/engine/bat-trach";
import { COMMON_SURNAMES, NAME_WORDS } from "../data/names";
import type { NamingArticleSlug } from "./articles-index";

const ELEMENTS: Element[] = ["kim", "moc", "thuy", "hoa", "tho"];
const examples = (e: Element) => NAME_WORDS.filter((w) => w.element === e).slice(0, 8).map((w) => `${w.word} ${w.han}`).join(", ");

export const NAMING_ARTICLE_BODY: Record<NamingArticleSlug, ReactNode> = {
  "ho-ten-nguoi-viet": (
    <>
      <P>Họ tên người Việt thường có ba phần: họ, chữ đệm (tên lót) và tên. Khác với nhiều nước phương Tây, người Việt gọi nhau bằng tên, là chữ cuối cùng, chứ không bằng họ.</P>
      <Table head={["Phần", "Vai trò", "Ví dụ"]} rows={[
        ["Họ", "Theo cha hoặc mẹ, nối dòng họ", "Nguyễn, Trần, Lê"],
        ["Chữ đệm", "Phân biệt giới, thứ bậc, hoặc thêm ý nghĩa", "Văn, Thị, Minh, Ngọc"],
        ["Tên", "Tên gọi hằng ngày", "An, Minh, Lan"],
      ]} />
      <H>Họ phổ biến</H>
      <P>Một số ít họ chiếm phần lớn dân số; riêng họ Nguyễn được ước tính chiếm khoảng 38%. Các họ thường gặp: {COMMON_SURNAMES.join(", ")}. Có những họ kép như Tôn Nữ, Tôn Thất, Âu Dương.</P>
      <H>Chữ đệm qua thời gian</H>
      <P>Xưa, “Văn” thường dành cho nam và “Thị” cho nữ, giúp nhận ra giới tính ngay từ tên. Ngày nay, cha mẹ chọn chữ đệm tự do hơn để tên thêm ý nghĩa (Gia, Minh, Bảo, Ngọc…). Nhiều gia đình đặt chữ đệm theo thế hệ, để anh chị em cùng lứa có chung một chữ.</P>
      <H>Tên bốn chữ</H>
      <P>Tên bốn chữ như Nguyễn Lê Minh Anh (ghép họ cha và họ mẹ) ngày càng phổ biến. Pháp luật không cấm, nhưng nên cân nhắc độ dài khi điền giấy tờ, biểu mẫu.</P>
    </>
  ),
  "han-viet-trong-ten": (
    <>
      <P>Phần lớn tên người Việt là chữ Hán Việt. Một âm thường ứng với nhiều chữ Hán khác nghĩa, nên cùng là “Dương”, có thể là 陽 (mặt trời) hay 洋 (biển lớn). Nghĩa thật của tên là nghĩa của chữ cha mẹ đã chọn.</P>
      <Table head={["Âm", "Chữ", "Nghĩa"]} rows={NAME_WORDS.filter((w) => NAME_WORDS.filter((x) => x.word === w.word).length > 1).map((w) => [w.word, w.han, w.meaning])} />
      <H>Tên thuần Việt</H>
      <P>Bên cạnh Hán Việt, nhiều tên thuần Việt rất đẹp: Mây, Nắng, Sông, Bông, Na, Mít (thường làm tên ở nhà). Tên thuần Việt không có chữ Hán nên cũng không xét hành theo bộ thủ.</P>
      <H>Ghi lại chữ Hán của con</H>
      <P>Nếu gia đình chọn tên theo chữ Hán, hãy ghi lại chữ đó (trong sổ tay, gia phả) để sau này con biết tên mình mang nghĩa gì. Trên giấy khai sinh chỉ ghi chữ quốc ngữ.</P>
      <H>Đọc lái</H>
      <P>Trước khi chốt, hãy thử ghép họ tên và đọc lái xem có ra nghĩa trêu chọc không. Trẻ con ở trường rất giỏi việc này.</P>
    </>
  ),
  "ngu-hanh-trong-ten": (
    <>
      <P>Một cách đặt tên theo phong thủy là chọn chữ mang hành hợp với mệnh của con. Mệnh ở đây là mệnh nạp âm theo năm sinh âm lịch.</P>
      <H>Hành của chữ</H>
      <P>Hành của một chữ Hán thường được xét theo bộ thủ hoặc nghĩa: bộ Thủy (氵), bộ Vũ (雨) là Thủy; bộ Mộc (木), bộ Thảo (艹) là Mộc; bộ Hỏa (火, 灬), bộ Nhật (日) là Hỏa; bộ Thổ (土), bộ Sơn (山), bộ Thạch (石) là Thổ; bộ Kim (金) là Kim.</P>
      <Table head={["Hành", "Ví dụ trong từ điển Kim Tuyền Thanh"]} rows={ELEMENTS.map((e) => [ELEMENT_NAMES[e], examples(e)])} />
      <H>So với mệnh</H>
      <Table head={["Mệnh con", "Chữ nên chọn (bản mệnh, tương sinh)", "Chữ nên tránh (khắc mệnh)"]} rows={ELEMENTS.map((e) => [ELEMENT_NAMES[e], `${ELEMENT_NAMES[e]}, ${ELEMENT_NAMES[GENERATED_BY[e]]}`, ELEMENT_NAMES[CONTROLLED_BY[e]]])} />
      <H>Giới hạn</H>
      <P>Nhiều chữ đẹp như An, Bảo, Ngọc, Tâm không có bộ thủ chỉ rõ hành, và các sách gán hành khác nhau. Kim Tuyền Thanh chỉ gán hành khi bộ thủ hoặc nghĩa đủ rõ, còn lại để “chưa rõ”. Ngũ hành nên là một tiêu chí phụ, sau ý nghĩa và âm điệu.</P>
    </>
  ),
  "am-dieu-cua-ten": (
    <>
      <P>Tiếng Việt có sáu thanh, chia làm hai nhóm: thanh bằng (ngang, huyền) và thanh trắc (sắc, hỏi, ngã, nặng). Cách các thanh nối nhau quyết định một cái tên nghe êm hay mạnh.</P>
      <Table head={["Kiểu", "Ví dụ", "Cảm nhận"]} rows={[
        ["Bằng trắc xen kẽ", "Trần Bảo An (B-T-B)", "Có nhịp lên xuống, dễ nghe"],
        ["Có cả hai", "Nguyễn Minh Anh (T-B-B)", "Có nhịp"],
        ["Toàn bằng", "Lê Minh Châu (B-B-B)", "Êm, nhẹ, có người thấy hơi đều"],
        ["Toàn trắc", "Phạm Ngọc Thảo (T-T-T)", "Mạnh, gọn, có người thấy hơi gắt"],
      ]} />
      <P>Không có kiểu nào là “xấu”: đây chỉ là cảm nhận về âm thanh. Nhiều người thích kết thúc tên bằng thanh bằng để tiếng gọi vang và kéo dài được.</P>
      <H>Âm đầu</H>
      <P>Khi cả họ, đệm, tên cùng âm đầu (như Nguyễn Ngọc Ngân), tên có vần láy dễ nhớ nhưng đọc nhanh dễ líu. Ngược lại, chữ đệm và tên khác âm đầu giúp tên rõ ràng hơn khi gọi.</P>
      <H>Đọc thử</H>
      <P>Cách kiểm tra tốt nhất là đọc to họ tên vài lần, gọi tên như khi ở nhà (“An ơi!”), và nghe người khác đọc. Thử cả với giọng các vùng miền mà gia đình hay tiếp xúc.</P>
    </>
  ),
  "kieng-huy": (
    <>
      <P>Kiêng húy là tục tránh gọi hoặc dùng tên của người bề trên. Xưa, người dân phải kiêng tên vua và các bậc tôn quý; trong gia đình, con cháu kiêng tên ông bà, cha mẹ và tổ tiên.</P>
      <H>Khi đặt tên cho con</H>
      <P>Nhiều gia đình vẫn giữ lệ không đặt tên con trùng với tên ông bà, cô dì chú bác trong họ. Trước khi chọn, hãy hỏi ông bà hoặc xem gia phả. Một số gia đình còn tránh tên trùng với người lớn bên nhà ngoại hay nhà nội gần gũi.</P>
      <H>Tên ở nhà</H>
      <P>Xưa có tục đặt tên ở nhà thật mộc mạc để “dễ nuôi”. Ngày nay, tên ở nhà chủ yếu là tên gọi thân mật, vui tai: Bin, Bông, Mít, Na, Gạo. Tên ở nhà không cần ghi vào giấy khai sinh.</P>
      <H>Giữ ý nghĩa, bỏ nỗi sợ</H>
      <P>Kiêng húy thể hiện sự kính trọng với người lớn. Đó là điều đáng giữ. Còn những lời đồn rằng tên này, tên kia “khắc” cha mẹ hay “nặng vía” thì không có cơ sở, cha mẹ không cần lo lắng.</P>
    </>
  ),
  "phap-luat-ve-ten": (
    <>
      <P>Bộ luật Dân sự 2015 (Điều 26 đến Điều 28) quy định về quyền có họ tên và quyền thay đổi họ, tên. Dưới đây là những điểm chính để tham khảo; khi làm thủ tục, hãy hỏi cơ quan hộ tịch nơi đăng ký.</P>
      <Table head={["Nội dung", "Điểm chính"]} rows={[
        ["Họ của con", "Theo họ cha đẻ hoặc họ mẹ đẻ, theo thỏa thuận của cha mẹ; không thỏa thuận được thì theo tập quán."],
        ["Ngôn ngữ", "Tên phải bằng tiếng Việt hoặc tiếng dân tộc khác của Việt Nam."],
        ["Không được", "Đặt tên bằng số, hoặc bằng một ký tự mà không phải là chữ."],
        ["Hạn chế", "Không đặt tên xâm phạm quyền, lợi ích hợp pháp của người khác hoặc trái các nguyên tắc cơ bản của pháp luật dân sự."],
        ["Đổi tên", "Chỉ được đổi trong một số trường hợp luật định, ví dụ tên gây nhầm lẫn, ảnh hưởng đến tình cảm gia đình, danh dự."],
      ]} />
      <H>Tên nước ngoài</H>
      <P>Vì tên phải bằng tiếng Việt hoặc tiếng dân tộc của Việt Nam, những tên như “Anna” hay “John” thường dùng làm tên gọi ở nhà. Cha mẹ muốn con có tên dễ đọc với người nước ngoài có thể chọn tên tiếng Việt ngắn, ít dấu như An, Lan, Minh, Nam.</P>
      <H>Khai sinh</H>
      <P>Cha mẹ có trách nhiệm đăng ký khai sinh cho con trong thời hạn luật định sau khi sinh. Tên đã ghi trong giấy khai sinh sẽ theo con trên mọi giấy tờ, vì vậy nên quyết định kỹ trước ngày đi đăng ký.</P>
    </>
  ),
  "dat-ten-thoi-nay": (
    <>
      <P>Ngoài ý nghĩa và phong tục, một cái tên còn đi cùng con qua trường lớp, công việc, giấy tờ và có thể cả những chuyến đi xa. Vài điều thực tế nên cân nhắc:</P>
      <Table head={["Điều", "Vì sao"]} rows={[
        ["Dễ đọc, dễ viết", "Thầy cô, bạn bè, đồng nghiệp gọi đúng ngay từ lần đầu."],
        ["Khi bỏ dấu", "Hộ chiếu, email, tài khoản quốc tế đều bỏ dấu. “Thảo” thành “Thao”, “Đức” thành “Duc”: hãy xem tên không dấu có còn đẹp không."],
        ["Không quá phổ biến", "Một lớp học có ba bạn cùng tên dễ gây nhầm lẫn; tra xem tên đang thịnh hành thế nào."],
        ["Không quá lạ", "Tên quá lạ hoặc quá dài có thể làm con mệt mỏi vì phải đánh vần mãi."],
        ["Chữ viết tắt", "Ghép chữ cái đầu họ tên xem có thành từ khó nghe không."],
        ["Lớn lên vẫn hợp", "Tên dễ thương lúc bé vẫn cần phù hợp khi con là người trưởng thành."],
      ]} />
      <H>Cả nhà cùng chọn</H>
      <P>Hãy lập một danh sách ngắn, đọc to cùng cả nhà, để ông bà góp ý. Một cái tên được cả gia đình yêu thích sẽ được gọi bằng tất cả sự trìu mến; đó mới là điều quý nhất.</P>
    </>
  ),
};
