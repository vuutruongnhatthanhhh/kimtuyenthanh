import Link from "next/link";
import { Page } from "@/components/shared/page";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/config/site";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES, type Element } from "@/modules/lich/can-chi";
import { CAR_COLORS } from "@/modules/bien-so-xe/data/plates";
import { carColorsFor } from "@/modules/bien-so-xe/engine/plate";

export const metadata = pageMeta("Màu xe hợp mệnh", "Màu xe hợp mệnh Kim, Mộc, Thủy, Hỏa, Thổ theo ngũ hành: màu bản mệnh, màu tương sinh và màu nên hạn chế, kèm những điều thực tế khi chọn màu xe.", "/bien-so-xe/mau-xe");

const ELEMENTS: Element[] = ["kim", "moc", "thuy", "hoa", "tho"];
const TONE: Record<Element, string> = { kim: "text-kim", moc: "text-moc", thuy: "text-thuy", hoa: "text-hoa", tho: "text-tho" };
const REL = { "ban-menh": "Bản mệnh", "tuong-sinh": "Tương sinh", "nen-tranh": "Nên hạn chế" } as const;

export default function CarColorPage() {
  return (
    <Page title="Màu xe hợp mệnh" lead="Theo ngũ hành, màu của hành bản mệnh và hành sinh ra mệnh được xem là hợp. Chưa biết mệnh của mình? Nhập ngày sinh ở công cụ xem biển số.">
      <div className="space-y-6">
        {ELEMENTS.map((e) => (
          <section key={e} aria-labelledby={`menh-${e}`} className="rounded-sm border border-line/70 bg-umber/40 p-5">
            <h2 id={`menh-${e}`} className={cn("text-3xl", TONE[e])}>Mệnh {ELEMENT_NAMES[e]}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {carColorsFor(e).map((c) => (
                <li key={c.relation}>
                  <span className={cn("block text-xs", c.relation === "nen-tranh" ? "text-hoa" : "text-moc")}>{REL[c.relation]} · {ELEMENT_NAMES[c.element]}</span>
                  <span className="mt-2 flex gap-1.5" aria-hidden="true">{CAR_COLORS[c.element].swatches.map((s) => <span key={s} className="size-7 rounded-full border border-line" style={{ background: s }} />)}</span>
                  <span className="mt-1 block text-sm text-soft">{CAR_COLORS[c.element].names}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-8 max-w-[68ch] text-soft">Màu xe là quan niệm để tham khảo. Màu sáng dễ nhận ra trên đường và ít hấp nhiệt; màu phổ biến dễ bán lại. Nếu bạn thích một màu khác, cứ chọn màu mình thích.</p>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <Button asChild><Link href="/bien-so-xe/xem-bien">Xem mệnh và biển số của bạn</Link></Button>
        <Link href="/bien-so-xe/kien-thuc/mau-xe-hop-menh" className="text-soft underline-offset-4 hover:text-gold-soft hover:underline">Đọc thêm về màu xe</Link>
      </div>
    </Page>
  );
}
