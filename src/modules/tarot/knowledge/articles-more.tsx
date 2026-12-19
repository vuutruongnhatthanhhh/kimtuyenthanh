import Link from "next/link";
import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { MAJOR_ASTRO, NUMBER_MEANING, majorNumber, minorAstro } from "../data/correspondences";
import { DECK, cardBySlug } from "../data/deck";
import { RANKS, SUITS } from "../data/minor";

/** Liên kết tới trang một lá bài, lấy đúng tên lá từ bộ bài. */
const C = ({ s }: { s: string }) => <Link href={`/tarot/bai/${s}`} className="text-gold-soft underline-offset-4 hover:underline">{cardBySlug(s)!.name}</Link>;
const A = ({ to, children }: { to: string; children: ReactNode }) => <Link href={to} className="text-gold-soft underline-offset-4 hover:underline">{children}</Link>;
const UL = ({ items }: { items: ReactNode[] }) => <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-6 text-lg leading-relaxed text-soft marker:text-gold">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>;

const MAJORS = DECK.filter((c) => c.arcana === "major");
const COURTS = [
  { rank: 10, role: "Người học", age: "Tuổi trẻ, người mới bắt đầu, tin tức", as: "Sự tò mò, tinh thần học hỏi, một khởi đầu còn non" },
  { rank: 11, role: "Người hành động", age: "Người trẻ đang theo đuổi mục tiêu", as: "Chuyển động, theo đuổi, có khi thái quá" },
  { rank: 12, role: "Người nuôi dưỡng", age: "Người trưởng thành, làm chủ từ bên trong", as: "Thấu hiểu, chăm sóc, làm chủ nguyên tố của bộ bằng nội tâm" },
  { rank: 13, role: "Người dẫn dắt", age: "Người trưởng thành, làm chủ ra bên ngoài", as: "Trách nhiệm, quyết định, dẫn dắt người khác" },
] as const;

