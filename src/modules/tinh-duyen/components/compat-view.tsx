"use client";

import { Printer } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Paywall } from "@/modules/billing/components/paywall";
import { Button } from "@/components/ui/button";
import { BRANCHES, ELEMENT_NAMES, STEMS, STEM_ELEMENTS } from "@/modules/lich/can-chi";
import { cn, formatDate } from "@/lib/utils";
import { LIFE_PATH } from "@/modules/than-so-hoc/knowledge/life-path";
import { PERSONAL_YEAR } from "@/modules/than-so-hoc/knowledge/cycles";
import { COMPAT_ENGINE_VERSION, KUA_NAMES, type Compatibility, type Person } from "../engine/compute";
import { buildFindings, dayMasterText, talkPrompts, type Area, type Finding } from "../interpretation/findings";
import { WEDDING_NOTE, WEDDING_TEXT } from "../knowledge/texts";

const SECTIONS = [
  ["tuoi", "Xem tuổi"], ["tong-quan", "Tổng quan"], ["cung-phi", "Cung phi"], ["bat-tu", "Bát Tự"], ["so-hoc", "Thần số học"],
  ["nam-cuoi", "Năm cưới theo tục lệ"], ["tro-chuyen", "Gợi ý trò chuyện"], ["cach-doc", "Cách đọc"],
] as const;
const AREA_NAME: Record<Area, string> = { tuoi: "Xem tuổi", "cung-phi": "Cung phi", "bat-tu": "Bát Tự", "so-hoc": "Thần số học" };

function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
      <h2 id={`${id}-h`} className="text-3xl sm:text-4xl">{title}</h2>
      {lead && <p className="mt-1.5 max-w-[68ch] text-muted">{lead}</p>}
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}

function FindingItem({ f }: { f: Finding }) {
  return (
    <article className="relative pl-5">
      <span className={cn("absolute top-2 bottom-1 left-0 w-0.5", f.tone === "thuan" ? "bg-moc" : f.tone === "luu-y" ? "bg-hoa" : "bg-line")} aria-hidden="true" />
      <h3 className="font-display text-xl text-ink">{f.title}</h3>
      <p className="mt-1 max-w-[68ch] text-soft">{f.text}</p>
      <p className="mt-1 max-w-[68ch] text-sm text-muted">Căn cứ: {f.basis}</p>
    </article>
  );
}

function PersonCard({ p }: { p: Person }) {
  const day = p.bazi.pillars.day!;
  const rows: [string, string][] = [
    ["Ngày sinh", `${formatDate(p.solar)}${p.input.hour === undefined ? "" : `, giờ ${BRANCHES[Math.floor(((p.input.hour + 1) % 24) / 2)]}`}`],
    ["Tuổi âm lịch", `${STEMS[p.yearSB.stem]} ${BRANCHES[p.yearSB.branch]} (${p.lunarYear})`],
    ["Mệnh nạp âm", p.napAm.name],
    ["Cung phi", `${KUA_NAMES[p.kua]} (${p.input.gender === "nam" ? "nam" : "nữ"})`],
    ["Nhật chủ", `${STEMS[day.stem]} ${ELEMENT_NAMES[STEM_ELEMENTS[day.stem]]}, ngày ${STEMS[day.stem]} ${BRANCHES[day.branch]}`],
    ["Số chủ đạo", `${p.lifePath.value}, ${LIFE_PATH[p.lifePath.value].title.replace(/ \(số chủ đạo \d+\)/, "").toLowerCase()}`],
  ];
  return (
    <div className="parchment old-frame rounded-sm p-6 shadow-lift">
      <h2 className="font-display text-3xl">{p.label}</h2>
      <dl className="mt-4 grid grid-cols-[7.5rem_1fr] gap-x-3 gap-y-1.5 text-sm">
        {rows.map(([k, v]) => <div key={k} className="contents"><dt className="text-[#6b4d2b]">{k}</dt><dd className="text-[#3b2616]">{v}</dd></div>)}
      </dl>
    </div>
  );
}

