import { Paywall } from "@/modules/billing/components/paywall";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES } from "@/modules/lich/can-chi";
import { BalanceSection, CombosList, DigitRow, HexagramSection, MenhSection } from "@/modules/sim-so/components/number-sections";
import { CAR_COLORS } from "../data/plates";
import { formatPlate, type Plate, type PlateResult } from "../engine/plate";

/** Hình biển số nền trắng chữ đen; ô tô một dòng, xe máy hai dòng. */
export function PlateBadge({ plate, className }: { plate: Plate; className?: string }) {
  const n = plate.number.length === 5 ? `${plate.number.slice(0, 3)}.${plate.number.slice(3)}` : plate.number;
  return (
    <span className={cn("inline-flex flex-col items-center justify-center rounded-md border-[3px] border-[#1a1a1a] bg-[#f4f1e8] px-4 py-1.5 font-sans font-bold leading-tight tracking-wider text-[#1a1a1a] shadow-[0_0_0_2px_#f4f1e8]", className)}>
      {plate.kind === "o-to" ? <span className="text-3xl sm:text-4xl">{plate.code}{plate.series}-{n}</span> : <><span className="text-2xl sm:text-3xl">{plate.code}-{plate.series}</span><span className="text-2xl sm:text-3xl">{n}</span></>}
    </span>
  );
}

const RELATION = { "ban-menh": "Màu bản mệnh", "tuong-sinh": "Màu tương sinh", "nen-tranh": "Màu nên hạn chế" } as const;

export function PlateView({ r, gateData }: { r: PlateResult; gateData: unknown }) {
  const half = Math.floor(r.digits.length / 2);
  return (
    <div className="space-y-14">
      <section aria-labelledby="bien-so" className="space-y-5">
        <div className="flex flex-wrap items-center gap-5">
          <h3 id="bien-so"><span className="sr-only">Biển số {formatPlate(r.plate)}</span><span aria-hidden="true"><PlateBadge plate={r.plate} /></span></h3>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="text-muted">Mã tỉnh</dt><dd className="text-ink">{r.plate.code}{r.plate.province ? ` · ${r.plate.province}` : " · chưa có trong danh sách"}</dd>
            <dt className="text-muted">Sê-ri</dt><dd className="text-ink">{r.plate.series}</dd>
            <dt className="text-muted">Số thứ tự</dt><dd className="text-ink">{r.plate.number}</dd>
          </dl>
        </div>
        <DigitRow digits={r.plate.number} className="max-w-md sm:grid-cols-5" />
      </section>

      <Paywall module="bien-so-xe" data={gateData} what="ý nghĩa đầy đủ của biển số">
      <div className="space-y-14">
      <section aria-labelledby="dang-bien">
        <h3 id="dang-bien" className="font-display text-3xl">Dãy số thứ tự</h3>
        {r.patterns.length > 0 ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {r.patterns.map((p) => (
              <li key={p.id} className="rounded-sm border border-gold/40 bg-umber/50 p-4">
                <span className="block font-display text-xl text-gold-soft">{p.name} <span className="font-sans text-base text-ink">{p.tail}</span></span>
                <span className="mt-1 block text-sm text-soft">{p.about}</span>
              </li>
            ))}
          </ul>
        ) : <p className="mt-2 max-w-[68ch] text-soft">Dãy số không thuộc dạng đặc biệt nào (ngũ quý, tứ quý, tam hoa, sảnh tiến, lặp, gánh…). Điều này không nói lên điều gì xấu; phần lớn biển số đều như vậy.</p>}
        <CombosList combos={r.combos} title="Cặp số quen thuộc" />
      </section>

      <HexagramSection h={r.hexagram} firstLabel={`${half} số đầu (${r.digits.slice(0, half)})`} secondLabel={`${r.digits.length - half} số sau (${r.digits.slice(half)})`} note="Quẻ lập từ mọi chữ số trên biển, bỏ qua chữ cái; mỗi nơi có thể dùng cách chia khác." />
      <BalanceSection yinYang={r.yinYang} nut={r.nut} nutOf="tổng dãy số thứ tự, lấy hàng đơn vị" elements={r.elements} total={r.digits.length} />

      {r.menh && r.colors && (
        <MenhSection menh={r.menh}>
          <h4 className="mt-6 font-display text-2xl">Màu xe hợp mệnh</h4>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {r.colors.map((c) => (
              <li key={c.relation} className={cn("rounded-sm border p-3", c.relation === "nen-tranh" ? "border-line/60" : "border-moc/40")}>
                <span className={cn("block text-xs", c.relation === "nen-tranh" ? "text-hoa" : "text-moc")}>{RELATION[c.relation]} · {ELEMENT_NAMES[c.element]}</span>
                <span className="mt-2 flex gap-1.5" aria-hidden="true">{CAR_COLORS[c.element].swatches.map((s) => <span key={s} className="size-6 rounded-full border border-line" style={{ background: s }} />)}</span>
                <span className="mt-2 block text-sm text-soft">{CAR_COLORS[c.element].names}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">Màu bản mệnh và tương sinh được xem là hợp; màu của hành khắc mệnh thì nên hạn chế. Màu sáng dễ nhận ra trên đường và ít hấp nhiệt hơn màu tối.</p>
        </MenhSection>
      )}

      </div>
      </Paywall>

      <p className="max-w-[68ch] border-t border-line/70 pt-5 text-sm text-muted">Ý nghĩa biển số là quan niệm dân gian, không có cơ sở khoa học. Biển số không làm xe an toàn hơn; lái xe cẩn thận, bảo dưỡng định kỳ mới là điều giữ bình an trên đường.</p>
    </div>
  );
}
