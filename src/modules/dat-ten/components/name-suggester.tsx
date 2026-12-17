"use client";

import { useRef, useState } from "react";
import { useSessionResult } from "@/lib/session-result";
import { Paywall } from "@/modules/billing/components/paywall";
import { PrefillNote, usePrefill } from "@/modules/ho-so/components/prefill-context";
import { DateInput, parseDmy } from "@/components/shared/date-input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES, napAmOf, yearStemBranch, type Element } from "@/modules/lich/can-chi";
import { MAX_YEAR, MIN_YEAR, solarToLunar } from "@/modules/lich/lunar";
import { TAGS, type Tag } from "../data/names";
import { preferredElements, suggestNames, type Suggestion } from "../engine/name";

const field = "h-10 w-full rounded-sm border border-line bg-deep/50 px-3 text-ink focus:border-gold focus:outline-none";
const TEXT: Record<Element, string> = { kim: "text-kim", moc: "text-moc", thuy: "text-thuy", hoa: "text-hoa", tho: "text-tho" };
const PAGE = 12;

interface Result { list: Suggestion[]; menh: { name: string; element: Element } | null; elements: Element[] }

const FREE_NAMES = 3;

function NameCard({ s }: { s: Suggestion }) {
  return (
    <li className="rounded-sm border border-line/70 bg-umber/50 p-4">
      <span className="block font-display text-2xl text-ink">{s.full}</span>
      <span className="mt-1 block text-sm text-soft">
        {s.middle.han && <><span className="font-display text-gold-soft" lang="zh-Hant">{s.middle.han}</span> {s.middle.meaning}{s.middle.element && <span className={cn("text-xs", TEXT[s.middle.element])}> · {ELEMENT_NAMES[s.middle.element]}</span>}<br /></>}
        <span className="font-display text-gold-soft" lang="zh-Hant">{s.given.han}</span> {s.given.meaning}{s.given.element && <span className={cn("text-xs", TEXT[s.given.element])}> · {ELEMENT_NAMES[s.given.element]}</span>}
      </span>
      {s.reasons.length > 0 && <ul className="mt-2 space-y-0.5 text-xs text-muted">{s.reasons.filter((r) => !r.startsWith("Ý nghĩa")).map((r) => <li key={r}>{r}</li>)}</ul>}
    </li>
  );
}

