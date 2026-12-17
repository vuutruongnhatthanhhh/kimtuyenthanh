import Link from "next/link";
import { Paywall } from "@/modules/billing/components/paywall";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { TRAITS } from "@/modules/than-so-hoc/knowledge/life-path";
import { TONE_NAMES, initialOf, isBang, type Fit, type NameAnalysis } from "../engine/name";

const TEXT: Record<Element, string> = { kim: "text-kim", moc: "text-moc", thuy: "text-thuy", hoa: "text-hoa", tho: "text-tho" };
const PART = { ho: "Họ", dem: "Chữ đệm", ten: "Tên" } as const;
const FIT: Record<Fit, { label: string; cls: string }> = {
  hop: { label: "Hợp mệnh", cls: "border-moc/50 text-moc" },
  "trung-tinh": { label: "Trung tính", cls: "border-line text-soft" },
  khac: { label: "Khắc mệnh", cls: "border-hoa/50 text-hoa" },
};
const MIX = {
  "xen-ke": "Thanh bằng và thanh trắc xen kẽ nhau: tên đọc lên có nhịp lên xuống, dễ nghe.",
  "co-ca-hai": "Tên có cả thanh bằng và thanh trắc, đọc có nhịp.",
  "toan-bang": "Toàn thanh bằng: tên đọc êm, nhẹ nhàng; có người thấy hơi đều giọng.",
  "toan-trac": "Toàn thanh trắc: tên đọc mạnh, gọn; có người thấy hơi gắt. Đây chỉ là cảm nhận về âm, không tốt xấu.",
} as const;