export function CompatView({ result: c }: { result: Compatibility }) {
  const [a, b] = c.people;
  const findings = buildFindings(c);
  const by = (area: Area) => findings.filter((f) => f.area === area);
  const good = findings.filter((f) => f.tone === "thuan");
  const watch = findings.filter((f) => f.tone === "luu-y");
  const prompts = talkPrompts(c, findings);
  const hasHour = a.input.hour !== undefined && b.input.hour !== undefined;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <h1 className="text-4xl sm:text-5xl">{a.label} và {b.label}</h1>
        <div className="no-print flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => window.print()}><Printer className="size-4" aria-hidden="true" />In</Button>
          <Button asChild variant="ghost"><Link href="/tinh-duyen/xem">Xem cặp khác</Link></Button>
        </div>
      </header>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <PersonCard p={a} />
        <PersonCard p={b} />
      </div>

      <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[13rem_1fr]">
        <nav aria-label="Mục lục tình duyên" className="no-print min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ol className="flex gap-x-5 overflow-x-auto pb-2 text-sm lg:block lg:border-l lg:border-line">
            {SECTIONS.map(([id, t]) => <li key={id} className="shrink-0"><a href={`#${id}`} className="block py-1.5 text-soft hover:text-gold-soft lg:-ml-px lg:border-l lg:border-transparent lg:pl-4 lg:hover:border-gold">{t}</a></li>)}
          </ol>
        </nav>

        <div className="min-w-0 space-y-16">
          <Section id="tuoi" title="Xem tuổi" lead="Phép xem tuổi vợ chồng quen thuộc ở Việt Nam: so mệnh nạp âm, thiên can và địa chi của năm sinh âm lịch.">
            {by("tuoi").map((f) => <FindingItem key={f.title} f={f} />)}
            {(a.solar.month <= 2 || b.solar.month <= 2) && <p className="max-w-[68ch] text-sm text-muted">Tuổi tính theo năm âm lịch, đổi vào Tết. Người sinh tháng 1, tháng 2 dương lịch có thể mang tuổi của năm trước; Kim Tuyền Thanh đã đổi lịch tự động.</p>}
          </Section>

          <Paywall module="tinh-duyen" data={[a.input, b.input].map((i) => ({ ...i, name: undefined }))} what="tổng quan, cung phi Bát trạch, Bát Tự, Thần số học, năm cưới và gợi ý trò chuyện">
          <div className="space-y-16">
          <Section id="tong-quan" title="Tổng quan" lead="Kim Tuyền Thanh không chấm điểm và không kết luận hợp hay không hợp. Dưới đây là những điểm thuận và những điểm nên lưu ý tìm được ở từng phép xem.">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-sm border border-line/70 bg-umber/50 p-5">
                <h3 className="font-display text-2xl text-moc">Điểm thuận</h3>
                <ul className="mt-3 space-y-2 text-soft">
                  {good.length ? good.map((f) => <li key={f.title} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-moc" aria-hidden="true" /><span><span className="text-muted">{AREA_NAME[f.area]}:</span> {f.title}</span></li>) : <li>Không có điểm nổi bật.</li>}
                </ul>
              </div>
              <div className="rounded-sm border border-line/70 bg-umber/50 p-5">
                <h3 className="font-display text-2xl text-hoa">Điểm nên lưu ý</h3>
                <ul className="mt-3 space-y-2 text-soft">
                  {watch.length ? watch.map((f) => <li key={f.title} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-hoa" aria-hidden="true" /><span><span className="text-muted">{AREA_NAME[f.area]}:</span> {f.title}</span></li>) : <li>Không có điểm nào cần lưu ý đặc biệt.</li>}
                </ul>
              </div>
            </div>
            <p className="max-w-[68ch] border-l-2 border-gold pl-5 text-sm text-soft">Các phép xem này có từ những truyền thống khác nhau và nhiều khi cho tín hiệu trái ngược nhau. Đó là chuyện bình thường. Điều quyết định một mối quan hệ là cách hai người đối xử với nhau, không phải năm sinh.</p>
          </Section>

          <Section id="cung-phi" title="Cung phi Bát trạch" lead="Mỗi người có một quẻ (cung phi) tính từ năm sinh âm lịch và giới tính. Ghép hai quẻ cho ra một trong tám sao.">
            {by("cung-phi").map((f) => <FindingItem key={f.title} f={f} />)}
          </Section>

          <Section id="bat-tu" title="Bát Tự" lead="So Nhật chủ (can ngày, đại diện cho chính mỗi người) và địa chi ngày (gọi là cung phối ngẫu, nói về đời sống gần gũi nhất).">
            {by("bat-tu").map((f) => <FindingItem key={f.title} f={f} />)}
            <div className="grid max-w-[68ch] gap-6 pl-5 sm:grid-cols-2 sm:max-w-none">
              {[a, b].map((p) => {
                const dm = dayMasterText(p.bazi.dayMaster);
                return (
                  <div key={p.label}>
                    <h3 className="font-display text-xl">{p.label}: {dm.title}</h3>
                    <p className="mt-1 text-soft">{dm.relationships}</p>
                  </div>
                );
              })}
            </div>
            {!hasHour && <p className="max-w-[68ch] text-sm text-muted">Thiếu giờ sinh của ít nhất một người nên phần ngũ hành chỉ tính trên ba trụ năm, tháng, ngày. Nhật chủ và cung phối ngẫu không bị ảnh hưởng.</p>}
          </Section>

          <Section id="so-hoc" title="Thần số học" lead="So con số chủ đạo và năm cá nhân của hai người.">
            {by("so-hoc").map((f) => <FindingItem key={f.title} f={f} />)}
            <div className="grid max-w-[68ch] gap-6 pl-5 sm:grid-cols-2 sm:max-w-none">
              {[a, b].map((p, i) => (
                <div key={p.label}>
                  <h3 className="font-display text-xl">{p.label}: số {p.lifePath.value}</h3>
                  <p className="mt-1 text-soft">{LIFE_PATH[p.lifePath.value].relationships}</p>
                  <p className="mt-2 text-sm text-muted">Năm {c.thisYear} là năm cá nhân số {c.personalYears[i].value}: {PERSONAL_YEAR[c.personalYears[i].value].theme.toLowerCase()}.</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="nam-cuoi" title="Năm cưới theo tục lệ" lead="Ba kiêng kỵ hay được hỏi khi chọn năm cưới: Kim Lâu, Tam tai và năm xung tuổi.">
            <div className="overflow-x-auto" role="region" aria-label="Các năm tới" tabIndex={0}>
              <table className="w-full table-fixed text-left text-sm">
                <thead><tr className="border-b border-gold/50 text-muted"><th scope="col" className="w-16 py-2 pr-4 font-medium">Năm</th><th scope="col" className="py-2 pr-4 font-medium">{a.label}</th><th scope="col" className="py-2 font-medium">{b.label}</th></tr></thead>
                <tbody>
                  {c.weddingYears.map((w) => (
                    <tr key={w.year} className="border-b border-line/60 align-top">
                      <td className="py-2.5 pr-4 text-ink tabular-nums">{w.year}</td>
                      {[0, 1].map((i) => {
                        const n = w.notes.filter((x) => x.person === i);
                        return <td key={i} className={cn("py-2.5 pr-4", n.length ? "text-soft" : "text-muted")}>{n.length ? n.map((x) => x.kind === "kim-lau" ? `Kim Lâu (tuổi mụ ${x.age})` : WEDDING_TEXT[x.kind].name).join(", ") : "Không vướng"}</td>;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <dl className="grid max-w-[68ch] gap-x-6 gap-y-2 text-sm sm:grid-cols-[8rem_1fr]">
              {Object.values(WEDDING_TEXT).map((w) => <div key={w.name} className="contents"><dt className="text-ink">{w.name}</dt><dd className="text-soft">{w.text}</dd></div>)}
            </dl>
            <p className="max-w-[68ch] text-sm text-muted">{WEDDING_NOTE}</p>
          </Section>

          <Section id="tro-chuyen" title="Gợi ý trò chuyện" lead="Những câu hỏi nên cùng nhau trả lời, chọn theo những điểm khác biệt ở trên. Hữu ích hơn mọi phép xem.">
            <ol className="max-w-[68ch] list-decimal space-y-2 pl-6 text-soft marker:text-gold-soft">
              {prompts.map((q) => <li key={q}>{q}</li>)}
            </ol>
          </Section>

          <Section id="cach-doc" title="Cách đọc">
            <dl className="grid max-w-[68ch] gap-x-6 gap-y-2 text-sm sm:grid-cols-[10rem_1fr]">
              <dt className="text-muted">Tuổi, nạp âm, cung phi</dt><dd className="text-soft">Theo năm âm lịch (đổi vào Tết), như thói quen xem tuổi ở Việt Nam.</dd>
              <dt className="text-muted">Bát Tự</dt><dd className="text-soft">Theo tiết khí, cùng bộ tính với trang Bát Tự. Giờ địa chi lấy mốc giữa giờ.</dd>
              <dt className="text-muted">Cung phi</dt><dd className="text-soft">Nam đếm lùi, nữ đếm tiến theo chu kỳ chín năm; quái số 5 thì nam là Khôn, nữ là Cấn.</dd>
              <dt className="text-muted">Kim Lâu</dt><dd className="text-soft">Tuổi mụ (tuổi âm cộng một) chia 9 dư 1, 3, 6, 8.</dd>
              <dt className="text-muted">Phiên bản</dt><dd className="text-soft">Bộ so {COMPAT_ENGINE_VERSION}</dd>
            </dl>
            <p className="max-w-[68ch] text-sm text-muted">Xem tuổi, Bát Tự và Thần số học là các hệ thống quan niệm, chưa được khoa học chứng minh có khả năng dự đoán một mối quan hệ. Đừng dùng kết quả này để quyết định cưới hay chia tay, hay để gây áp lực cho người khác. Khi mối quan hệ gặp khó khăn thật sự, hãy tìm đến chuyên gia tư vấn tâm lý hoặc hôn nhân gia đình.</p>
          </Section>
          </div>
          </Paywall>
        </div>
      </div>
    </div>
  );
}
