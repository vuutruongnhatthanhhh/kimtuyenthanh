import { Paywall } from "@/modules/billing/components/paywall";
import { formatPhone, type SimResult } from "../engine/sim";
import { BalanceSection, CombosList, DigitRow, HexagramSection, MenhSection } from "./number-sections";

export function SimView({ r, gateData }: { r: SimResult; gateData: unknown }) {
  return (
    <div className="space-y-14">
      <section aria-labelledby="sim-so" className="space-y-5">
        <div>
          <h3 id="sim-so" className="font-display text-4xl tracking-wide text-gold-soft">{formatPhone(r.number)}</h3>
          <p className="mt-1 text-sm text-muted">{r.carrier ? `Đầu số gốc của ${r.carrier}. Thuê bao có thể đã chuyển mạng giữ số.` : "Đầu số chưa có trong danh sách nhà mạng của Kim Tuyền Thanh."}</p>
        </div>
        <DigitRow digits={r.number} />
      </section>

      <Paywall module="sim-so" data={gateData} what="ý nghĩa đầy đủ của dãy số">
      <div className="space-y-14">
      <section aria-labelledby="duoi-so">
        <h3 id="duoi-so" className="font-display text-3xl">Đuôi số</h3>
        {r.patterns.length > 0 ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {r.patterns.map((p) => (
              <li key={p.id} className="rounded-sm border border-gold/40 bg-umber/50 p-4">
                <span className="block font-display text-xl text-gold-soft">{p.name} <span className="font-sans text-base text-ink">…{p.tail}</span></span>
                <span className="mt-1 block text-sm text-soft">{p.about}</span>
              </li>
            ))}
          </ul>
        ) : <p className="mt-2 max-w-[68ch] text-soft">Đuôi số không thuộc dạng đặc biệt nào (tứ quý, tam hoa, số tiến, lặp, gánh…). Điều này không nói lên điều gì xấu, chỉ là số ít được săn tìm.</p>}
        <CombosList combos={r.combos} title="Cặp số quen thuộc trong sáu số cuối" />
        <p className="mt-4 text-sm text-muted">{r.distinctTail <= 3 ? `Sáu số cuối chỉ dùng ${r.distinctTail} chữ số khác nhau nên khá dễ nhớ.` : `Sáu số cuối dùng ${r.distinctTail} chữ số khác nhau.`}</p>
      </section>

      <HexagramSection h={r.hexagram} firstLabel="Năm số đầu" secondLabel="năm số sau" note="Có nhiều cách lập quẻ từ số điện thoại; đây là cách phổ biến nhất." />
      <BalanceSection yinYang={r.yinYang} nut={r.nut} nutOf="tổng mười số, lấy hàng đơn vị" elements={r.elements} total={r.number.length} />
      {r.menh && <MenhSection menh={r.menh} />}

      </div>
      </Paywall>

      <p className="max-w-[68ch] border-t border-line/70 pt-5 text-sm text-muted">Ý nghĩa con số là cách đọc theo âm và quan niệm dân gian, không có cơ sở khoa học. Một số điện thoại không làm thay đổi vận may. Hãy chọn số dễ nhớ, đăng ký đúng chính chủ, và đừng trả giá cao cho lời hứa “cải vận”.</p>
    </div>
  );
}
