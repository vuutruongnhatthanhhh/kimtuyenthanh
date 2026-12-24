import { ArrowRight, CalendarRange, Compass, Gem, HeartHandshake, Sprout, Star } from "lucide-react";
import Link from "next/link";
import { CloudDivider, GoldDust } from "@/components/decorative/ornaments";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { jsonLdHtml, serviceLd } from "@/lib/seo";
import { TEN_GOD_NAMES, tenGod } from "@/modules/bat-tu/engine/tables";
import { ELEMENT_NAMES, STEMS, STEM_ELEMENTS } from "@/modules/lich/can-chi";
import { AREA_NAMES, FEATURED_YEAR } from "@/modules/van-han/config";
import { GOD_YEAR } from "@/modules/van-han/knowledge/gods";
import { YEAR_2027 } from "@/modules/van-han/knowledge/year-2027";
import { ScoreDots } from "@/modules/van-han/components/score-dots";

export const metadata = pageMeta(
  `Vận hạn ${FEATURED_YEAR} – năm ${YEAR_2027.label}`,
  `Xem vận hạn năm Đinh Mùi ${FEATURED_YEAR} theo ngày sinh của bạn: sự nghiệp, tiền bạc, tình cảm, sức khỏe, phạm Thái Tuế hay không, và tháng nào thuận, tháng nào nên thận trọng. Phần mở đầu xem miễn phí.`,
  "/van-han",
);
const jsonLd = serviceLd({ path: "/van-han", name: `Vận hạn năm ${FEATURED_YEAR}` });

const GET = [
  { icon: Star, title: "Tổng quan năm của riêng bạn", text: "Năm Đinh Mùi là năm thế nào đối với Nhật chủ của bạn, gói gọn trong một chủ đề và một bức tranh năm điểm." },
  { icon: Compass, title: "Bốn lĩnh vực chi tiết", text: "Sự nghiệp, tiền bạc, tình cảm, sức khỏe: mỗi mục có nhận định cụ thể, lý do vì sao, và một gợi ý hành động." },
  { icon: HeartHandshake, title: "Thái Tuế và hợp xung", text: "Bạn có phạm Thái Tuế không, năm này xung hay hợp với trụ nào trong lá số, đời sống nào dễ biến động." },
  { icon: CalendarRange, title: "Mười hai tháng", text: "Tháng nào thuận để khởi động, tháng nào nên giữ nhịp, kèm ngày bắt đầu từng tháng theo tiết khí." },
  { icon: Sprout, title: "Năm cá nhân Thần số học", text: "Một góc nhìn thứ hai theo con số từ ngày sinh để đối chiếu với Bát Tự." },
  { icon: Gem, title: "Nên làm và nên tránh", text: "Danh sách ngắn gọn, thực tế, đúng với chủ đề năm của bạn." },
];

const STEPS = [
  ["Nhập ngày sinh", "Ngày sinh dương hoặc âm lịch. Có giờ sinh thì xét thêm trụ giờ, không có vẫn xem được."],
  ["Đọc bức tranh mở đầu", "Chủ đề năm, điểm bốn lĩnh vực và phần sự nghiệp đọc đầy đủ, miễn phí."],
  ["Mở phần còn lại khi cần", "Tài khoản mới được tặng 1 lượt để mở toàn bộ kết quả. Mở rồi thì xem lại không tốn thêm lượt."],
];

/** Với mỗi Nhật chủ, can Đinh của năm 2027 mang thập thần gì. */
const BY_DAY_MASTER = Array.from({ length: 10 }, (_, dm) => {
  const god = tenGod(dm, 3);
  return { dm, god, label: `${STEMS[dm]} ${ELEMENT_NAMES[STEM_ELEMENTS[dm]]}`, theme: GOD_YEAR[god].theme };
});

