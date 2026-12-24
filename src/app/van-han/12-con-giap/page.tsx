import Link from "next/link";
import { CloudDivider } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { articleLd, jsonLdHtml } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { BRANCHES } from "@/modules/lich/can-chi";
import { branchRelations, taiTueOf } from "@/modules/van-han/engine/fortune";
import { CON_GIAP_2027, YEAR_2027 } from "@/modules/van-han/knowledge/year-2027";
import { TAI_TUE_NAMES } from "@/modules/van-han/knowledge/relations";

const TITLE = "Vận hạn 2027 của 12 con giáp";
const DESC = "Năm Đinh Mùi 2027 thuận hay nghịch với từng tuổi: Tý, Sửu, Dần, Mão, Thìn, Tỵ, Ngọ, Mùi, Thân, Dậu, Tuất, Hợi. Tuổi nào phạm Thái Tuế, tuổi nào hợp năm.";
export const metadata = pageMeta(TITLE, DESC, "/van-han/12-con-giap");

const MUI = 7;
const REL_LABEL = { xung: "Xung", "luc-hop": "Lục hợp", "tam-hop": "Tam hợp", hinh: "Hình", hai: "Hại", pha: "Phá" } as const;

const rows = BRANCHES.map((_, b) => {
  const tt = taiTueOf(MUI, b);
  const rel = branchRelations(MUI, b);
  const good = rel.some((r) => r === "luc-hop" || r === "tam-hop");
  return { b, tt, rel, good, ...CON_GIAP_2027[b] };
});

export default function Page() {
  const jsonLd = articleLd({ path: "/van-han/12-con-giap", title: TITLE, description: DESC });
  return (
    <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />
      <p className="text-sm font-medium tracking-wide text-gold uppercase">Năm Đinh Mùi 2027</p>
      <h1 className="mt-2 max-w-3xl text-4xl sm:text-5xl">{TITLE}</h1>
      <p className="mt-4 max-w-prose text-lg text-soft">Bảng dưới đây chỉ dựa vào chi năm sinh của bạn (con giáp) so với chi Mùi của năm 2027. Đây là cách đọc phổ biến, chưa phải toàn bộ vận hạn: lá số đầy đủ còn phụ thuộc ngày, tháng, giờ sinh.</p>
      <p className="mt-3 max-w-prose text-sm text-muted">{YEAR_2027.switchNote}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg"><Link href="/van-han/xem-van-han">Xem vận hạn riêng của bạn</Link></Button>
        <Button asChild size="lg" variant="outline"><Link href="/van-han">Về Vận hạn năm</Link></Button>
      </div>

      <ul className="mt-14 grid gap-5 md:grid-cols-2">
        {rows.map((r) => (
          <li key={r.b} id={`tuoi-${r.animal.toLowerCase()}`} className={cn("scroll-mt-24 rounded-sm border p-6", r.tt ? "border-hoa/40 bg-umber/50" : r.good ? "border-moc/40 bg-umber/50" : "border-line/70 bg-umber/50")}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-3xl">Tuổi {r.animal}</h2>
              <div className="flex flex-wrap gap-2 text-sm">
                {r.tt && <span className="rounded-full border border-hoa/50 px-2.5 py-0.5 font-medium text-hoa">{TAI_TUE_NAMES[r.tt]}</span>}
                {r.rel.filter((x) => x === "luc-hop" || x === "tam-hop").map((x) => <span key={x} className="rounded-full border border-moc/50 px-2.5 py-0.5 font-medium text-moc">{REL_LABEL[x]}</span>)}
                {!r.tt && r.rel.length === 0 && <span className="rounded-full border border-line px-2.5 py-0.5 font-medium text-muted">Trung tính</span>}
              </div>
            </div>
            <p className="mt-3 text-soft">{r.text}</p>
          </li>
        ))}
      </ul>

      <section className="parchment old-frame mt-16 rounded-sm p-8 sm:p-12">
        <h2 className="text-3xl">Cùng tuổi, vận hạn vẫn khác nhau</h2>
        <p className="mt-4 max-w-prose">Hai người cùng tuổi Tý có thể có năm 2027 rất khác: một người thuận về sự nghiệp, người kia nặng về sức khỏe. Lý do là mỗi người có Nhật chủ, hành và thập thần riêng. Nhập ngày sinh để xem năm 2027 của chính bạn, theo bốn lĩnh vực và mười hai tháng.</p>
        <Button asChild variant="sepia" className="mt-6"><Link href="/van-han/xem-van-han">Xem vận hạn 2027 của tôi</Link></Button>
      </section>

      <CloudDivider className="mt-16" />
      <p className="mt-6 max-w-[68ch] pb-4 text-sm text-muted">Nội dung mang tính văn hóa và tham khảo, do Kim Tuyền Thanh biên soạn theo quan niệm dân gian và Địa chi phổ biến. Không dùng để quyết định chuyện sức khỏe, pháp lý hay tài chính.</p>
    </div>
  );
}
