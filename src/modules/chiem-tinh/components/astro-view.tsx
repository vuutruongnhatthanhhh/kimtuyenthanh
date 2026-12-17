"use client";

import { Printer } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Paywall } from "@/modules/billing/components/paywall";
import { Button } from "@/components/ui/button";
import { cn, formatDate } from "@/lib/utils";
import { ASTRO_ENGINE_VERSION, TRADITIONAL_RULER, type Element, type Modality, type NatalChart } from "../engine/chart";
import type { PlanetId } from "../engine/ephemeris";
import { ANGLE_TEXT, ASPECT_TEXT, DIGNITY_TEXT, HOUSES, NODE_TEXT, PLANETS, RETRO_TEXT } from "../knowledge/planets";
import { ELEMENT_TEXT, MODALITY_TEXT, SIGNS } from "../knowledge/signs";
import { ChartWheel } from "./chart-wheel";

const SECTIONS = [
  ["bo-ba", "Bộ ba chính"], ["hanh-tinh", "Các hành tinh"], ["cac-nha", "Mười hai nhà"], ["goc-chieu", "Góc chiếu"],
  ["can-bang", "Cân bằng nguyên tố"], ["nut-bac", "Nút Bắc"], ["cach-tinh", "Cách tính"],
] as const;
const PERSONAL: PlanetId[] = ["sun", "moon", "mercury", "venus", "mars", "jupiter", "saturn"];

export const fmtDeg = (deg: number) => {
  const m = Math.floor(deg * 60 + 1e-9);
  return `${Math.floor(m / 60)}°${String(m % 60).padStart(2, "0")}′`;
};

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

function Big({ label, sign, sub }: { label: string; sign: number | null; sub: string }) {
  return (
    <div className="rounded-sm border border-line/70 bg-umber/60 p-4">
      <span className="block text-sm text-muted">{label}</span>
      <span className="mt-1 block font-display text-2xl text-gold-soft">{sign === null ? "Chưa rõ" : <><span aria-hidden="true" className="mr-1.5">{SIGNS[sign].glyph}</span>{SIGNS[sign].name}</>}</span>
      <span className="mt-1 block text-xs text-soft">{sub}</span>
    </div>
  );
}