export function NameSuggester() {
  const pre = usePrefill();
  const [surname, setSurname] = useState(pre?.surname ?? "");
  const [gender, setGender] = useState<"nam" | "nu">(pre?.gender ?? "nu");
  const [date, setDate] = useState(pre?.date ?? "");
  const [tags, setTags] = useState<Tag[]>([]);
  const [middle, setMiddle] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useSessionResult<Result>("dat-ten-goi-y");
  const [shown, setShown] = useState(PAGE);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const toggle = (t: Tag) => setTags(tags.includes(t) ? tags.filter((x) => x !== t) : tags.length < 3 ? [...tags, t] : tags);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const s = surname.trim();
    if (!s) return setError("Hãy nhập họ của bé.");
    if (!/^[a-zA-ZÀ-ỹđĐ]+(\s[a-zA-ZÀ-ỹđĐ]+)?$/u.test(s)) return setError("Họ chỉ gồm chữ cái, tối đa hai chữ (ví dụ Nguyễn, hoặc Tôn Nữ).");
    if (middle.trim() && !/^[a-zA-ZÀ-ỹđĐ]+$/u.test(middle.trim())) return setError("Chữ đệm cần là một chữ, chỉ gồm chữ cái.");
    let menh: Result["menh"] = null;
    if (date.trim()) {
      const birth = parseDmy(date);
      if (!birth) return setError("Ngày sinh chưa đúng. Nhập theo dạng ngày/tháng/năm, ví dụ 20/05/2026.");
      if (birth.year < MIN_YEAR || birth.year > MAX_YEAR - 1) return setError(`Năm sinh cần trong khoảng ${MIN_YEAR}–${MAX_YEAR - 1}.`);
      menh = napAmOf(yearStemBranch(solarToLunar(birth).year));
    }
    setError("");
    const elements = menh ? preferredElements(menh.element) : [];
    const list = suggestNames({ surname: s, gender, tags, elements, middle });
    if (list.length === 0) return setError("Chưa tìm được tên khớp. Thử bỏ bớt ý nghĩa mong muốn hoặc để trống chữ đệm.");
    setResult({ list, menh, elements });
    setShown(PAGE);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  return (
    <div className="space-y-12">
      <form onSubmit={submit} noValidate className="space-y-8">
        <PrefillNote prefill={pre} />
        <div className="grid max-w-3xl gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="gy-ho" className="mb-2 block text-sm font-medium text-soft">Họ của bé</label>
            <input id="gy-ho" type="text" autoComplete="off" placeholder="Nguyễn" maxLength={20} value={surname} onChange={(e) => setSurname(e.target.value)} className={field} />
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-soft">Bé là</legend>
            <div className="flex rounded-sm border border-line bg-deep/50 p-1">
              {(["nu", "nam"] as const).map((g) => (
                <label key={g} className="relative flex-1 cursor-pointer">
                  <input type="radio" name="gy-gender" value={g} checked={gender === g} onChange={() => setGender(g)} className="peer sr-only" />
                  <span className="flex h-8 items-center justify-center rounded-sm text-sm text-soft peer-checked:bg-gold peer-checked:font-medium peer-checked:text-deep peer-focus-visible:outline-2 peer-focus-visible:outline-gold-soft">{g === "nam" ? "Bé trai" : "Bé gái"}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <label htmlFor="gy-date" className="mb-2 block text-sm font-medium text-soft">Ngày sinh (dự kiến)</label>
            <DateInput id="gy-date" value={date} onChange={setDate} className={field} aria-describedby="gy-date-hint" />
            <p id="gy-date-hint" className="mt-1 text-xs text-muted">Không bắt buộc; để ưu tiên chữ hợp mệnh.</p>
          </div>
        </div>
        <fieldset>
          <legend className="mb-3 font-display text-2xl">Gia đình mong con… <span className="font-sans text-sm text-muted">(chọn tối đa 3)</span></legend>
          <div className="flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <label key={t.id} className="cursor-pointer">
                <input type="checkbox" checked={tags.includes(t.id)} onChange={() => toggle(t.id)} className="peer sr-only" />
                <span className="inline-block rounded-sm border border-line px-3 py-1.5 text-sm text-soft peer-checked:border-gold peer-checked:bg-gold peer-checked:text-deep peer-focus-visible:outline-2 peer-focus-visible:outline-gold-soft">{t.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="max-w-xs">
          <label htmlFor="gy-dem" className="mb-2 block text-sm font-medium text-soft">Chữ đệm đã chọn (không bắt buộc)</label>
          <input id="gy-dem" type="text" autoComplete="off" placeholder="Ví dụ: Gia, Minh, Ngọc" maxLength={10} value={middle} onChange={(e) => setMiddle(e.target.value)} className={field} />
        </div>
        {error && <p role="alert" className="text-hoa">{error}</p>}
        <div className="space-y-2">
          <Button type="submit" size="lg">Gợi ý tên</Button>
          <p className="text-sm text-muted">Gợi ý được lọc từ từ điển của Kim Tuyền Thanh ngay trên máy bạn, không gửi đi đâu.</p>
        </div>
      </form>

      {result && (
        <section aria-labelledby="gy-kq" className="space-y-6 border-t border-gold/40 pt-10">
          <h2 id="gy-kq" ref={headingRef} tabIndex={-1} className="text-4xl focus:outline-none">{result.list.length} gợi ý</h2>
          <p className="max-w-[68ch] text-soft">
            {result.menh ? <>Bé mệnh {result.menh.name}: ưu tiên chữ hành {result.elements.map((e) => ELEMENT_NAMES[e]).join(" và ")}. </> : null}
            Xếp theo ý nghĩa gia đình chọn, sau đó đến hành và âm điệu. Mỗi tên chính xuất hiện tối đa hai lần, mỗi chữ đệm tối đa ba lần.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {result.list.slice(0, FREE_NAMES).map((s) => <NameCard key={s.full} s={s} />)}
          </ul>
          {result.list.length > FREE_NAMES && (
            <Paywall module="dat-ten-goi-y" data={result.list.map((x) => x.full)} what={`${result.list.length - FREE_NAMES} gợi ý còn lại`}>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {result.list.slice(FREE_NAMES, shown).map((s) => <NameCard key={s.full} s={s} />)}
              </ul>
              {shown < result.list.length && <Button type="button" variant="outline" onClick={() => setShown(shown + PAGE)}>Xem thêm gợi ý</Button>}
            </Paywall>
          )}
          <p className="max-w-[68ch] text-sm text-muted">Trước khi chọn, hãy đọc to cả họ tên vài lần, thử gọi tên ở nhà, và hỏi ý kiến ông bà để tránh trùng tên người lớn trong họ (tục kiêng húy).</p>
        </section>
      )}
    </div>
  );
}
