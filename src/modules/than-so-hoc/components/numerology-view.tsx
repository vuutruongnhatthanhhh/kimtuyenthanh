"use client";

import { Printer } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Paywall } from "@/modules/billing/components/paywall";
import { Button } from "@/components/ui/button";
import { cn, formatDate } from "@/lib/utils";
import { ARROWS, NUMEROLOGY_ENGINE_VERSION, ageInYear, personalMonth, personalYear, type ArrowId, type Derived, type NumerologyChart } from "../engine/compute";
import { ARROW_TEXT, CHALLENGE, DIGIT, KARMIC_LESSON, PERSONAL_YEAR, PINNACLE } from "../knowledge/cycles";
import { LIFE_PATH, TRAITS } from "../knowledge/life-path";

const SECTIONS = [
  ["chu-dao", "Con số chủ đạo"], ["ten", "Các con số từ tên"], ["ngay-sinh", "Ngày sinh và thái độ"], ["bieu-do", "Biểu đồ ngày sinh"],
  ["bai-hoc", "Bài học từ tên"], ["dinh-cao", "Đỉnh cao và thử thách"], ["nam-ca-nhan", "Năm cá nhân"], ["cach-tinh", "Cách tính"],
] as const;
/** Lưới Pythagoras: hàng trên 3-6-9, giữa 2-5-8, dưới 1-4-7. */
const GRID = [3, 6, 9, 2, 5, 8, 1, 4, 7];