export function AstroView({ chart, actions }: { chart: NatalChart; actions?: ReactNode }) {
  const sun = chart.bodies[0], moon = chart.bodies[1];
  const name = chart.input.name?.trim();
  const ruler = chart.angles ? chart.bodies.find((b) => b.id === TRADITIONAL_RULER[chart.angles!.ascSign])! : null;
  const counts = (r: Record<string, PlanetId[]>) => Object.values(r).map((v) => v.length);
  const maxEl = Math.max(...counts(chart.elements)), maxMo = Math.max(...counts(chart.modalities));
  const time = chart.timeKnown ? `, lúc ${String(chart.input.hour).padStart(2, "0")}:${String(chart.input.minute ?? 0).padStart(2, "0")}` : "";

  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <h1 className="text-4xl sm:text-5xl">{name ? `Bản đồ sao của ${name}` : "Bản đồ sao của bạn"}</h1>
          <p className="mt-2 text-soft">Sinh ngày {formatDate(chart.input)}{time}{chart.place ? ` tại ${chart.place.name}` : ""}.</p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          {actions}
          <Button variant="outline" onClick={() => window.print()}><Printer className="size-4" aria-hidden="true" />In</Button>
          <Button asChild variant="ghost"><Link href="/chiem-tinh/lap-ban-do">Lập bản đồ khác</Link></Button>
        </div>
      </header>

      {chart.warnings.length > 0 && (
        <ul className="mt-6 max-w-[80ch] space-y-2 border-l-2 border-hoa pl-5 text-sm text-soft">
          {chart.warnings.map((w) => <li key={w}>{w}</li>)}
        </ul>
      )}

      <div className="mt-8 grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="parchment old-frame rounded-sm p-4 shadow-lift sm:p-6"><ChartWheel chart={chart} /></div>
        <div className="space-y-3">
          <Big label="Mặt Trời" sign={sun.sign} sub={`${fmtDeg(sun.deg)}, ${SIGNS[sun.sign].keywords.toLowerCase()}`} />
          <Big label="Mặt Trăng" sign={chart.moonUncertain ? null : moon.sign} sub={chart.moonUncertain ? `${SIGNS[chart.moonUncertain.from].name} hoặc ${SIGNS[chart.moonUncertain.to].name}, tùy giờ sinh` : `${chart.timeKnown ? fmtDeg(moon.deg) : "khoảng " + Math.round(moon.deg) + "°"}, ${SIGNS[moon.sign].keywords.toLowerCase()}`} />
          <Big label="Cung mọc" sign={chart.angles?.ascSign ?? null} sub={chart.angles ? `${fmtDeg(chart.angles.asc % 30)}, ${SIGNS[chart.angles.ascSign].keywords.toLowerCase()}` : "Cần giờ sinh và nơi sinh"} />
          <p className="pt-1 text-xs text-muted">Vạch xanh trong vòng là góc chiếu hài hòa, vạch đỏ là góc chiếu thử thách. Màu nền các cung theo nguyên tố.</p>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[13rem_1fr]">
        <nav aria-label="Mục lục bản đồ sao" className="no-print min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ol className="flex gap-x-5 overflow-x-auto pb-2 text-sm lg:block lg:border-l lg:border-line">
            {SECTIONS.map(([id, t]) => <li key={id} className="shrink-0"><a href={`#${id}`} className="block py-1.5 text-soft hover:text-gold-soft lg:-ml-px lg:border-l lg:border-transparent lg:pl-4 lg:hover:border-gold">{t}</a></li>)}
          </ol>
        </nav>

        <div className="min-w-0 space-y-16">
          <p className="max-w-[68ch] border-l-2 border-gold pl-5 text-sm text-soft">Vị trí các hành tinh được tính theo thiên văn, có thể kiểm lại trong bảng bên dưới. Phần diễn giải do Kim Tuyền Thanh biên soạn theo cách hiểu phổ biến của chiêm tinh phương Tây, mang tính tham khảo để bạn suy ngẫm về mình.</p>

          <Section id="bo-ba" title="Bộ ba chính" lead="Mặt Trời, Mặt Trăng và cung mọc là ba điểm người ta đọc đầu tiên: con người cốt lõi, thế giới cảm xúc và phong thái bên ngoài.">
            <Item title={`Mặt Trời ở ${SIGNS[sun.sign].name}`} tone="support">
              <p>{SIGNS[sun.sign].sun}</p>
              <div className="grid gap-4 pt-2 sm:grid-cols-2">
                <div><p className="text-ink">Điểm mạnh</p><ul className="mt-1 space-y-1">{SIGNS[sun.sign].strengths.map((s) => <li key={s} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-moc" aria-hidden="true" />{s}</li>)}</ul></div>
                <div><p className="text-ink">Điều cần lưu ý</p><ul className="mt-1 space-y-1">{SIGNS[sun.sign].challenges.map((s) => <li key={s} className="flex gap-2"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-hoa" aria-hidden="true" />{s}</li>)}</ul></div>
              </div>
              {chart.sunCusp && <p className="text-sm text-muted">Mặt Trời nằm sát ranh giới cung ({fmtDeg(sun.deg)}). Những người sinh quanh ngày giao cung thường thấy mình mang nét của cả hai cung; vị trí chính xác ở đây đã tính theo thời điểm sinh.</p>}
            </Item>
            <Item title={chart.moonUncertain ? "Mặt Trăng: chưa xác định" : `Mặt Trăng ở ${SIGNS[moon.sign].name}`}>
              {chart.moonUncertain ? (
                <>
                  <p>Trong ngày bạn sinh, Mặt Trăng chuyển từ {SIGNS[chart.moonUncertain.from].name} sang {SIGNS[chart.moonUncertain.to].name}. Cần giờ sinh để biết chắc. Bạn có thể đọc cả hai và xem cái nào giống mình hơn:</p>
                  <p><span className="text-ink">{SIGNS[chart.moonUncertain.from].name}:</span> {SIGNS[chart.moonUncertain.from].moon}</p>
                  <p><span className="text-ink">{SIGNS[chart.moonUncertain.to].name}:</span> {SIGNS[chart.moonUncertain.to].moon}</p>
                </>
              ) : <p>{SIGNS[moon.sign].moon}</p>}
            </Item>
            {chart.angles ? (
              <Item title={`Cung mọc ${SIGNS[chart.angles.ascSign].name}`}>
                <p>{SIGNS[chart.angles.ascSign].rising}</p>
                {ruler && <p>Chủ tinh bản đồ (hành tinh cai quản cung mọc) là {PLANETS[ruler.id].name}, đang ở {SIGNS[ruler.sign].name}, nhà {ruler.house}. Vì vậy chủ đề {HOUSES[ruler.house! - 1].area} có vai trò đặc biệt trong đời bạn.</p>}
                <p className="text-sm text-muted">{ANGLE_TEXT.asc}</p>
              </Item>
            ) : (
              <Item title="Cung mọc: chưa tính được"><p>{ANGLE_TEXT.asc} Hãy nhập giờ sinh và nơi sinh để xem cung mọc và mười hai nhà.</p></Item>
            )}
          </Section>

          <Paywall module="chiem-tinh" data={{ ...chart.input, name: undefined }} what="các hành tinh, mười hai nhà, góc chiếu và cân bằng nguyên tố">
          <div className="space-y-16">
          <Section id="hanh-tinh" title="Các hành tinh" lead="Mỗi hành tinh là một phần trong con người bạn; cung cho biết phần đó biểu hiện theo phong cách nào, nhà cho biết nó hoạt động trong lĩnh vực nào.">
            <div className="overflow-x-auto" role="region" aria-label="Bảng vị trí hành tinh" tabIndex={0}>
              <table className="w-full min-w-[34rem] text-left text-sm">
                <caption className="sr-only">Vị trí các hành tinh</caption>
                <thead><tr className="border-b border-gold/50 text-muted"><th scope="col" className="py-2 pr-4 font-medium">Hành tinh</th><th scope="col" className="py-2 pr-4 font-medium">Cung</th><th scope="col" className="py-2 pr-4 font-medium">Vị trí</th><th scope="col" className="py-2 pr-4 font-medium">Nhà</th><th scope="col" className="py-2 font-medium">Ghi chú</th></tr></thead>
                <tbody>
                  {chart.bodies.map((b) => (
                    <tr key={b.id} className="border-b border-line/60">
                      <th scope="row" className="py-2 pr-4 font-normal text-ink"><span aria-hidden="true" className="mr-2 inline-block w-4 text-gold-soft">{PLANETS[b.id].glyph}</span>{PLANETS[b.id].name}</th>
                      <td className="py-2 pr-4 text-soft">{SIGNS[b.sign].name}</td>
                      <td className="py-2 pr-4 text-soft tabular-nums">{b.id === "moon" && !chart.timeKnown ? `~${Math.round(b.deg)}°` : fmtDeg(b.deg)}</td>
                      <td className="py-2 pr-4 text-soft">{b.house ?? "–"}</td>
                      <td className="py-2 text-soft">{[b.retrograde ? "Nghịch hành ℞" : "", b.dignity ? DIGNITY_TEXT[b.dignity].name : ""].filter(Boolean).join(", ")}</td>
                    </tr>
                  ))}
                  {chart.angles && (["asc", "mc"] as const).map((k) => (
                    <tr key={k} className="border-b border-line/60">
                      <th scope="row" className="py-2 pr-4 font-normal text-ink">{k === "asc" ? "Cung mọc (AC)" : "Thiên đỉnh (MC)"}</th>
                      <td className="py-2 pr-4 text-soft">{SIGNS[Math.floor(chart.angles![k] / 30)].name}</td>
                      <td className="py-2 pr-4 text-soft tabular-nums">{fmtDeg(chart.angles![k] % 30)}</td>
                      <td className="py-2 pr-4 text-soft">{k === "asc" ? 1 : chart.angles!.mcHouse}</td>
                      <td className="py-2" />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {chart.bodies.filter((b) => b.id !== "sun").map((b) => {
              const p = PLANETS[b.id], s = SIGNS[b.sign];
              return (
                <Item key={b.id} title={`${p.name} ở ${s.name}${b.house ? `, nhà ${b.house}` : ""}`} tone={b.dignity === "domicile" || b.dignity === "exaltation" ? "support" : b.dignity ? "challenge" : undefined}>
                  <p>{p.about}</p>
                  {b.id === "moon" && chart.moonUncertain ? <p>Cung của Mặt Trăng còn phụ thuộc giờ sinh, xem phần Bộ ba chính.</p> : <p>{p.lead} mang màu sắc {s.name}: {s.traits}.</p>}
                  {b.house && <p>Năng lượng {p.keyword} được dồn vào nhà {b.house}: {HOUSES[b.house - 1].area}.</p>}
                  {b.dignity && <p className="text-sm text-muted">{DIGNITY_TEXT[b.dignity].name}: {DIGNITY_TEXT[b.dignity].about}</p>}
                  {b.retrograde && <p className="text-sm text-muted">{RETRO_TEXT}</p>}
                </Item>
              );
            })}
          </Section>

          <Section id="cac-nha" title="Mười hai nhà" lead="Các nhà chia bầu trời lúc bạn sinh thành mười hai lĩnh vực đời sống. Kim Tuyền Thanh dùng hệ nhà trọn cung (Whole Sign): cung mọc là nhà 1, các cung tiếp theo là nhà 2, 3…">
            {!chart.angles && <p className="max-w-[68ch] text-soft">Cần giờ sinh và nơi sinh để xác định các nhà.</p>}
            {chart.angles && (
              <ol className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {HOUSES.map((h, i) => {
                  const sign = (chart.angles!.ascSign + i) % 12;
                  const inside = chart.bodies.filter((b) => b.house === i + 1);
                  return (
                    <li key={h.name} className="border-t border-line/70 pt-3">
                      <h3 className="font-display text-xl">{h.name} <span className="text-base text-muted">· {SIGNS[sign].name}</span></h3>
                      <p className="mt-1 text-sm text-soft">{h.about}</p>
                      <p className="mt-1 text-sm text-muted">{inside.length ? `Có ${inside.map((b) => PLANETS[b.id].name).join(", ")}.` : "Không có hành tinh: chủ đề này vận hành theo phong cách " + SIGNS[sign].name + "."}</p>
                    </li>
                  );
                })}
              </ol>
            )}
          </Section>

          <Section id="goc-chieu" title="Góc chiếu" lead="Góc chiếu là khoảng cách đặc biệt giữa hai hành tinh trên vòng hoàng đạo, cho biết các phần trong con người bạn phối hợp hay giằng co với nhau. Sắp theo độ chính xác, góc càng khít càng mạnh.">
            {chart.aspects.length === 0 && <p className="text-soft">Không có góc chiếu chính nào.</p>}
            {chart.aspects.filter((a) => PERSONAL.includes(a.a) || PERSONAL.includes(a.b)).slice(0, 14).map((a) => {
              const t = ASPECT_TEXT[a.type];
              return (
                <Item key={`${a.a}-${a.b}-${a.type}`} title={<>{PLANETS[a.a].name} <span aria-hidden="true" className="text-gold-soft">{t.glyph}</span> {t.name.toLowerCase()} {PLANETS[a.b].name}</>} tone={t.tone === "hai-hoa" ? "support" : t.tone === "thu-thach" ? "challenge" : undefined}>
                  <p>{t.pair(`${PLANETS[a.a].name} (${PLANETS[a.a].keyword})`, `${PLANETS[a.b].name} (${PLANETS[a.b].keyword})`)}</p>
                  <p className="text-sm text-muted">Lệch {fmtDeg(a.orb)} so với góc chuẩn {({ conjunction: 0, sextile: 60, square: 90, trine: 120, opposition: 180 })[a.type]}°.</p>
                </Item>
              );
            })}
            <dl className="grid max-w-[68ch] gap-x-6 gap-y-2 text-sm sm:grid-cols-[8rem_1fr]">
              {Object.values(ASPECT_TEXT).map((t) => <div key={t.name} className="contents"><dt className="text-ink"><span aria-hidden="true" className="mr-1.5 text-gold-soft">{t.glyph}</span>{t.name}</dt><dd className="text-soft">{t.about}</dd></div>)}
            </dl>
          </Section>

          <Section id="can-bang" title="Cân bằng nguyên tố" lead="Đếm mười hành tinh theo bốn nguyên tố và ba tính chất của cung chúng đứng.">
            <div className="grid gap-8 sm:grid-cols-2">
              {([["Nguyên tố", chart.elements, ELEMENT_TEXT, maxEl, { fire: "bg-hoa", earth: "bg-tho", air: "bg-kim", water: "bg-thuy" }], ["Tính chất", chart.modalities, MODALITY_TEXT, maxMo, { cardinal: "bg-gold", fixed: "bg-gold", mutable: "bg-gold" }]] as const).map(([title, data, text, max, colors]) => (
                <div key={title}>
                  <h3 className="font-display text-xl">{title}</h3>
                  <ul className="mt-3 space-y-2.5">
                    {Object.entries(data).map(([k, list]) => (
                      <li key={k} className="grid grid-cols-[5.5rem_1fr_1.5rem] items-center gap-3 text-sm">
                        <span className="text-soft">{(text as Record<string, { name: string }>)[k].name}</span>
                        <span className="h-2 rounded-full bg-line/50"><span className={cn("block h-2 rounded-full", (colors as Record<string, string>)[k])} style={{ width: `${(list.length / Math.max(max, 1)) * 100}%` }} /></span>
                        <span className="text-right text-soft tabular-nums">{list.length}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {(Object.entries(chart.elements) as [Element, PlanetId[]][]).filter(([, l]) => l.length >= 4 || l.length === 0).map(([k, l]) => (
              <Item key={k} title={`${l.length === 0 ? "Thiếu" : "Nhiều"} ${ELEMENT_TEXT[k].name}`} tone={l.length === 0 ? "challenge" : "support"}>
                <p>{l.length === 0 ? ELEMENT_TEXT[k].few : ELEMENT_TEXT[k].many}</p>
                {l.length > 0 && <p className="text-sm text-muted">{l.map((id) => PLANETS[id].name).join(", ")} ở các cung {ELEMENT_TEXT[k].signs}.</p>}
              </Item>
            ))}
            {(Object.entries(chart.modalities) as [Modality, PlanetId[]][]).filter(([, l]) => l.length >= 5).map(([k]) => (
              <Item key={k} title={`Nổi bật tính ${MODALITY_TEXT[k].name.toLowerCase()}`}><p>{MODALITY_TEXT[k].many}</p></Item>
            ))}
            {chart.stelliums.map((s) => (
              <Item key={s.sign} title={`Cụm hành tinh ở ${SIGNS[s.sign].name}`} tone="support">
                <p>{s.bodies.map((id) => PLANETS[id].name).join(", ")} cùng ở {SIGNS[s.sign].name}. Một cụm từ ba hành tinh trở lên làm chủ đề của cung này ({SIGNS[s.sign].keywords.toLowerCase()}) nổi bật hẳn trong tính cách.</p>
              </Item>
            ))}
          </Section>

          <Section id="nut-bac" title={`Nút Bắc ở ${SIGNS[chart.node.sign].name}${chart.node.house ? `, nhà ${chart.node.house}` : ""}`}>
            <Item title="Hướng phát triển">
              <p>{NODE_TEXT.about}</p>
              <p>Nút Bắc ở {SIGNS[chart.node.sign].name} mời bạn học cách sống {SIGNS[chart.node.sign].traits}. Nút Nam ở {SIGNS[(chart.node.sign + 6) % 12].name} là những phẩm chất bạn đã quen: {SIGNS[(chart.node.sign + 6) % 12].traits}.</p>
              <p className="text-sm text-muted">Vị trí {fmtDeg(chart.node.deg)} {SIGNS[chart.node.sign].name} (nút trung bình).</p>
            </Item>
          </Section>

          <Section id="cach-tinh" title="Cách tính">
            <dl className="grid max-w-[68ch] gap-x-6 gap-y-2 text-sm sm:grid-cols-[10rem_1fr]">
              <dt className="text-muted">Thời điểm (UTC)</dt><dd className="text-soft">{chart.utc}{chart.place ? `, quy đổi từ giờ ${chart.place.tz}` : ", quy đổi từ giờ Việt Nam"}</dd>
              {chart.place && <><dt className="text-muted">Toạ độ</dt><dd className="text-soft">{chart.place.lat.toFixed(2)}°{chart.place.lat >= 0 ? "B" : "N"}, {Math.abs(chart.place.lon).toFixed(2)}°{chart.place.lon >= 0 ? "Đ" : "T"}</dd></>}
              <dt className="text-muted">Hoàng đạo</dt><dd className="text-soft">Nhiệt đới (tropical), tính theo điểm xuân phân, như phần lớn chiêm tinh phương Tây.</dd>
              <dt className="text-muted">Vị trí hành tinh</dt><dd className="text-soft">Mặt Trời theo VSOP87 rút gọn; Mặt Trăng theo Meeus; các hành tinh theo phần tử quỹ đạo của JPL. Sai số dưới 0,2°, đủ để xác định cung và độ.</dd>
              <dt className="text-muted">Hệ nhà</dt><dd className="text-soft">Trọn cung (Whole Sign). Hệ Placidus phổ biến trên nhiều trang khác có thể đặt hành tinh sát ranh giới vào nhà kế bên.</dd>
              <dt className="text-muted">Biên độ góc chiếu</dt><dd className="text-soft">Giao hội, đối đỉnh 8°; vuông, tam hợp 7°; lục hợp 4°; cộng 2° khi có Mặt Trời hoặc Mặt Trăng.</dd>
              <dt className="text-muted">Phiên bản</dt><dd className="text-soft">Bộ tính {ASTRO_ENGINE_VERSION}</dd>
            </dl>
            <p className="max-w-[68ch] text-sm text-muted">Chiêm tinh học là hệ thống biểu tượng, chưa được khoa học chứng minh có khả năng mô tả tính cách hay dự đoán tương lai. Hãy dùng bản đồ sao như một gợi ý để tự suy ngẫm, đừng dựa vào nó để quyết định chuyện sức khỏe, pháp lý hay tài chính.</p>
          </Section>
          </div>
          </Paywall>
        </div>
      </div>
    </div>
  );
}
