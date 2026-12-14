"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { NAME_WORDS, TAGS, type Tag } from "../data/names";
import { toAscii } from "../engine/name";

const TEXT: Record<Element, string> = { kim: "text-kim", moc: "text-moc", thuy: "text-thuy", hoa: "text-hoa", tho: "text-tho" };
const ELEMENTS: Element[] = ["kim", "moc", "thuy", "hoa", "tho"];
const GENDER = { nam: "Thường cho nam", nu: "Thường cho nữ", "ca-hai": "Nam và nữ" } as const;
const ROLE = { ten: "Tên", dem: "Chữ đệm", "ca-hai": "Tên hoặc đệm" } as const;
const field = "h-10 rounded-sm border border-line bg-deep/50 px-3 text-ink focus:border-gold focus:outline-none";

export function NameDictionary() {
  const [q, setQ] = useState("");
  const [gender, setGender] = useState<"" | "nam" | "nu">("");
  const [element, setElement] = useState<"" | Element>("");
  const [tag, setTag] = useState<"" | Tag>("");

  const list = useMemo(() => {
    const k = toAscii(q.trim()).toLowerCase();
    return NAME_WORDS.filter((w) =>
      (!k || toAscii(w.word).toLowerCase().startsWith(k) || toAscii(w.meaning).toLowerCase().includes(k)) &&
      (!gender || w.gender === gender || w.gender === "ca-hai") &&
      (!element || w.element === element) &&
      (!tag || w.tags.includes(tag)),
    ).sort((a, b) => a.word.localeCompare(b.word, "vi"));
  }, [q, gender, element, tag]);

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label htmlFor="td-q" className="mb-1 block text-sm text-soft">Tìm chữ hoặc nghĩa</label>
          <input id="td-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ví dụ: an, sông, hoa" className={cn(field, "w-full")} />
        </div>
        <div>
          <label htmlFor="td-g" className="mb-1 block text-sm text-soft">Giới tính</label>
          <select id="td-g" value={gender} onChange={(e) => setGender(e.target.value as "" | "nam" | "nu")} className={cn(field, "w-full")}>
            <option value="">Tất cả</option><option value="nam">Bé trai</option><option value="nu">Bé gái</option>
          </select>
        </div>
        <div>
          <label htmlFor="td-e" className="mb-1 block text-sm text-soft">Hành</label>
          <select id="td-e" value={element} onChange={(e) => setElement(e.target.value as "" | Element)} className={cn(field, "w-full")}>
            <option value="">Tất cả</option>{ELEMENTS.map((e) => <option key={e} value={e}>{ELEMENT_NAMES[e]}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="td-t" className="mb-1 block text-sm text-soft">Ý nghĩa</label>
          <select id="td-t" value={tag} onChange={(e) => setTag(e.target.value as "" | Tag)} className={cn(field, "w-full")}>
            <option value="">Tất cả</option>{TAGS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted" aria-live="polite">{list.length} chữ</p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((w) => (
          <li key={w.word + w.han} className="rounded-sm border border-line/70 bg-umber/50 p-4">
            <span className="flex items-baseline justify-between gap-3">
              <span className="font-display text-2xl text-ink">{w.word}</span>
              <span className="font-display text-2xl text-gold-soft" lang="zh-Hant">{w.han}</span>
            </span>
            <span className="block text-sm text-soft">{w.meaning}</span>
            <span className="mt-2 block text-xs text-muted">
              {GENDER[w.gender]} · {ROLE[w.role]}
              {w.element ? <> · <span className={TEXT[w.element]}>{ELEMENT_NAMES[w.element]}</span></> : " · Chưa rõ hành"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