function Section({ id, title, lead, children }: { id: string; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24">
      <h2 id={`${id}-h`} className="text-3xl sm:text-4xl">{title}</h2>
      {lead && <p className="mt-1.5 max-w-[68ch] text-muted">{lead}</p>}
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}

function Item({ title, children, tone }: { title: ReactNode; children: ReactNode; tone?: "support" | "challenge" }) {
  return (
    <article className="relative pl-5">
      <span className={cn("absolute top-2 bottom-1 left-0 w-0.5", tone === "support" ? "bg-moc" : tone === "challenge" ? "bg-hoa" : "bg-line")} aria-hidden="true" />
      <h3 className="font-display text-xl text-ink">{title}</h3>
      <div className="mt-1 max-w-[68ch] space-y-2 text-soft">{children}</div>
    </article>
  );
}

const Steps = ({ d }: { d: Derived }) => (
  <details className="text-sm">
    <summary className="inline-flex cursor-pointer list-none py-1 text-muted underline decoration-line underline-offset-4 hover:text-gold-soft">Cách tính</summary>
    <p className="mt-1 rounded-sm bg-deep/50 px-4 py-3 text-soft">{d.steps}</p>
  </details>
);

function NumberTile({ label, value, note, href }: { label: string; value: number | null; note: string; href: string }) {
  return (
    <a href={href} className="group rounded-sm border border-line/70 bg-umber/60 p-4 transition-colors hover:border-gold/60 hover:bg-raised">
      <span className="block text-sm text-muted">{label}</span>
      <span className="mt-1 block font-display text-4xl text-gold-soft">{value ?? "–"}</span>
      <span className="mt-1 block text-xs text-soft">{note}</span>
    </a>
  );
}

function BirthGrid({ chart }: { chart: NumerologyChart }) {
  return (
    <div className="parchment old-frame w-full max-w-sm rounded-sm p-4 shadow-lift">
      <table className="w-full table-fixed border-collapse text-center">
        <caption className="sr-only">Biểu đồ ngày sinh: số lần mỗi chữ số 1 đến 9 xuất hiện trong ngày sinh{chart.nameGrid ? " và trong họ tên" : ""}</caption>
        <tbody>
          {[0, 1, 2].map((r) => (
            <tr key={r}>
              {GRID.slice(r * 3, r * 3 + 3).map((n) => {
                const c = chart.birthGrid[n];
                return (
                  <td key={n} className="h-24 border border-[#8b6535]/45 align-middle">
                    <span className={cn("block font-display text-2xl font-semibold tracking-widest", c ? "text-[#3b2616]" : "text-[#8b6535]/35")}>{c ? String(n).repeat(c) : n}</span>
                    {chart.nameGrid && <span className="mt-1 block text-[0.7rem] text-[#6b4d2b]">tên: {chart.nameGrid[n]}</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs text-[#6b4d2b]">Chữ số đậm là số có trong ngày sinh, lặp lại theo số lần xuất hiện. Số 0 không có ô.</p>
    </div>
  );
}

export function NumerologyView({ chart, actions }: { chart: NumerologyChart; actions?: ReactNode }) {
  const lp = LIFE_PATH[chart.lifePath.value];
  const lpTitle = lp.title.replace(/ \(số chủ đạo \d+\)/, "");
  const thisYear = new Date().getFullYear();
  const thisMonth = new Date().getMonth() + 1;
  const py = personalYear(chart.input, thisYear);
  const age = ageInYear(chart.input, thisYear);
  const currentPinnacle = chart.pinnacles.findIndex((p) => age >= p.fromAge && (p.toAge === null || age <= p.toAge));
  const name = chart.input.fullName?.trim();
  const nameCompensates = (id: ArrowId) => chart.nameGrid && ARROWS[id].every((n) => chart.nameGrid![n] > 0);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h1 className="text-4xl sm:text-5xl">{name ? `Các con số của ${name}` : "Các con số của bạn"}</h1>
          <p className="mt-2 text-soft">Sinh ngày {formatDate(chart.input)}{chart.normalizedName ? `, tên tính là ${chart.normalizedName}` : ""}.</p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          {actions}
          <Button variant="outline" onClick={() => window.print()}><Printer className="size-4" aria-hidden="true" />In</Button>
          <Button asChild variant="ghost"><Link href="/than-so-hoc/tinh">Tính cho người khác</Link></Button>
        </div>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="parchment old-frame flex flex-col justify-center rounded-sm p-8 shadow-lift">
          <p className="text-sm font-medium text-[#8a3f1d]">Con số chủ đạo</p>
          <p className="mt-1 font-display text-8xl leading-none font-semibold text-[#3b2616]">{chart.lifePath.value}</p>
          <p className="mt-3 font-display text-3xl">{lpTitle}</p>
          <p className="mt-1 text-[#553923]">{lp.keywords}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <NumberTile label="Sứ mệnh" value={chart.expression?.value ?? null} note={chart.expression ? TRAITS[chart.expression.value].keyword : "Cần họ tên"} href="#ten" />
          <NumberTile label="Linh hồn" value={chart.soulUrge?.value ?? null} note={chart.soulUrge ? TRAITS[chart.soulUrge.value].keyword : "Cần họ tên"} href="#ten" />
          <NumberTile label="Nhân cách" value={chart.personality?.value ?? null} note={chart.personality ? TRAITS[chart.personality.value].keyword : "Cần họ tên"} href="#ten" />
          <NumberTile label="Ngày sinh" value={chart.birthday.value} note={TRAITS[chart.birthday.value].keyword} href="#ngay-sinh" />
          <NumberTile label="Trưởng thành" value={chart.maturity?.value ?? null} note={chart.maturity ? TRAITS[chart.maturity.value].keyword : "Cần họ tên"} href="#ten" />
          <NumberTile label={`Năm cá nhân ${thisYear}`} value={py.value} note={PERSONAL_YEAR[py.value].theme} href="#nam-ca-nhan" />
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[13rem_1fr]">
        <nav aria-label="Mục lục thần số học" className="no-print min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ol className="flex gap-x-5 overflow-x-auto pb-2 text-sm lg:block lg:border-l lg:border-line">
            {SECTIONS.map(([id, t]) => <li key={id} className="shrink-0"><a href={`#${id}`} className="block py-1.5 text-soft hover:text-gold-soft lg:-ml-px lg:border-l lg:border-transparent lg:pl-4 lg:hover:border-gold">{t}</a></li>)}
          </ol>
        </nav>

        <div className="min-w-0 space-y-16">
          <p className="max-w-[68ch] border-l-2 border-gold pl-5 text-sm text-soft">Các con số được tính theo hệ Pythagoras, mỗi số đều mở ra xem được cách tính. Phần diễn giải do Kim Tuyền Thanh biên soạn theo cách hiểu phổ biến, mang tính tham khảo để bạn suy ngẫm về mình.</p>

          <Section id="chu-dao" title={`Số ${chart.lifePath.value}: ${lpTitle}`} lead="Con số chủ đạo (số đường đời) tính từ ngày sinh, là con số quan trọng nhất.">
            <Item title="Bản chất">{lp.essence}</Item>
            <div className="grid max-w-[68ch] gap-6 pl-5 sm:grid-cols-2">
              <div>
                <h3 className="font-display text-xl">Điểm mạnh</h3>
                <ul className="mt-2 space-y-1.5 text-soft">{lp.strengths.map((s) => <li key={s} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-moc" aria-hidden="true" />{s}</li>)}</ul>
              </div>
              <div>
                <h3 className="font-display text-xl">Điều cần lưu ý</h3>
                <ul className="mt-2 space-y-1.5 text-soft">{lp.challenges.map((s) => <li key={s} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-hoa" aria-hidden="true" />{s}</li>)}</ul>
              </div>
            </div>
            <Item title="Công việc">{lp.work}</Item>
            <Item title="Các mối quan hệ">{lp.relationships}</Item>
            <Item title="Hướng phát triển">{lp.growth}</Item>
            <div className="pl-5">
              <Steps d={chart.lifePath} />
              {chart.lifePathAlt && (
                <p className="mt-2 max-w-[68ch] text-sm text-muted">
                  Lưu ý: nếu cộng dồn mọi chữ số thay vì rút gọn ngày, tháng, năm riêng thì ra số {chart.lifePathAlt.value} ({chart.lifePathAlt.steps}). Kim Tuyền Thanh dùng cách rút gọn riêng vì giữ được số chủ đạo ở từng phần; bạn có thể đọc thêm số {chart.lifePathAlt.value} để tham khảo.
                </p>
              )}
            </div>
          </Section>

          <Paywall module="than-so-hoc" data={chart.input} what="các con số từ tên, biểu đồ ngày sinh, đỉnh cao và thử thách, năm cá nhân">
          <div className="space-y-16">
          <Section id="ten" title="Các con số từ tên" lead="Tên đầy đủ cho biết cách bạn thể hiện ra ngoài và điều bạn khao khát bên trong.">
            {!chart.expression && (
              <p className="max-w-[68ch] text-soft">Bạn chưa nhập họ tên nên chưa tính được phần này. <Link href="/than-so-hoc/tinh" className="text-gold-soft underline underline-offset-4">Nhập thêm họ tên</Link>.</p>
            )}
            {chart.expression && (
              <Item title={`Sứ mệnh: ${chart.expression.value}`} tone="support">
                <p>Tổng mọi chữ cái trong tên. Bạn có thiên hướng thể hiện mình qua việc {TRAITS[chart.expression.value].expression}.</p>
                <Steps d={chart.expression} />
              </Item>
            )}
            {chart.soulUrge && (
              <Item title={`Linh hồn: ${chart.soulUrge.value}`}>
                <p>Tổng các nguyên âm, nói về mong muốn sâu bên trong. Điều bạn thật sự khao khát là {TRAITS[chart.soulUrge.value].soul}.</p>
                <Steps d={chart.soulUrge} />
              </Item>
            )}
            {chart.personality && (
              <Item title={`Nhân cách: ${chart.personality.value}`}>
                <p>Tổng các phụ âm, nói về ấn tượng đầu tiên bạn để lại. Người mới gặp thường thấy bạn {TRAITS[chart.personality.value].personality}.</p>
                <Steps d={chart.personality} />
              </Item>
            )}
            {chart.maturity && (
              <Item title={`Trưởng thành: ${chart.maturity.value}`}>
                <p>Đường đời cộng Sứ mệnh, nói về hướng bạn đi tới khi đã từng trải, thường rõ dần từ tuổi trung niên: {TRAITS[chart.maturity.value].keyword}.</p>
                <Steps d={chart.maturity} />
              </Item>
            )}
            {chart.expression && chart.soulUrge && chart.expression.value !== chart.soulUrge.value && (
              <p className="max-w-[68ch] pl-5 text-sm text-muted">Sứ mệnh và Linh hồn khác nhau là chuyện thường: điều bạn làm tốt và điều bạn mong muốn không nhất thiết trùng nhau. Tìm chỗ giao nhau giữa hai con số là một cách sống hài hòa.</p>
            )}
          </Section>

          <Section id="ngay-sinh" title="Ngày sinh và thái độ">
            <Item title={`Số ngày sinh: ${chart.birthday.value}`}>
              <p>Ngày bạn sinh ra cho biết một năng khiếu đi kèm: {TRAITS[chart.birthday.value].birthday}.</p>
              <Steps d={chart.birthday} />
            </Item>
            <Item title={`Số thái độ: ${chart.attitude.value}`}>
              <p>Tổng ngày và tháng sinh, nói về thái độ bạn thường mang khi bước vào một hoàn cảnh mới: {TRAITS[chart.attitude.value].personality}.</p>
              <Steps d={chart.attitude} />
            </Item>
          </Section>

          <Section id="bieu-do" title="Biểu đồ ngày sinh" lead="Các chữ số trong ngày sinh xếp vào lưới 3×3. Hàng trên là tư duy, hàng giữa là cảm xúc, hàng dưới là thực hành.">
            <BirthGrid chart={chart} />
            {chart.arrows.full.map((id) => <Item key={id} title={`Có ${ARROW_TEXT[id].name}`} tone="support">{ARROW_TEXT[id].full}</Item>)}
            {chart.arrows.empty.map((id) => (
              <Item key={id} title={`Trống ${ARROW_TEXT[id].name}`} tone="challenge">
                <p>{ARROW_TEXT[id].empty}</p>
                {nameCompensates(id) && <p className="text-sm text-muted">Họ tên của bạn có đủ các số {ARROWS[id].join(", ")}, nên theo cách đọc phổ biến, tên giúp bù đắp phần này.</p>}
              </Item>
            ))}
            {chart.arrows.full.length === 0 && chart.arrows.empty.length === 0 && <p className="max-w-[68ch] text-soft">Ngày sinh không tạo thành trục đầy hay trục trống nào. Đọc từng ô bên dưới.</p>}
            <dl className="max-w-[68ch] divide-y divide-line/60 border-y border-line/60 text-sm">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
                const c = chart.birthGrid[n];
                return (
                  <div key={n} className="grid grid-cols-[4.5rem_1fr] gap-3 py-2.5">
                    <dt className="font-display text-lg text-gold-soft">{c ? String(n).repeat(c) : <span className="text-muted">{n} trống</span>}</dt>
                    <dd className="text-soft"><span className="text-ink">Ô {n}: {DIGIT[n].meaning}.</span> {c === 0 ? DIGIT[n].none : c >= 3 ? DIGIT[n].many : "Có mặt, ở mức cân bằng."}</dd>
                  </div>
                );
              })}
            </dl>
          </Section>

          <Section id="bai-hoc" title="Bài học từ tên" lead="Các chữ số vắng mặt trong họ tên gợi ý những kỹ năng bạn được mời học thêm.">
            {!chart.nameGrid && <p className="text-soft">Cần họ tên để tính phần này.</p>}
            {chart.nameGrid && chart.karmicLessons.length === 0 && <p className="max-w-[68ch] text-soft">Họ tên của bạn có đủ chín chữ số. Không có bài học thiếu vắng nào nổi bật.</p>}
            {chart.karmicLessons.map((n) => <Item key={n} title={`Thiếu số ${n}`} tone="challenge">{KARMIC_LESSON[n]}</Item>)}
            {chart.hiddenPassion && (
              <Item title={`Đam mê tiềm ẩn: ${chart.hiddenPassion.digits.join(", ")}`} tone="support">
                Chữ số xuất hiện nhiều nhất trong tên ({chart.hiddenPassion.count} lần). Gợi ý một năng lực bạn tự nhiên hay dùng: {chart.hiddenPassion.digits.map((n) => TRAITS[n].keyword).join("; ")}.
              </Item>
            )}
          </Section>

          <Section id="dinh-cao" title="Đỉnh cao và thử thách" lead="Đời người chia bốn giai đoạn. Mỗi giai đoạn có một chủ đề (đỉnh cao) và một bài học (thử thách).">
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {chart.pinnacles.map((p, i) => {
                const current = i === currentPinnacle;
                return (
                  <li key={i} className={cn("rounded-sm border p-4", current ? "border-gold bg-raised" : "border-line/70 bg-umber/50")} aria-current={current ? "step" : undefined}>
                    <p className={cn("text-sm", current ? "text-soft" : "text-muted")}>Giai đoạn {i + 1}: {p.toAge === null ? `từ ${p.fromAge} tuổi` : `${p.fromAge}–${p.toAge} tuổi`}</p>
                    <p className="mt-1 text-sm text-soft">{chart.input.year + p.fromAge}{p.toAge === null ? " trở đi" : `–${chart.input.year + p.toAge}`}</p>
                    <p className="mt-2 font-display text-3xl text-gold-soft">Đỉnh {p.value}</p>
                    <p className="text-sm text-soft">Thử thách {chart.challenges[i].value}</p>
                    {current && <p className="mt-1 text-sm font-medium text-gold-soft">Giai đoạn hiện tại</p>}
                  </li>
                );
              })}
            </ol>
            {chart.pinnacles.map((p, i) => (
              <Item key={i} title={`Giai đoạn ${i + 1}${i === currentPinnacle ? " (hiện tại)" : ""}`} tone={i === currentPinnacle ? "support" : undefined}>
                <p><span className="text-ink">Đỉnh {p.value}:</span> {PINNACLE[p.value]}</p>
                <p><span className="text-ink">Thử thách {chart.challenges[i].value}:</span> {CHALLENGE[chart.challenges[i].value]}</p>
                <p className="text-sm text-muted">Cách tính: đỉnh {p.steps}; thử thách {chart.challenges[i].steps}.</p>
              </Item>
            ))}
            <p className="max-w-[68ch] text-sm text-muted">Giai đoạn đầu kết thúc ở tuổi 36 trừ con số chủ đạo (rút về một chữ số); mỗi giai đoạn sau dài chín năm, riêng giai đoạn cuối kéo dài hết đời. Thử thách thứ ba được coi là thử thách chính.</p>
          </Section>

          <Section id="nam-ca-nhan" title="Năm cá nhân" lead="Mỗi năm mang một con số từ 1 đến 9, nối thành chu kỳ chín năm. Năm cá nhân tính theo năm dương lịch.">
            <Item title={`Năm ${thisYear}: năm cá nhân số ${py.value}, ${PERSONAL_YEAR[py.value].theme.toLowerCase()}`} tone="support">
              <p>{PERSONAL_YEAR[py.value].focus}</p>
              <p>{PERSONAL_YEAR[py.value].advice}</p>
              <Steps d={py} />
            </Item>
            <div className="overflow-x-auto" role="region" aria-label="Các tháng cá nhân" tabIndex={0}>
              <ol className="grid min-w-[36rem] grid-cols-6 gap-2 lg:grid-cols-12">
                {Array.from({ length: 12 }, (_, i) => {
                  const pm = personalMonth(py.value, i + 1);
                  const current = i + 1 === thisMonth;
                  return (
                    <li key={i} className={cn("rounded-sm border px-2 py-2 text-center", current ? "border-gold bg-raised" : "border-line/60")}>
                      <span className={cn("block text-xs", current ? "text-soft" : "text-muted")}>Tháng {i + 1}</span>
                      <span className="block font-display text-2xl text-gold-soft">{pm}</span>
                      <span className="block text-[0.68rem] leading-tight text-soft">{PERSONAL_YEAR[pm].theme}</span>
                    </li>
                  );
                })}
              </ol>
            </div>
            <ul className="max-w-[68ch] divide-y divide-line/60 border-y border-line/60">
              {[1, 2, 3, 4].map((k) => {
                const y = personalYear(chart.input, thisYear + k);
                return (
                  <li key={k} className="grid grid-cols-[4rem_2.5rem_1fr] items-baseline gap-3 py-3">
                    <span className="text-muted tabular-nums">{thisYear + k}</span>
                    <span className="font-display text-2xl text-gold-soft">{y.value}</span>
                    <span className="text-soft"><span className="text-ink">{PERSONAL_YEAR[y.value].theme}.</span> {PERSONAL_YEAR[y.value].focus}</span>
                  </li>
                );
              })}
            </ul>
          </Section>

          <Section id="cach-tinh" title="Cách tính">
            <div className="overflow-x-auto" role="region" aria-label="Bảng chữ cái" tabIndex={0}>
              <table className="w-full min-w-[30rem] text-center text-sm">
                <caption className="pb-2 text-left text-muted">Bảng quy đổi chữ cái theo Pythagoras</caption>
                <thead><tr className="border-b border-gold/50 text-gold-soft">{[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <th key={n} scope="col" className="py-1.5 font-display text-lg">{n}</th>)}</tr></thead>
                <tbody>
                  {["AJS", "BKT", "CLU", "DMV", "ENW", "FOX", "GPY", "HQZ", "IR"].reduce<string[][]>((rows, letters, col) => {
                    letters.split("").forEach((ch, r) => { rows[r] ??= Array(9).fill(""); rows[r][col] = ch; });
                    return rows;
                  }, []).map((row, r) => <tr key={r} className="border-b border-line/50">{row.map((c, i) => <td key={i} className="py-1.5 text-soft">{c}</td>)}</tr>)}
                </tbody>
              </table>
            </div>
            <dl className="grid max-w-[68ch] gap-x-6 gap-y-2 text-sm sm:grid-cols-[10rem_1fr]">
              <dt className="text-muted">Tên tiếng Việt</dt><dd className="text-soft">Bỏ dấu, Đ tính là D. Mỗi từ trong tên được cộng và rút gọn riêng rồi mới cộng lại.</dd>
              <dt className="text-muted">Nguyên âm</dt><dd className="text-soft">A, E, I, O, U và Y (trong tên tiếng Việt, Y luôn đọc như nguyên âm).</dd>
              <dt className="text-muted">Số chủ đạo</dt><dd className="text-soft">11, 22, 33 được giữ nguyên khi rút gọn ở các con số chính; năm cá nhân, tháng cá nhân và thử thách luôn rút về một chữ số.</dd>
              <dt className="text-muted">Con số chủ đạo</dt><dd className="text-soft">Rút gọn ngày, tháng, năm riêng rồi cộng. Có trường phái cộng dồn mọi chữ số; khi hai cách cho kết quả khác, Kim Tuyền Thanh ghi cả hai.</dd>
              <dt className="text-muted">Phiên bản</dt><dd className="text-soft">Bộ tính {NUMEROLOGY_ENGINE_VERSION}</dd>
            </dl>
            <p className="max-w-[68ch] text-sm text-muted">Thần số học là hệ thống biểu tượng, chưa được khoa học chứng minh có khả năng mô tả tính cách hay dự đoán tương lai. Hãy dùng như một gợi ý để tự suy ngẫm, đừng dựa vào nó để quyết định chuyện sức khỏe, pháp lý hay tài chính.</p>
          </Section>
          </div>
          </Paywall>
        </div>
      </div>
    </div>
  );
}