/** Các bài kiến thức tarot bổ sung. */
export const MORE_TAROT_ARTICLES = {
  "hanh-trinh-ke-kho": (
    <>
      <P>22 lá Ẩn chính có thể đọc như một câu chuyện liền mạch: hành trình của <C s="ke-kho" />, người bước vào đời với hai bàn tay trắng và trái tim cởi mở. Trên đường đi, Kẻ Khờ gặp lần lượt 21 nhân vật và tình huống, mỗi lá là một bài học. Cách đọc này giúp bạn nhớ ý nghĩa các lá dễ hơn, và hiểu vì sao một lá Ẩn chính xuất hiện thường chạm tới những chủ đề lớn của đời người.</P>
      <P>Nhiều người chia hành trình thành ba chặng, mỗi chặng bảy lá, sau lá số 0.</P>
      <H>Chặng 1: Học cách sống trong thế giới (I–VII)</H>
      <P><C s="nha-ao-thuat" /> cho Kẻ Khờ biết mình có đủ công cụ và ý chí. <C s="nu-tu-te" /> dạy lắng nghe trực giác. <C s="hoang-hau" /> và <C s="hoang-de" /> như người mẹ và người cha: một bên nuôi dưỡng, một bên dạy kỷ luật và trật tự. <C s="giao-hoang" /> là trường học, truyền thống, những giá trị chung của cộng đồng.</P>
      <P>Rồi Kẻ Khờ lớn lên và phải tự chọn: <C s="tinh-nhan" /> là lựa chọn đầu tiên theo giá trị của chính mình. <C s="co-xe" /> là chiến thắng đầu đời, khi ý chí đưa mình tiến về phía trước. Đến đây, Kẻ Khờ đã có một chỗ đứng trong thế giới.</P>
      <H>Chặng 2: Quay vào bên trong (VIII–XIV)</H>
      <P>Thành công bên ngoài chưa đủ. <C s="suc-manh" /> dạy rằng sức mạnh thật là sự dịu dàng và kiên nhẫn với chính mình. <C s="an-si" /> rút lui để tìm câu trả lời bên trong. <C s="banh-xe-so-phan" /> cho thấy đời có lúc lên lúc xuống, có những điều nằm ngoài tầm tay. <C s="cong-ly" /> dạy nhận trách nhiệm cho lựa chọn của mình.</P>
      <P><C s="nguoi-treo-nguoc" /> là lúc phải dừng lại và nhìn mọi thứ từ góc ngược. <C s="su-chuyen-hoa" /> là sự kết thúc của phiên bản cũ. <C s="tiet-do" /> là sự chữa lành và cân bằng sau biến đổi: Kẻ Khờ học cách hòa hợp những mặt đối lập bên trong.</P>
      <H>Chặng 3: Đối diện bóng tối và tìm ánh sáng (XV–XXI)</H>
      <P><C s="ac-quy" /> cho Kẻ Khờ nhìn thấy những ràng buộc, ham muốn và nỗi sợ của mình. <C s="toa-thap" /> phá đổ những gì được xây trên nền không vững. Sau cơn bão, <C s="ngoi-sao" /> mang lại hy vọng, <C s="mat-trang" /> dẫn qua vùng mơ hồ của trực giác và nỗi lo, rồi <C s="mat-troi" /> chiếu sáng mọi thứ.</P>
      <P><C s="phan-xet" /> là sự thức tỉnh, nhìn lại toàn bộ hành trình với hiểu biết mới. Cuối cùng, <C s="the-gioi" /> là sự trọn vẹn: Kẻ Khờ đã hòa hợp với chính mình và thế giới. Và vòng tròn lại tiếp tục, vì sau mỗi lần trọn vẹn là một khởi đầu mới.</P>
      <H>Dùng câu chuyện này khi đọc bài</H>
      <P>Khi rút được một lá Ẩn chính, hãy hỏi: mình đang ở chặng nào của hành trình? Một lá ở chặng 1 thường nói về chuyện xây dựng, học hỏi, lựa chọn bên ngoài. Một lá ở chặng 2 nói về chuyện nội tâm. Một lá ở chặng 3 nói về những chuyển biến sâu sắc. Cách nhìn này giúp bạn hiểu lá bài trong bối cảnh lớn hơn.</P>
      <Table head={["Số", "Lá", "Bài học trên hành trình"]} rows={MAJORS.map((c) => [c.label, c.name, c.up])} />
    </>
  ),
  "y-nghia-con-so": (
    <>
      <P>Mỗi lá tarot đều mang một con số, và các lá cùng số thường có chung một sắc thái. Nắm được ý nghĩa của mười con số, bạn có thể đoán gần đúng ý nghĩa của 40 lá số trong Ẩn phụ mà không cần học thuộc từng lá: chỉ cần ghép con số với lĩnh vực của bộ.</P>
      <H>Mười con số</H>
      <Table head={["Số", "Ý nghĩa chung", "Lá Ẩn phụ", "Lá Ẩn chính cùng số"]} rows={Array.from({ length: 10 }, (_, i) => {
        const n = i + 1;
        return [String(n), NUMBER_MEANING[n].replace(/^Số \d+: /, ""), SUITS.map((s) => `${RANKS[i].name} ${s.name}`).join(", "), MAJORS.filter((c) => c.id > 0 && majorNumber(c.id) === n).map((c) => `${c.label} ${c.name}`).join(", ")];
      })} />
      <H>Ghép số với bộ</H>
      <P>Công thức đơn giản: <em>ý nghĩa con số + lĩnh vực của bộ</em>. Ví dụ, số 5 là biến động. <C s="5-gay" /> là va chạm, cạnh tranh trong hành động; <C s="5-coc" /> là nỗi tiếc nuối trong cảm xúc; <C s="5-kiem" /> là xung đột trong lời nói và suy nghĩ; <C s="5-tien" /> là khó khăn vật chất. Cùng một con số, bốn biểu hiện khác nhau.</P>
      <P>Tương tự, số 10 là hoàn tất một chu kỳ, có khi viên mãn, có khi là đỉnh điểm cần buông. <C s="10-coc" /> là hạnh phúc gia đình trọn vẹn, <C s="10-tien" /> là di sản bền vững, còn <C s="10-gay" /> là gánh nặng quá tải và <C s="10-kiem" /> là điểm thấp nhất trước bình minh.</P>
      <H>Số của lá Ẩn chính</H>
      <P>Lá Ẩn chính từ 11 đến 21 được rút gọn bằng cách cộng các chữ số: 13 thành 1 + 3 = 4, nên <C s="su-chuyen-hoa" /> có họ hàng với <C s="hoang-de" /> (IV): cả hai đều nói về cấu trúc, một bên xây, một bên dọn chỗ để xây lại. Đây là một cách đọc gợi mở, không phải quy tắc bắt buộc.</P>
      <H>Khi nhiều lá cùng số xuất hiện</H>
      <P>Nếu trong một lần trải bài có hai, ba lá cùng con số, chủ đề của con số đó đang nổi bật. Nhiều số 1 và Át: một giai đoạn khởi đầu. Nhiều số 5: biến động, cần linh hoạt. Nhiều số 9 và 10: một chương sắp khép lại.</P>
    </>
  ),
  "la-hoang-gia": (
    <>
      <P>Mỗi bộ Ẩn phụ có bốn lá hoàng gia: Tiểu Đồng, Hiệp Sĩ, Nữ Hoàng và Vua, tổng cộng 16 lá. Đây thường là những lá khó đọc nhất với người mới, vì chúng có thể chỉ một người cụ thể, một khía cạnh tính cách của chính bạn, hay một cách hành xử mà tình huống đang đòi hỏi.</P>
      <H>Bốn bậc hoàng gia</H>
      <Table head={["Bậc", "Vai trò", "Nếu là một người", "Nếu là một năng lượng"]} rows={COURTS.map((c) => [RANKS[c.rank].name, c.role, c.age, c.as])} />
      <P>Tuổi tác và giới tính trong tên lá chỉ mang tính tượng trưng. Một người lớn tuổi vẫn có thể là Tiểu Đồng khi bắt đầu học điều mới; một người nam vẫn có thể mang năng lượng Nữ Hoàng khi chăm sóc và thấu hiểu.</P>
      <H>Ghép bậc với bộ</H>
      <P>Mỗi lá hoàng gia là sự gặp nhau của một bậc và một nguyên tố. Ví dụ, Hiệp Sĩ là chuyển động; Hiệp Sĩ của Lửa (<C s="hiep-si-gay" />) lao đi đầy nhiệt huyết, Hiệp Sĩ của Nước (<C s="hiep-si-coc" />) chậm rãi mang lời mời của trái tim, Hiệp Sĩ của Khí (<C s="hiep-si-kiem" />) phi nhanh như gió, còn Hiệp Sĩ của Đất (<C s="hiep-si-tien" />) đứng vững, chậm mà chắc.</P>
      <Table head={["", ...SUITS.map((s) => `${s.name} (${s.element})`)]} rows={COURTS.map((c) => [RANKS[c.rank].name, ...SUITS.map((s) => DECK.find((x) => x.suit === s.id && x.rank === c.rank)!.up)])} />
      <H>Ba cách đọc một lá hoàng gia</H>
      <UL items={[
        <><strong className="text-ink">Một người trong đời bạn:</strong> ai đó có tính cách giống lá bài, đang hoặc sắp đóng vai trò trong chuyện bạn hỏi.</>,
        <><strong className="text-ink">Một phần của chính bạn:</strong> khía cạnh tính cách đang nổi lên, hoặc đang cần được phát huy.</>,
        <><strong className="text-ink">Lời khuyên về cách hành xử:</strong> tình huống đang cần bạn hành động như lá bài, ví dụ bình tĩnh như Vua Cốc hay thẳng thắn như Nữ Hoàng Kiếm.</>,
      ]} />
      <P>Không có cách đọc nào đúng tuyệt đối. Hãy để câu hỏi và cảm nhận của bạn chọn cách phù hợp nhất.</P>
    </>
  ),
  "nguyen-to-chiem-tinh": (
    <>
      <P>Từ cuối thế kỷ 19, hội huyền học Golden Dawn ở Anh đã gắn mỗi lá tarot với một nguyên tố, một hành tinh hoặc một cung hoàng đạo. Bộ bài Rider–Waite–Smith (1909), nền tảng của phần lớn ý nghĩa tarot hiện đại, được vẽ theo hệ thống này. Biết các tương ứng giúp bạn hiểu sâu hơn vì sao một lá mang ý nghĩa như vậy.</P>
      <H>Bốn nguyên tố</H>
      <Table head={["Bộ", "Nguyên tố", "Lĩnh vực", "Ba cung hoàng đạo"]} rows={SUITS.map((s) => [s.name, s.element, s.domain, { gay: "Bạch Dương, Sư Tử, Nhân Mã", coc: "Cự Giải, Bọ Cạp, Song Ngư", kiem: "Thiên Bình, Bảo Bình, Song Tử", tien: "Ma Kết, Kim Ngưu, Xử Nữ" }[s.id]])} />
      <P>Khi trong một lần trải bài có nhiều lá của cùng một bộ, nguyên tố đó đang chi phối câu chuyện. Thiếu hẳn một nguyên tố cũng là một gợi ý: ví dụ không có lá Cốc nào trong câu hỏi về tình cảm có thể nói rằng cảm xúc thật đang bị gạt sang bên.</P>
      <H>Ẩn chính: hành tinh và cung hoàng đạo</H>
      <P>Mười hai lá ứng với mười hai cung hoàng đạo, các lá còn lại ứng với các hành tinh hoặc nguyên tố.</P>
      <Table head={["Số", "Lá", "Tương ứng"]} rows={MAJORS.map((c, i) => [c.label, c.name, MAJOR_ASTRO[i]])} />
      <H>Ẩn phụ: 36 thập độ</H>
      <P>Mỗi cung hoàng đạo chia thành ba thập độ (mỗi phần 10°). 36 lá số từ 2 đến 10 của bốn bộ ứng với 36 thập độ này, mỗi thập độ có một hành tinh cai quản. Át và lá hoàng gia không gắn thập độ.</P>
      <Table head={["Lá", ...SUITS.map((s) => s.name)]} rows={Array.from({ length: 9 }, (_, i) => [RANKS[i + 1].name, ...SUITS.map((s) => minorAstro(s.id, i + 1)!)])} />
      <H>Dùng tương ứng chiêm tinh thế nào</H>
      <P>Bạn không cần thuộc bảng này để đọc tarot. Nhưng nếu bạn biết chút <A to="/chiem-tinh/kien-thuc">chiêm tinh</A>, tương ứng sẽ thêm một lớp ý nghĩa. Ví dụ <C s="2-kiem" /> là Mặt Trăng ở Thiên Bình: cảm xúc (Mặt Trăng) bị giữ trong trạng thái cân bằng, ngại nghiêng về bên nào (Thiên Bình), đúng như hình ảnh người phụ nữ bịt mắt giữ hai thanh kiếm.</P>
    </>
  ),
  "tarot-tinh-yeu": (
    <>
      <P>Tình cảm là chủ đề nhiều người mang đến tarot nhất. Tarot có thể giúp bạn nhìn rõ cảm xúc của mình và gợi ra những câu hỏi đáng để trò chuyện cùng người kia. Nhưng tarot không đọc được suy nghĩ của người khác, và không quyết định thay bạn.</P>
      <H>Đặt câu hỏi về tình cảm</H>
      <Table head={["Thay vì", "Hãy thử"]} rows={[
        ["Người ấy có yêu mình không?", "Mình cảm thấy thế nào trong mối quan hệ này?"],
        ["Bao giờ mình gặp được người phù hợp?", "Mình có thể làm gì để sẵn sàng cho một mối quan hệ lành mạnh?"],
        ["Người yêu cũ có quay lại không?", "Mình cần gì để bước tiếp sau chia tay?"],
        ["Hai đứa có hợp nhau không?", "Điều gì giúp hai người hiểu nhau hơn?"],
      ]} />
      <P>Câu hỏi đặt vào chính bạn sẽ cho câu trả lời bạn hành động được. Xem thêm bài <A to="/tarot/kien-thuc/dat-cau-hoi">Cách đặt câu hỏi</A>.</P>
      <H>Một kiểu trải đơn giản cho tình cảm</H>
      <P>Kiểu ba lá “Bạn, Người kia, Mối quan hệ” rất hợp để bắt đầu: lá thứ nhất là cảm xúc và nhu cầu của bạn, lá thứ hai là cách bạn đang nhìn thấy người kia (không phải suy nghĩ thật của họ), lá thứ ba là năng lượng chung giữa hai người. Bạn có thể dùng kiểu Ba lá ở trang <A to="/tarot/rut-bai">Rút bài</A> và gán ba vị trí này trong đầu.</P>
      <H>Những lá thường gặp trong câu hỏi tình cảm</H>
      <UL items={[
        <><C s="tinh-nhan" />, <C s="2-coc" />: sự đồng điệu, lựa chọn theo giá trị chung.</>,
        <><C s="at-coc" />, <C s="tieu-dong-coc" />: cảm xúc mới, lời tỏ bày.</>,
        <><C s="10-coc" />, <C s="4-gay" />: hạnh phúc gia đình, những cột mốc.</>,
        <><C s="3-kiem" />, <C s="5-coc" />: nỗi buồn cần được cảm nhận, không phải lời phán chia tay.</>,
        <><C s="ac-quy" />: những ràng buộc không lành mạnh, hoặc sức hút cần tỉnh táo.</>,
        <><C s="8-coc" />: khi một mối quan hệ không còn nuôi dưỡng mình.</>,
      ]} />
      <H>Khi lá bài làm bạn lo</H>
      <P>Một lá nặng nề không có nghĩa mối quan hệ sẽ đổ vỡ. Nó thường chỉ ra điều cần chú ý: một nỗi sợ, một vấn đề chưa nói ra. Hãy dùng nó làm điểm bắt đầu cho một cuộc trò chuyện thật lòng. Nếu quan hệ có bạo lực hay khiến bạn không an toàn, hãy tìm sự giúp đỡ từ người thân và các đường dây hỗ trợ, đừng chờ lá bài.</P>
    </>
  ),
  "doc-ket-hop": (
    <>
      <P>Đọc từng lá riêng lẻ là bước đầu. Cái hay của tarot nằm ở việc đọc các lá cùng nhau như một câu chuyện, nơi mỗi lá làm rõ, bổ sung hoặc đối lập với lá khác.</P>
      <H>Bước 1: Nhìn tổng thể trước</H>
      <UL items={[
        "Có nhiều lá Ẩn chính không? Nhiều thì câu chuyện chạm tới chủ đề lớn; ít thì là chuyện thường ngày, nằm trong tầm tay điều chỉnh.",
        "Bộ nào nổi bật? Gậy là hành động, Cốc là cảm xúc, Kiếm là suy nghĩ, Tiền là vật chất. Bộ nào vắng mặt?",
        "Con số nào lặp lại? Nhiều Át là khởi đầu, nhiều số 10 là kết thúc một chu kỳ.",
        "Nhiều lá ngược? Năng lượng đang bị chặn hoặc hướng vào trong.",
      ]} />
      <H>Bước 2: Đọc theo vị trí</H>
      <P>Mỗi vị trí trong kiểu trải có một câu hỏi riêng. Cùng là <C s="toa-thap" />, ở vị trí “Quá khứ” là một biến động đã qua và để lại bài học; ở vị trí “Trở ngại” là sự kháng cự trước thay đổi; ở vị trí “Lời khuyên” có thể là: đừng cố giữ điều đã lung lay. Xem các kiểu trải trong bài <A to="/tarot/kien-thuc/cac-trai-bai">Các kiểu trải bài</A>.</P>
      <H>Bước 3: Tìm mối nối giữa các lá</H>
      <P>Hãy nhìn các cặp lá như một câu: lá này dẫn tới lá kia thế nào? Vài ví dụ:</P>
      <Table head={["Cặp lá", "Một cách đọc"]} rows={[
        ["Kẻ Khờ + 8 Gậy", "Khởi đầu mới diễn ra nhanh, có thể vội; nhiệt huyết cần đi cùng sự chuẩn bị."],
        ["Tòa Tháp + Ngôi Sao", "Biến động rồi hồi phục: điều sụp đổ mở đường cho hy vọng mới."],
        ["2 Kiếm + Tình Nhân", "Một lựa chọn bị né tránh; câu trả lời nằm ở giá trị bạn thật sự trân trọng."],
        ["5 Tiền + 6 Tiền", "Khó khăn và sự giúp đỡ: đừng ngại xin hỗ trợ, nó ở gần."],
        ["Ẩn Sĩ + Hai Cốc", "Cần thời gian một mình trước khi mở lòng với người khác."],
        ["10 Gậy + 4 Kiếm", "Quá tải và nhu cầu nghỉ ngơi: đặt bớt gánh xuống."],
      ]} />
      <H>Bước 4: Để trực giác lên tiếng</H>
      <P>Sau khi đọc theo ý nghĩa, hãy nhìn lại các lá: hình ảnh nào chạm vào bạn nhất? Nó gợi nhớ tới điều gì đang xảy ra? Ý nghĩa bạn tự nhận ra thường đúng với bạn hơn mọi lời diễn giải có sẵn. Mỗi trang lá bài trên Kim Tuyền Thanh đều có phần câu hỏi tự suy ngẫm để bạn bắt đầu.</P>
    </>
  ),
  "tu-hoc-tarot": (
    <>
      <P>Bạn không cần thuộc lòng 78 lá trong một tuần. Cách học tarot bền nhất là làm quen từng lá qua trải nghiệm thật, mỗi ngày một chút.</P>
      <H>Lộ trình gợi ý</H>
      <Table head={["Giai đoạn", "Việc nên làm"]} rows={[
        ["Tuần 1", "Đọc bài Cấu trúc 78 lá bài và Bốn bộ Ẩn phụ. Hiểu ý nghĩa bốn nguyên tố và mười con số."],
        ["Tuần 2–4", "Mỗi ngày học một lá Ẩn chính theo thứ tự hành trình của Kẻ Khờ. Đọc trang lá bài, nhìn hình, trả lời một câu hỏi suy ngẫm."],
        ["Tháng 2", "Học Ẩn phụ theo bộ: ghép ý nghĩa con số với lĩnh vực của bộ, rồi đối chiếu với trang từng lá."],
        ["Tháng 3", "Học 16 lá hoàng gia. Thử gán mỗi lá cho một người quen để nhớ tính cách."],
        ["Sau đó", "Rút một lá mỗi ngày, ghi nhật ký, thử các kiểu trải ba lá và năm lá."],
      ]} />
      <H>Rút một lá mỗi ngày</H>
      <P>Buổi sáng, rút một lá với câu hỏi “Hôm nay mình nên chú ý điều gì?”. Đọc ý nghĩa, rồi để lá bài ở góc tâm trí suốt ngày. Buổi tối, ghi lại: lá bài gợi ra điều gì trong ngày? Sau vài tuần, bạn sẽ nhớ các lá qua chính trải nghiệm của mình chứ không qua sách vở.</P>
      <H>Nhật ký tarot</H>
      <UL items={[
        "Ngày, câu hỏi, kiểu trải và các lá đã rút (xuôi hay ngược).",
        "Ấn tượng đầu tiên khi nhìn các lá, trước khi đọc ý nghĩa.",
        "Ý nghĩa bạn đọc được và điều bạn quyết định làm.",
        "Vài ngày sau, nhìn lại: cách đọc đó giúp bạn thế nào?",
      ]} />
      <H>Những điều nên tránh</H>
      <UL items={[
        "Rút đi rút lại cho cùng một câu hỏi đến khi ra lá mình thích.",
        "Dùng tarot để quyết định chuyện sức khỏe, pháp lý, đầu tư. Những việc đó cần chuyên gia.",
        "Đọc bài cho người khác về chuyện của người thứ ba khi họ không biết.",
        "Sợ hãi các lá “xấu”. Không có lá nào là lời nguyền; mỗi lá là một góc nhìn.",
      ]} />
      <P>Bắt đầu ngay với trang <A to="/tarot/bai">Ý nghĩa 78 lá bài</A> hoặc <A to="/tarot/rut-bai">Rút bài</A>.</P>
    </>
  ),
};