export function NameAnalysisView({ a, birth }: { a: NameAnalysis; birth?: string }) {
  const n = a.numbers;
  const named = a.words.filter((w) => w.part !== "ho");
  return (
    <div className="space-y-14">
      <section aria-labelledby="ten-day-du">
        <h3 id="ten-day-du" className="font-display text-4xl text-gold-soft">{a.words.map((w) => w.word).join(" ")}</h3>
        <p className="mt-1 text-sm text-muted">Không dấu: {a.ascii} · Viết tắt: {a.initials} · {a.words.length} chữ, {a.ascii.replace(/ /g, "").length} ký tự</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {a.words.map((w, i) => (
            <li key={i} className="rounded-sm border border-line/70 bg-umber/50 p-4">
              <span className="block text-xs text-muted">{PART[w.part]} · thanh {TONE_NAMES[w.tone]} ({isBang(w.tone) ? "bằng" : "trắc"})</span>
              <span className="mt-1 block font-display text-3xl text-ink">{w.word}</span>
              {w.part === "ho" ? (
                <span className="mt-1 block text-sm text-soft">Họ được giữ theo gia đình, không xét nghĩa và hành.</span>
              ) : w.entries.length > 0 ? (
                <ul className="mt-2 space-y-1.5">
                  {w.entries.map((e) => (
                    <li key={e.han} className="text-sm text-soft">
                      <span className="mr-1.5 font-display text-lg text-gold-soft" lang="zh-Hant">{e.han}</span>{e.meaning}
                      {e.element && <span className={cn("ml-1.5 text-xs", TEXT[e.element])}>· {ELEMENT_NAMES[e.element]}</span>}
                    </li>
                  ))}
                </ul>
              ) : <span className="mt-1 block text-sm text-soft">Chữ này chưa có trong từ điển của Kim Tuyền Thanh. Nghĩa phụ thuộc chữ Hán mà gia đình chọn.</span>}
              {w.fit && <span className={cn("mt-2 inline-block rounded-sm border px-1.5 text-xs", FIT[w.fit].cls)}>{FIT[w.fit].label}</span>}
            </li>
          ))}
        </ul>
        {named.some((w) => w.entries.length > 1) && <p className="mt-3 text-xs text-muted">Một âm có thể ứng với nhiều chữ Hán. Nghĩa đúng là nghĩa của chữ mà gia đình chọn khi đặt tên.</p>}
      </section>

      <Paywall module="dat-ten-phan-tich" data={{ name: a.words.map((w) => w.word).join(" ").toLowerCase(), birth: birth ?? "" }} what="âm điệu, ngũ hành và con số của tên">
      <div className="space-y-14">
      <section aria-labelledby="am-dieu">
        <h3 id="am-dieu" className="font-display text-3xl">Âm điệu</h3>
        <ol className="mt-4 flex flex-wrap items-center gap-2" aria-label="Thanh bằng, trắc theo từng chữ">
          {a.words.map((w, i) => (
            <li key={i} className={cn("rounded-sm border px-3 py-1.5 text-sm", a.tonePattern[i] === "B" ? "border-thuy/50 text-thuy" : "border-hoa/50 text-hoa")}>{w.word}: {a.tonePattern[i] === "B" ? "bằng" : "trắc"}</li>
          ))}
        </ol>
        <p className="mt-3 max-w-[68ch] text-soft">{MIX[a.toneMix]}</p>
        {a.sameInitial && <p className="mt-2 max-w-[68ch] text-soft">Các chữ cùng âm đầu “{initialOf(a.words[0].word).toUpperCase()}”: tên có vần láy, dễ nhớ, nhưng đọc nhanh có thể hơi líu.</p>}
      </section>

      {a.menh && (
        <section aria-labelledby="ngu-hanh-ten" className="rounded-sm border border-line/70 bg-umber/40 p-5 sm:p-6">
          <h3 id="ngu-hanh-ten" className="font-display text-3xl">Ngũ hành và mệnh {a.menh.napAm.name}</h3>
          <p className="mt-1 text-sm text-muted">Tuổi {a.menh.canChi}, hành {ELEMENT_NAMES[a.menh.napAm.element]}.</p>
          <ul className="mt-4 space-y-2">
            {named.map((w, i) => {
              const els = [...new Set(w.entries.map((e) => e.element).filter((e): e is Element => e !== null))];
              return (
                <li key={i} className="text-soft">
                  <span className="text-ink">{w.word}</span>:{" "}
                  {els.length === 0 ? "chưa rõ hành (chữ không mang hành rõ ràng theo bộ thủ hoặc chưa có trong từ điển)." : els.length > 1 ? `tùy chữ Hán: ${els.map((e) => ELEMENT_NAMES[e]).join(" hoặc ")}.` : <>hành {ELEMENT_NAMES[els[0]]}, {FIT[w.fit!].label.toLowerCase()}.</>}
                </li>
              );
            })}
          </ul>
          <p className="mt-4 max-w-[68ch] text-sm text-soft">Theo quan niệm, chữ mang hành bản mệnh hoặc hành sinh ra mệnh là hợp. Nhiều tên đẹp không mang hành rõ ràng; đó không phải điều xấu.</p>
        </section>
      )}

      {n && (
        <section aria-labelledby="con-so-ten">
          <h3 id="con-so-ten" className="font-display text-3xl">Con số của tên</h3>
          <p className="mt-1 text-sm text-muted">Theo Thần số học Pythagoras, tính trên tên không dấu: {n.normalized}.</p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {([{ label: "Sứ mệnh", d: n.expression, k: "expression" }, { label: "Linh hồn", d: n.soulUrge, k: "soul" }, { label: "Nhân cách", d: n.personality, k: "personality" }] as const).map(({ label, d, k }) => d && (
              <div key={label} className="rounded-sm border border-line/70 bg-umber/50 p-4">
                <dt className="text-xs text-muted">{label}</dt>
                <dd><span className="font-display text-3xl text-gold-soft">{d.value}</span><span className="mt-1 block text-sm text-soft">{TRAITS[d.value]?.[k]}</span></dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-soft">Muốn xem đầy đủ cùng ngày sinh? <Link href="/than-so-hoc/tinh" className="text-gold-soft underline-offset-4 hover:underline">Tính Thần số học</Link>.</p>
        </section>
      )}

      </div>
      </Paywall>

      <p className="max-w-[68ch] border-t border-line/70 pt-5 text-sm text-muted">Ý nghĩa Hán Việt theo nghĩa phổ biến; hành của chữ gán theo bộ thủ hoặc nghĩa, mỗi sách có thể khác. Ngũ hành và con số là quan niệm để tham khảo. Một cái tên đẹp trước hết là tên gia đình thấy thương và gọi lên thấy vui.</p>
    </div>
  );
}
