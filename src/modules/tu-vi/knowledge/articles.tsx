import type { ReactNode } from "react";
import { BRANCHES, BRANCH_ELEMENTS, ELEMENT_NAMES, NAP_AM, STEMS, STEM_ELEMENTS, polarityOf } from "@/modules/lich/can-chi";
import { PALACE_IDS, PALACE_NAMES } from "../domain/palaces";
import { MAIN_STARS, MAIN_STAR_ELEMENTS, starName } from "../domain/stars";
import type { ArticleSlug } from "./articles-index";
import { MAIN_STAR_KNOWLEDGE } from "./main-stars";
import { PALACE_KNOWLEDGE } from "./others";

const P = ({ children }: { children: ReactNode }) => <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-soft">{children}</p>;
const H = ({ children }: { children: ReactNode }) => <h2 className="mt-12 text-3xl">{children}</h2>;

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-6 overflow-x-auto" role="region" aria-label="Bảng tra" tabIndex={0}>
      <table className="w-full min-w-104 text-left">
        <thead><tr className="border-b border-gold/50 text-sm text-muted">{head.map((h) => <th key={h} scope="col" className="py-2 pr-6 font-medium">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.join()} className="border-b border-line/60">{r.map((c, i) => <td key={i} className={i === 0 ? "py-2.5 pr-6 text-ink" : "py-2.5 pr-6 text-soft"}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

const polarity = (i: number) => (polarityOf(i) === "duong" ? "Dương" : "Âm");

export const ARTICLE_BODY: Record<ArticleSlug, ReactNode> = {
  "tu-vi-la-gi": (
    <>
      <P>Tử Vi Đẩu Số là một môn mệnh lý cổ của phương Đông, truyền từ Trung Hoa sang Việt Nam. Từ giờ, ngày, tháng, năm sinh âm lịch, người xưa dựng một tấm bản đồ mười hai ô gọi là lá số, rồi đặt lên đó hơn một trăm ngôi sao mang tính biểu tượng.</P>
      <P>Những ngôi sao này phần lớn không phải thiên thể nhìn thấy được. Vị trí của chúng đến từ phép đếm theo lịch, vì vậy hai người sinh cùng giờ, cùng ngày và cùng giới tính sẽ có cùng một lá số.</P>
      <H>Một lá số được dựng thế nào</H>
      <P>Trước hết đổi ngày sinh sang âm lịch. Tháng và giờ sinh cho biết cung Mệnh ở đâu. Can chi của cung Mệnh cho ra Cục. Cục và ngày sinh cho biết sao Tử Vi nằm ở cung nào, rồi từ Tử Vi lần lượt an mười ba chính tinh còn lại. Cuối cùng là các phụ tinh theo năm, tháng, ngày và giờ.</P>
      <H>Giới hạn</H>
      <P>Chưa có bằng chứng khoa học cho thấy Tử Vi dự đoán được tương lai. Giá trị của nó nằm ở chỗ khác: một di sản văn hóa, và một bộ câu hỏi đủ phong phú để ta dừng lại nghĩ về mình.</P>
    </>
  ),
  "12-cung": (
    <>
      <P>Mỗi cung trên lá số nói về một lĩnh vực đời sống. Cung Mệnh được định trước, mười một cung còn lại xếp lần lượt theo chiều kim đồng hồ. Không cung nào được đọc một mình: luôn xem cùng hai cung tam hợp và cung đối diện, gọi là tam phương tứ chính.</P>
      <dl className="mt-8 grid gap-x-12 sm:grid-cols-2">
        {PALACE_IDS.map((id) => <div key={id} className="border-t border-line/70 py-5"><dt className="font-display text-2xl text-gold-soft">{PALACE_NAMES[id]}</dt><dd className="mt-1 text-soft">{PALACE_KNOWLEDGE[id].meaning}</dd></div>)}
      </dl>
      <H>Còn cung Thân?</H>
      <P>Thân không phải cung thứ mười ba. Nó luôn nằm chung với một trong sáu cung: Mệnh, Phúc Đức, Quan Lộc, Thiên Di, Tài Bạch hoặc Phu Thê, và được hiểu là phần con người bồi đắp dần theo năm tháng.</P>
    </>
  ),
  "14-chinh-tinh": (
    <>
      <P>Mười bốn chính tinh chia thành hai chòm. Chòm Tử Vi có sáu sao an ngược chiều kim đồng hồ, chòm Thiên Phủ có tám sao an thuận chiều. Tử Vi và Thiên Phủ luôn đối xứng nhau qua trục Dần – Thân.</P>
      {([["Chòm Tử Vi", MAIN_STARS.slice(0, 6)], ["Chòm Thiên Phủ", MAIN_STARS.slice(6)]] as const).map(([label, ids]) => (
        <section key={label}>
          <H>{label}</H>
          {ids.map((id) => {
            const k = MAIN_STAR_KNOWLEDGE[id];
            return (
              <article key={id} id={id} className="mt-6 border-t border-line/70 pt-5">
                <h3 className="text-2xl text-gold-soft">{starName(id)}</h3>
                <p className="text-sm text-muted">{k.epithet}. Hành {ELEMENT_NAMES[MAIN_STAR_ELEMENTS[id]]}.</p>
                <p className="mt-2 max-w-[68ch] text-soft">{k.overview}</p>
              </article>
            );
          })}
        </section>
      ))}
      <p className="mt-10 max-w-[68ch] text-sm text-muted">Phần mô tả do Mệnh An biên soạn theo ý nghĩa truyền thống, đang chờ chuyên gia thẩm định. Ngũ hành của một vài sao có cách gán khác nhau giữa các sách.</p>
    </>
  ),
  "can-chi": (
    <>
      <P>Can chi là cách đánh số thời gian của người xưa. Mười thiên can ghép với mười hai địa chi theo quy tắc dương đi với dương, âm đi với âm, tạo thành sáu mươi cặp gọi là lục thập hoa giáp. Hết sáu mươi lại quay về đầu.</P>
      <H>Mười thiên can</H>
      <Table head={["Can", "Âm dương", "Ngũ hành"]} rows={STEMS.map((s, i) => [s, polarity(i), ELEMENT_NAMES[STEM_ELEMENTS[i]]])} />
      <H>Mười hai địa chi</H>
      <Table head={["Chi", "Âm dương", "Ngũ hành", "Giờ"]} rows={BRANCHES.map((b, i) => [b, polarity(i), ELEMENT_NAMES[BRANCH_ELEMENTS[i]], `${(i * 2 + 23) % 24}:00–${(i * 2) % 24}:59`])} />
      <P>Năm 2026 là Bính Ngọ: can Bính thuộc dương Hỏa, chi Ngọ cũng thuộc dương Hỏa.</P>
    </>
  ),
  "ngu-hanh": (
    <>
      <P>Kim, Mộc, Thủy, Hỏa, Thổ là năm cách vận động của sự vật hơn là năm chất liệu. Mộc là vươn lên, Hỏa là bốc tỏa, Thổ là nuôi giữ, Kim là thu lại, Thủy là lắng xuống.</P>
      <H>Tương sinh và tương khắc</H>
      <Table head={["Hành", "Sinh ra", "Khắc chế"]} rows={[["Mộc", "Hỏa", "Thổ"], ["Hỏa", "Thổ", "Kim"], ["Thổ", "Kim", "Thủy"], ["Kim", "Thủy", "Mộc"], ["Thủy", "Mộc", "Hỏa"]]} />
      <P>Sinh không hẳn tốt, khắc không hẳn xấu. Một hành được sinh quá nhiều cũng mất cân bằng, và có khắc thì mới có hình dạng.</P>
      <H>Năm chỗ hay nhầm</H>
      <P>Cùng là ngũ hành nhưng có nhiều lớp khác nhau: hành của thiên can, hành của địa chi, hành nạp âm của năm sinh (thường gọi là mệnh), hành của Cục trong lá số, và hành được tính trong Bát Tự. Chúng không thay thế cho nhau. Người sinh năm 1990 có can Canh thuộc Kim, chi Ngọ thuộc Hỏa, nhưng nạp âm lại là Lộ Bàng Thổ.</P>
      <H>Ba mươi nạp âm</H>
      <Table head={["Cặp can chi", "Nạp âm", "Hành"]} rows={NAP_AM.map((n, i) => [`${STEMS[(i * 2) % 10]} ${BRANCHES[(i * 2) % 12]}, ${STEMS[(i * 2 + 1) % 10]} ${BRANCHES[(i * 2 + 1) % 12]}`, n.name, ELEMENT_NAMES[n.element]])} />
    </>
  ),
  "am-duong": (
    <>
      <P>Âm và dương là hai mặt của cùng một sự vật: sáng và tối, động và tĩnh, mở ra và thu vào. Không mặt nào tốt hơn.</P>
      <H>Dương Nam, Âm Nữ</H>
      <P>Trong Tử Vi, người sinh năm có can dương (Giáp, Bính, Mậu, Canh, Nhâm) mang tính dương, người sinh năm can âm mang tính âm. Ghép với giới tính ta có bốn nhóm: Dương Nam, Âm Nam, Dương Nữ, Âm Nữ.</P>
      <P>Nhóm này quyết định chiều đi của đại vận, vòng Tràng Sinh, vòng Bác Sĩ và cách an Hỏa Tinh, Linh Tinh. Dương Nam và Âm Nữ đi thuận chiều kim đồng hồ, Âm Nam và Dương Nữ đi ngược lại. Vì vậy hai người sinh cùng giờ nhưng khác giới tính sẽ có lá số khác nhau.</P>
      <H>Thuận lý và nghịch lý</H>
      <P>Cung Mệnh nằm ở cung dương (Tý, Dần, Thìn, Ngọ, Thân, Tuất) hay cung âm cũng được so với năm sinh. Cùng tính gọi là thuận lý, khác tính gọi là nghịch lý.</P>
    </>
  ),
  "ngu-hanh-cuc": (
    <>
      <P>Cục là con số đi kèm một hành, tính từ nạp âm của can chi cung Mệnh. Nó không phải mệnh theo năm sinh, dù cùng dùng tên ngũ hành.</P>
      <Table head={["Cục", "Số", "Tuổi bắt đầu đại vận"]} rows={[["Thủy nhị cục", "2", "2 tuổi"], ["Mộc tam cục", "3", "3 tuổi"], ["Kim tứ cục", "4", "4 tuổi"], ["Thổ ngũ cục", "5", "5 tuổi"], ["Hỏa lục cục", "6", "6 tuổi"]]} />
      <H>Cục dùng để làm gì</H>
      <P>Lấy ngày sinh âm lịch chia cho số cục để biết sao Tử Vi nằm ở đâu. Vì mười bốn chính tinh đều neo vào Tử Vi, chỉ cần Cục khác đi là toàn bộ chính tinh đổi chỗ. Giờ sinh lệch một canh có thể làm Cục thay đổi, đó là lý do giờ sinh quan trọng đến vậy.</P>
    </>
  ),
  "tu-vi-va-bat-tu": (
    <>
      <P>Cả hai đều bắt đầu từ ngày giờ sinh và can chi, nên rất dễ lẫn. Nhưng cách tính và cách đọc khác hẳn nhau.</P>
      <Table
        head={["", "Tử Vi Đẩu Số", "Bát Tự (Tứ Trụ)"]}
        rows={[
          ["Lịch", "Âm lịch, đổi năm vào mồng một Tết", "Tiết khí, đổi năm vào Lập xuân"],
          ["Tháng", "Theo tháng âm, có xét tháng nhuận", "Theo tiết khí, không có tháng nhuận"],
          ["Hình thức", "Lá số mười hai cung và hơn trăm sao", "Bốn cột can chi, tổng cộng tám chữ"],
          ["Cách đọc", "Sao ở cung nào, hội với sao nào", "Cân bằng ngũ hành quanh can ngày"],
        ]}
      />
      <P>Người sinh ngày 10 tháng 2 năm 2025 đã qua cả Tết lẫn Lập xuân nên can chi năm giống nhau ở hai hệ. Nhưng người sinh ngày 1 tháng 2 năm 2025 thì Tử Vi tính là năm Ất Tỵ, còn Bát Tự vẫn tính là Giáp Thìn.</P>
    </>
  ),
};
