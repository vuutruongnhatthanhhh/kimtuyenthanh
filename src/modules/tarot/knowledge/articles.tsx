import type { ReactNode } from "react";
import { H, P, Table } from "@/components/shared/article-parts";
import { DECK } from "../data/deck";
import { RANKS, SUITS } from "../data/minor";
import { SPREADS } from "../engine/draw";
import { MORE_TAROT_ARTICLES } from "./articles-more";
import type { TarotArticleSlug } from "./articles-index";

export const TAROT_ARTICLE_BODY: Record<TarotArticleSlug, ReactNode> = {
  "tarot-la-gi": (
    <>
      <P>Tarot là bộ bài 78 lá xuất hiện ở Ý vào thế kỷ 15, ban đầu dùng để chơi. Phải đến thế kỷ 18–19, các nhà huyền học ở Pháp và Anh mới gán cho nó ý nghĩa biểu tượng và dùng để bói. Bộ bài phổ biến nhất hiện nay được vẽ năm 1909; phần lớn ý nghĩa ta dùng hôm nay bắt nguồn từ đó.</P>
      <H>Cách hiểu hiện đại</H>
      <P>Nhiều người dùng tarot không phải để biết trước tương lai, mà như một tấm gương: lá bài gợi ra hình ảnh, câu chuyện, và chính bạn là người kết nối chúng với hoàn cảnh của mình. Khi đó tarot giống một bộ câu hỏi gợi mở hơn là lời phán.</P>
      <H>Giới hạn</H>
      <P>Việc rút bài là ngẫu nhiên. Không có bằng chứng khoa học cho thấy lá bài dự đoán được sự kiện. Hãy dùng tarot để tự suy ngẫm, và đừng để nó quyết định thay bạn những chuyện quan trọng về sức khỏe, pháp lý, tiền bạc hay các mối quan hệ.</P>
      <H>Ở Kim Tuyền Thanh</H>
      <P>Bộ bài được xáo bằng nguồn ngẫu nhiên mã hóa của trình duyệt, ngay trên máy bạn. Câu hỏi và lá bài không được gửi đi; lần trải bài chỉ giữ trong thẻ trình duyệt đang mở, đóng thẻ là mất. Hình lá bài do Kim Tuyền Thanh tự thiết kế.</P>
    </>
  ),
  "cau-truc-bo-bai": (
    <>
      <P>Bộ tarot gồm 22 lá Ẩn chính (Major Arcana) và 56 lá Ẩn phụ (Minor Arcana).</P>
      <H>Ẩn chính và hành trình của Kẻ Khờ</H>
      <P>22 lá Ẩn chính đánh số từ 0 đến XXI, thường được đọc như một hành trình: Kẻ Khờ (0) bước vào đời, gặp những người thầy, thử thách, mất mát và chuyển hóa, rồi đến Thế Giới (XXI), một vòng trọn vẹn. Khi Ẩn chính xuất hiện, câu chuyện thường chạm tới những chủ đề lớn.</P>
      <Table head={["Số", "Lá", "Tên gốc", "Từ khóa"]} rows={DECK.filter((c) => c.arcana === "major").map((c) => [c.label, c.name, c.en, c.up])} />
      <H>Ẩn phụ</H>
      <P>56 lá Ẩn phụ chia thành bốn bộ, mỗi bộ 14 lá: Át đến 10 và bốn lá hoàng gia. Ẩn phụ nói về chuyện thường ngày, những gì nằm trong tầm tay bạn điều chỉnh.</P>
    </>
  ),
  "bon-bo-an-phu": (
    <>
      <P>Mỗi bộ ứng với một nguyên tố và một lĩnh vực đời sống.</P>
      <Table head={["Bộ", "Tên gốc", "Nguyên tố", "Lĩnh vực"]} rows={SUITS.map((s) => [s.name, s.en, s.element, s.domain])} />
      <H>Ý nghĩa các bậc</H>
      <P>Các lá số đi theo một nhịp chung: Át là hạt giống, 10 là trọn vẹn. Ghép ý nghĩa bậc với lĩnh vực của bộ là cách nhanh để hiểu một lá Ẩn phụ: ví dụ 5 (xáo trộn) của Cốc (cảm xúc) là nỗi tiếc nuối.</P>
      <Table head={["Bậc", "Tên gốc", "Chủ đề"]} rows={RANKS.map((r) => [r.name, r.en, r.theme])} />
      <H>Lá hoàng gia</H>
      <P>Tiểu Đồng, Hiệp Sĩ, Nữ Hoàng và Vua có thể chỉ một người trong đời bạn, hoặc một khía cạnh của chính bạn: người học, người hành động, người nuôi dưỡng, người dẫn dắt.</P>
    </>
  ),
  "dat-cau-hoi": (
    <>
      <P>Câu hỏi tốt giúp buổi trải bài có ích hơn nhiều.</P>
      <Table head={["Thay vì", "Hãy thử"]} rows={[
        ["Anh ấy có yêu mình không?", "Mình có thể làm gì để quan hệ này lành mạnh hơn?"],
        ["Mình có được thăng chức không?", "Mình nên tập trung vào điều gì để phát triển trong công việc?"],
        ["Chuyện này sẽ thế nào?", "Mình đang chưa nhìn thấy điều gì trong chuyện này?"],
      ]} />
      <H>Vì sao câu hỏi mở tốt hơn</H>
      <P>Câu hỏi có/không đặt bạn vào thế chờ đợi kết quả. Câu hỏi mở đặt bạn vào vị trí người hành động, và lá bài trở thành gợi ý để suy nghĩ. Câu hỏi về chính mình cũng hữu ích hơn câu hỏi về người khác, vì bạn chỉ thay đổi được chính mình.</P>
      <H>Những câu không nên hỏi</H>
      <P>Đừng dùng tarot để hỏi về bệnh tật, tuổi thọ, kết quả pháp lý hay đầu tư. Những chuyện đó cần bác sĩ, luật sư, chuyên gia tài chính.</P>
    </>
  ),
  "la-nguoc": (
    <>
      <P>Khi rút, một lá có thể nằm ngược đầu. Có người đọc lá ngược, có người không; Kim Tuyền Thanh cho bạn tự chọn.</P>
      <H>Ngược không có nghĩa là xấu</H>
      <P>Lá ngược thường được hiểu là năng lượng của lá đang bị chặn, chưa phát huy, hướng vào trong hoặc biểu hiện thái quá. Ví dụ Ngôi Sao ngược không phải là “mất hết hy vọng” mà là hy vọng đang cần được nuôi lại. Một số lá vốn nặng nề như Tòa Tháp, khi ngược lại có nghĩa là thay đổi đang diễn ra nhẹ nhàng hơn.</P>
      <H>Khi nào nên bỏ lá ngược</H>
      <P>Nếu bạn mới bắt đầu, đọc toàn lá xuôi giúp làm quen với 78 lá dễ hơn. Khi đã quen, lá ngược thêm một tầng sắc thái.</P>
    </>
  ),
  "cac-trai-bai": (
    <>
      <P>Trải bài (spread) là cách sắp xếp các lá vào những vị trí có ý nghĩa riêng. Cùng một lá, ở vị trí “Trở ngại” sẽ được đọc khác với ở vị trí “Lời khuyên”.</P>
      {SPREADS.map((s) => (
        <div key={s.id}>
          <H>{s.name}</H>
          <P>{s.summary}</P>
          <Table head={["Vị trí", "Ý nghĩa"]} rows={s.positions.map((p, i) => [`${i + 1}. ${p.name}`, p.about])} />
        </div>
      ))}
    </>
  ),
  ...MORE_TAROT_ARTICLES,
};
