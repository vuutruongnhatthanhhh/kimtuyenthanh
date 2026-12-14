import Link from "next/link";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { LinesFigure } from "@/modules/kinh-dich/components/figure";
import { lineName } from "@/modules/kinh-dich/data/hexagrams";
import { DIGITS, type NumberCombo } from "../data/numbers";
import type { DigitRelation, MenhMatch, SimHexagram } from "../engine/sim";

/** Các phần hiển thị dùng chung cho Sim số và Biển số xe. */

const ELEMENTS: Element[] = ["kim", "moc", "thuy", "hoa", "tho"];
export const ELEMENT_TEXT: Record<Element, string> = { kim: "text-kim", moc: "text-moc", thuy: "text-thuy", hoa: "text-hoa", tho: "text-tho" };
const BAR: Record<Element, string> = { kim: "bg-kim", moc: "bg-moc", thuy: "bg-thuy", hoa: "bg-hoa", tho: "bg-tho" };
export const RELATION_NAMES: Record<DigitRelation, string> = { same: "Cùng hành mệnh", support: "Sinh cho mệnh", drain: "Mệnh sinh ra (hao)", control: "Khắc mệnh", controlled: "Mệnh khắc" };

export function DigitRow({ digits, className }: { digits: string; className?: string }) {
  return (
    <ol aria-label="Ý nghĩa từng con số" className={cn("grid grid-cols-5 gap-2 sm:grid-cols-10", className)}>
      {[...digits].map((c, i) => {
        const d = DIGITS[Number(c)];
        return (
          <li key={i} className="rounded-sm border border-line/70 bg-umber/50 px-1 py-2 text-center">
            <span className={cn("block font-display text-3xl", ELEMENT_TEXT[d.element])}>{c}</span>
            <span className="block text-xs text-soft">{d.word}</span>
            <span className="block text-[0.7rem] text-muted">{ELEMENT_NAMES[d.element]}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function CombosList({ combos, title }: { combos: (NumberCombo & { atEnd: boolean })[]; title: string }) {
  if (combos.length === 0) return null;
  return (
    <>
      <h4 className="mt-6 text-sm font-medium text-gold-soft">{title}</h4>
      <ul className="mt-2 max-w-[68ch] space-y-2">
        {combos.map((c) => <li key={c.code}><span className="font-display text-xl text-ink">{c.code}</span> <span className="text-gold-soft">{c.name}</span>{c.atEnd && <span className="ml-2 rounded-sm border border-moc/50 px-1.5 text-xs text-moc">ở cuối</span>}<span className="block text-sm text-soft">{c.about}</span></li>)}
      </ul>
    </>
  );
}

export function HexagramSection({ h, firstLabel, secondLabel, note }: { h: SimHexagram; firstLabel: string; secondLabel: string; note: string }) {
  const line = h.main.lines[h.movingLine - 1];
  return (
    <section aria-labelledby="que-so" className="grid items-start gap-8 md:grid-cols-[auto_1fr]">
      <div className="flex items-end gap-6">
        <figure className="text-center">
          <LinesFigure bits={h.main.bits} moving={[h.movingLine - 1]} label={`Quẻ chủ ${h.main.fullName}, hào ${h.movingLine} động`} className="mr-3 w-20 sm:w-24" />
          <figcaption className="mt-2 text-xs text-muted">Quẻ chủ</figcaption>
        </figure>
        <figure className="text-center">
          <LinesFigure bits={h.changed.bits} label={`Quẻ biến ${h.changed.fullName}`} className="w-14 opacity-70" tone="ink" />
          <figcaption className="mt-2 text-xs text-muted">Quẻ biến</figcaption>
        </figure>
      </div>
      <div>
        <h3 id="que-so" className="font-display text-3xl">Quẻ {h.main.fullName}</h3>
        <p className="mt-1 text-sm text-muted">{firstLabel} cộng {h.firstSum} → {h.upper.name} ({h.upper.image}) ở trên; {secondLabel} cộng {h.secondSum} → {h.lower.name} ({h.lower.image}) ở dưới; tổng {h.firstSum + h.secondSum} chia 6 → hào {h.movingLine} động.</p>
        <p className="mt-3 max-w-[68ch] text-soft"><span className="text-ink">{h.main.key}.</span> {h.main.reading}</p>
        {line && <p className="mt-3 max-w-[68ch] text-soft"><span className="text-gold-soft">{lineName(h.movingLine - 1, ((h.main.bits >> (h.movingLine - 1)) & 1) === 1)}:</span> <span className="italic">{line[0]}</span> {line[1]}</p>}
        <p className="mt-3 text-sm text-soft">Hào động biến thành quẻ <Link href={`/kinh-dich/que/${h.changed.slug}`} className="text-gold-soft underline-offset-4 hover:underline">{h.changed.fullName}</Link>. Đọc đầy đủ quẻ chủ ở <Link href={`/kinh-dich/que/${h.main.slug}`} className="text-gold-soft underline-offset-4 hover:underline">trang quẻ {h.main.name}</Link>.</p>
        <p className="mt-3 text-xs text-muted">{note} Kinh Dịch gợi ý cách nghĩ, không định đoạt điều gì.</p>
      </div>
    </section>
  );
}

function NutNote({ n }: { n: number }) {
  if (n >= 9) return <>Dân gian ưa số nút cao, coi 9 và 10 nút là trọn vẹn.</>;
  if (n <= 3) return <>Nhiều người chuộng nút cao, nhưng đây chỉ là cách tính vui theo tổng, không mang ý xấu.</>;
  return <>Nút ở mức giữa. Nhiều người chuộng nút cao, nhưng đây chỉ là cách tính vui theo tổng.</>;
}

export function BalanceSection({ yinYang, nut, nutOf, elements, total }: { yinYang: { duong: number; am: number }; nut: number; nutOf: string; elements: Record<Element, number>; total: number }) {
  const balanced = Math.abs(yinYang.duong - yinYang.am) <= 2;
  const max = Math.max(...Object.values(elements));
  const dominant = ELEMENTS.filter((e) => elements[e] === max);
  const pct = (k: number) => `${(k / total) * 100}%`;
  return (
    <section aria-labelledby="am-duong" className="grid gap-10 md:grid-cols-2">
      <div>
        <h3 id="am-duong" className="font-display text-3xl">Âm dương và nút</h3>
        <div className="mt-4 flex h-3 overflow-hidden rounded-sm" aria-hidden="true">
          <span className="bg-gold" style={{ width: pct(yinYang.duong) }} /><span className="bg-line" style={{ width: pct(yinYang.am) }} />
        </div>
        <p className="mt-2 text-soft">{yinYang.duong} số lẻ (dương), {yinYang.am} số chẵn (âm). {balanced ? "Hai bên khá cân bằng, đúng ý “âm dương hòa hợp” mà người xem số hay tìm." : `Nghiêng về ${yinYang.duong > yinYang.am ? "dương" : "âm"}. Theo quan niệm, âm dương cân bằng được xem là hài hòa hơn.`}</p>
        <p className="mt-4 text-soft"><span className="font-display text-3xl text-gold-soft">{nut}</span> nút <span className="text-sm text-muted">({nutOf})</span></p>
        <p className="mt-1 text-sm text-soft"><NutNote n={nut} /></p>
      </div>
      <div>
        <h3 className="font-display text-3xl">Ngũ hành trong dãy số</h3>
        <ul className="mt-4 space-y-2">
          {ELEMENTS.map((e) => (
            <li key={e} className="grid grid-cols-[3.5rem_1fr_1.5rem] items-center gap-3 text-sm">
              <span className={ELEMENT_TEXT[e]}>{ELEMENT_NAMES[e]}</span>
              <span className="h-2 rounded-sm bg-line/50"><span className={cn("block h-full rounded-sm", BAR[e])} style={{ width: pct(elements[e]) }} /></span>
              <span className="text-right text-soft">{elements[e]}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-soft">{dominant.length >= 4 ? "Các hành phân bố khá đều." : `Nhiều nhất: ${dominant.map((e) => ELEMENT_NAMES[e]).join(", ")}.`} Hành của số theo Hà Đồ: 1, 6 Thủy; 2, 7 Hỏa; 3, 8 Mộc; 4, 9 Kim; 5, 0 Thổ.</p>
      </div>
    </section>
  );
}

export function MenhSection({ menh, children }: { menh: MenhMatch; children?: React.ReactNode }) {
  return (
    <section aria-labelledby="hop-menh" className="rounded-sm border border-line/70 bg-umber/40 p-5 sm:p-6">
      <h3 id="hop-menh" className="font-display text-3xl">So với mệnh {menh.napAm.name}</h3>
      <p className="mt-1 text-sm text-muted">Tuổi {menh.canChi}, hành {ELEMENT_NAMES[menh.napAm.element]}.</p>
      <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {(Object.keys(RELATION_NAMES) as DigitRelation[]).map((k) => (
          <div key={k} className="rounded-sm border border-line/60 p-3">
            <dt className="text-xs text-muted">{RELATION_NAMES[k]}</dt>
            <dd className={cn("font-display text-2xl", k === "same" || k === "support" ? "text-moc" : k === "control" ? "text-hoa" : "text-ink")}>{menh.counts[k]}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 max-w-[68ch] text-soft">
        {menh.balance === "hop" && "Dãy số có nhiều chữ số cùng hành hoặc sinh cho mệnh hơn số khắc mệnh: theo quan niệm ngũ hành, đây là dãy số tương hợp."}
        {menh.balance === "can-bang" && "Số chữ số hỗ trợ và khắc mệnh gần ngang nhau: theo quan niệm ngũ hành, dãy số ở mức trung hòa."}
        {menh.balance === "nghieng-khac" && "Dãy số có nhiều chữ số khắc mệnh hơn số hỗ trợ. Theo quan niệm, người kỹ tính có thể chọn số khác; còn nếu bạn đã quen dùng số này thì không cần đổi."}
        {" "}Số cuối là {menh.lastDigit.d} ({RELATION_NAMES[menh.lastDigit.relation].toLowerCase()}); nhiều người coi trọng số cuối hơn cả.
      </p>
      {children}
    </section>
  );
}