export default function VanHanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(jsonLd) }} />

      <section className="candle relative isolate overflow-hidden border-b border-line/60">
        <GoldDust />
        <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-14 pb-20 sm:px-6 md:grid-cols-[1.3fr_1fr] md:items-center md:py-24 lg:px-8">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-umber/70 px-3 py-1 text-sm font-medium text-gold-soft"><span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />Mới · Năm {YEAR_2027.label} {FEATURED_YEAR}</p>
            <h1 className="mt-5 text-[2.6rem] leading-[1.12] sm:text-5xl xl:text-6xl">Vận hạn {FEATURED_YEAR} <span className="block text-gold-soft italic">của riêng bạn</span></h1>
            <p className="mt-6 max-w-xl text-lg text-soft">{YEAR_2027.headline}. Nhập ngày sinh để biết năm {YEAR_2027.label} mang gì đến cho sự nghiệp, tiền bạc, tình cảm và sức khỏe của bạn, tháng nào nên tiến, tháng nào nên giữ nhịp.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link href="/van-han/xem-van-han">Xem vận hạn {FEATURED_YEAR} của tôi</Link></Button>
              <Button asChild size="lg" variant="outline"><Link href="/van-han/12-con-giap">Xem theo 12 con giáp</Link></Button>
            </div>
            <p className="mt-4 text-sm text-muted">Phần mở đầu miễn phí. Không cần đăng nhập để xem.</p>
          </div>

          <aside aria-label="Ví dụ kết quả" className="parchment old-frame rounded-sm p-6 sm:p-7">
            <p className="text-xs font-medium tracking-wide text-[#8a3f1d] uppercase">Ví dụ minh họa</p>
            <h2 className="mt-2 text-2xl">Năm của sự ổn định thu nhập</h2>
            <dl className="mt-5 space-y-3">
              {([["su-nghiep", 4], ["tien-bac", 5], ["tinh-cam", 3], ["suc-khoe", 4]] as const).map(([id, s]) => (
                <div key={id} className="flex items-center justify-between gap-4 border-b border-[#6b4423]/25 pb-3 last:border-0 last:pb-0">
                  <dt className="font-display text-lg">{AREA_NAMES[id].split(" và ")[0]}</dt>
                  <dd><ScoreDots score={s} /></dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-[#553923]">Mỗi người có chủ đề và điểm khác nhau, tùy Nhật chủ và lá số.</p>
          </aside>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <section aria-labelledby="nhan-duoc" className="pt-20">
          <h2 id="nhan-duoc" className="text-3xl sm:text-4xl">Bạn nhận được gì</h2>
          <p className="mt-2 max-w-prose text-soft">Không phải vài câu chung chung theo con giáp: kết quả được tính từ Nhật chủ và các trụ trong lá số của bạn, mỗi nhận định đều nói rõ vì sao.</p>
          <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {GET.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-gold/40 pt-5">
                <Icon className="size-6 text-gold" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-3 text-xl">{title}</h3>
                <p className="mt-2 text-soft">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="mot-trang" className="pt-24">
          <h2 id="mot-trang" className="text-3xl sm:text-4xl">Năm {YEAR_2027.label} {FEATURED_YEAR} trong một trang</h2>
          <p className="mt-2 max-w-prose text-muted">{YEAR_2027.switchNote}</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="max-w-[68ch] space-y-4 text-lg text-soft">{YEAR_2027.intro.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
            <ul className="space-y-6">
              {YEAR_2027.themes.map((t) => (
                <li key={t.title} className="relative pl-5">
                  <span className="absolute top-2 bottom-1 left-0 w-0.5 bg-gold" aria-hidden="true" />
                  <h3 className="font-display text-xl text-ink">{t.title}</h3>
                  <p className="mt-1 text-soft">{t.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="nhat-chu" className="pt-24">
          <h2 id="nhat-chu" className="text-3xl sm:text-4xl">Năm {FEATURED_YEAR} đối với từng Nhật chủ</h2>
          <p className="mt-2 max-w-prose text-soft">Can Đinh của năm mang một thập thần khác nhau với mỗi Nhật chủ, và đó là điều quyết định chủ đề của năm. Chưa biết Nhật chủ của mình? <Link href="/van-han/xem-van-han" className="text-gold-soft underline underline-offset-4">Nhập ngày sinh</Link> là có.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {BY_DAY_MASTER.map((d) => (
              <li key={d.dm} className="rounded-sm border border-line/70 bg-umber/50 p-4">
                <p className="font-display text-2xl text-gold-soft">{d.label}</p>
                <p className="mt-1 text-sm text-muted">Năm {TEN_GOD_NAMES[d.god]}</p>
                <p className="mt-2 text-soft">{d.theme}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="thai-tue" className="pt-24">
          <div className="parchment old-frame rounded-sm p-8 sm:p-12">
            <h2 id="thai-tue" className="text-3xl sm:text-4xl">Thái Tuế 2027: tuổi nào cần chú ý</h2>
            <p className="mt-4 max-w-prose">{YEAR_2027.taiTue.intro}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {YEAR_2027.taiTue.list.map(([animal, what]) => (
                <li key={animal} className="rounded-sm border border-[#6b4423]/30 bg-[#fff8e8]/40 p-4"><span className="font-display text-2xl">Tuổi {animal}</span><span className="mt-1 block text-[#553923]">{what}</span></li>
              ))}
            </ul>
            <p className="mt-6 max-w-prose text-[#553923]">{YEAR_2027.taiTue.good}</p>
            <Button asChild variant="sepia" className="mt-7"><Link href="/van-han/12-con-giap">Đọc chi tiết 12 con giáp <ArrowRight className="size-4" aria-hidden="true" /></Link></Button>
          </div>
        </section>

        <section aria-labelledby="cach-lam" className="pt-24">
          <h2 id="cach-lam" className="text-3xl sm:text-4xl">Cách xem</h2>
          <ol className="mt-8 grid gap-10 md:grid-cols-3">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="border-t border-gold/40 pt-5">
                <h3 className="text-2xl"><span className="mr-2 text-gold-soft">{i + 1}.</span>{t}</h3>
                <p className="mt-2 text-soft">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="nen-nhin" className="pt-24">
          <h2 id="nen-nhin" className="text-3xl sm:text-4xl">Nên nhìn năm 2027 thế nào</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-display text-xl">Nên làm</h3>
              <ul className="mt-3 space-y-2 text-soft">{YEAR_2027.dos.map((s) => <li key={s} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-moc" aria-hidden="true" />{s}</li>)}</ul>
            </div>
            <div>
              <h3 className="font-display text-xl">Nên tránh</h3>
              <ul className="mt-3 space-y-2 text-soft">{YEAR_2027.donts.map((s) => <li key={s} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-hoa" aria-hidden="true" />{s}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="parchment old-frame mt-24 rounded-sm p-8 text-center sm:p-14">
          <h2 className="text-3xl sm:text-4xl">Năm {FEATURED_YEAR} của bạn bắt đầu thế nào?</h2>
          <p className="mx-auto mt-4 max-w-prose">Nhập ngày sinh, đọc phần mở đầu miễn phí, rồi quyết định có mở toàn bộ hay không.</p>
          <Button asChild size="lg" variant="sepia" className="mt-7"><Link href="/van-han/xem-van-han">Xem vận hạn {FEATURED_YEAR} của tôi</Link></Button>
        </section>

        <section className="pt-20 pb-6">
          <CloudDivider />
          <h2 className="mt-4 text-2xl">Đọc thêm nền tảng</h2>
          <ul className="mt-4 grid sm:grid-cols-2 sm:gap-x-12">
            {([["/bat-tu/kien-thuc/dai-van-luu-nien", "Đại vận và lưu niên"], ["/bat-tu/kien-thuc/hop-xung-hinh-hai", "Hợp, xung, hình, hại"], ["/bat-tu/kien-thuc/thap-than", "Thập thần"], ["/bat-tu/kien-thuc/tiet-khi", "Tiết khí và lịch Bát Tự"]] as const).map(([href, t]) => (
              <li key={href} className="border-t border-line/70"><Link href={href} className="block py-4 text-lg hover:text-gold-soft">{t}</Link></li>
            ))}
          </ul>
          <p className="mt-6 max-w-[68ch] text-sm text-muted">Nội dung mang tính văn hóa và tham khảo, do Kim Tuyền Thanh biên soạn theo cách đọc Bát Tự phổ biến, không phải lời tiên đoán. Phép tính chạy từ ngày sinh bạn nhập; thông tin này không được lưu và không đưa vào đường dẫn.</p>
        </section>
      </div>
    </>
  );
}
