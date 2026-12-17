import { Paywall } from "@/modules/billing/components/paywall";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES } from "@/modules/lich/can-chi";
import { Compass } from "@/modules/phong-thuy/components/compass";
import type { Check } from "../data/checks";
import type { Plant } from "../data/plants";
import type { DeskResult } from "../engine/desk";

function PlantList({ plants }: { plants: Plant[] }) {
  return (
    <ul className="mt-3 grid gap-3 sm:grid-cols-2">
      {plants.map((p) => (
        <li key={p.id} className="rounded-sm border border-line/70 bg-umber/50 p-3">
          <span className="block font-display text-lg text-ink">{p.name}</span>
          <span className="block text-xs text-muted">{p.why} · {p.light}</span>
          {p.caution && <span className="mt-1 block text-xs text-soft">Lưu ý: {p.caution}</span>}
        </li>
      ))}
    </ul>
  );
}

export function DeskView({ r, review }: { r: DeskResult; review: { ok: Check[]; fix: Check[]; answered: number } }) {
  const b = r.base, h = b.house;
  const e = b.napAm.element;
  return (
    <div className="mt-10 space-y-14">
      <section aria-labelledby="huong-ngoi" className="grid items-start gap-10 md:grid-cols-[minmax(0,20rem)_1fr]">
        <Compass stars={b.stars} center={b.kuaName} facing={h?.facing.id} label={`La bàn tám hướng cho cung ${b.kuaName}. Hướng tốt: ${r.ranked.map((s) => `${s.direction.name} ${s.star.name}`).join(", ")}.`} className="mx-auto" />
        <div>
          <h3 id="huong-ngoi" className="font-display text-3xl">Hướng nên nhìn khi ngồi</h3>
          <p className="mt-2 max-w-[60ch] text-soft">Cung {b.kuaName}, {b.east ? "Đông tứ mệnh" : "Tây tứ mệnh"}. Xếp theo mục tiêu “{r.goal.name.toLowerCase()}”:</p>
          <ol className="mt-4 space-y-3">
            {r.ranked.map((s, i) => (
              <li key={s.direction.id} className="grid grid-cols-[2rem_1fr] gap-2">
                <span className={cn("font-display text-2xl", i === 0 ? "text-gold" : "text-muted")}>{i + 1}</span>
                <span><span className="text-ink">{s.direction.name}</span> <span className="text-gold-soft">{s.star.name}</span><span className="block text-sm text-soft">{s.star.meaning}</span></span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">Hướng ngồi là hướng mặt bạn nhìn khi ngồi vào bàn. Nên tránh {b.stars.filter((s) => !s.star.good).map((s) => s.direction.name).join(", ")}.</p>
        </div>
      </section>

      <Paywall module="van-phong" data={{ person: r.base.person, goal: r.goal.id }} what="cách bố trí chỗ ngồi, màu sắc và cây hợp mệnh">
      <div className="space-y-14">
      {h && (
        <section aria-labelledby="dang-ngoi" className={cn("rounded-sm border p-5 sm:p-6", h.facingStar.good ? "border-moc/50 bg-moc/5" : "border-hoa/40 bg-hoa/5")}>
          <h3 id="dang-ngoi" className="font-display text-3xl">Bạn đang ngồi nhìn về {h.facing.name}</h3>
          {h.degree && <p className="mt-1 text-sm text-muted">{h.degree.degree}°, sơn {h.degree.mountain}.{h.degree.nearBoundary ? " Số độ sát ranh giới hai cung, nên đo lại." : ""}</p>}
          <p className="mt-3 max-w-[68ch] text-soft"><span className="text-ink">Hướng này gặp {h.facingStar.name}</span> ({h.facingStar.good ? "hướng tốt" : "hướng kém"} với tuổi bạn). {h.facingStar.meaning}</p>
          {!h.facingStar.good && <p className="mt-2 max-w-[68ch] text-soft">Nếu xoay được bàn, thử hướng {r.ranked[0].direction.name} ({r.ranked[0].star.name}). Nếu không, đừng lo: giữ chỗ dựa sau lưng, thấy được cửa và bàn gọn gàng quan trọng hơn.</p>}
        </section>
      )}

      {review.answered > 0 && (
        <section aria-labelledby="cho-ngoi">
          <h3 id="cho-ngoi" className="font-display text-3xl">Chỗ ngồi của bạn</h3>
          <p className="mt-2 text-soft">Từ {review.answered} câu bạn trả lời.</p>
          {review.fix.length > 0 && (
            <>
              <h4 className="mt-5 text-sm font-medium text-hoa">Có thể điều chỉnh</h4>
              <ul className="mt-2 max-w-[68ch] space-y-4">
                {review.fix.map((c) => (
                  <li key={c.id}>
                    <p className="text-ink">{c.question}</p>
                    <p className="text-sm text-gold-soft">Quan niệm: <span className="text-soft">{c.belief}</span></p>
                    <p className="text-sm text-moc">Nên làm: <span className="text-soft">{c.fix}</span></p>
                  </li>
                ))}
              </ul>
            </>
          )}
          {review.ok.length > 0 && (
            <>
              <h4 className="mt-6 text-sm font-medium text-moc">Đang ổn</h4>
              <ul className="mt-2 flex flex-wrap gap-2">{review.ok.map((c) => <li key={c.id} className="rounded-sm border border-moc/40 px-3 py-1 text-sm text-soft">{c.good}</li>)}</ul>
            </>
          )}
        </section>
      )}

      <section aria-labelledby="mau-cay">
        <h3 id="mau-cay" className="font-display text-3xl">Màu sắc và cây hợp mệnh {b.napAm.name}</h3>
        <p className="mt-2 max-w-[68ch] text-soft">Theo hành của mệnh nạp âm ({ELEMENT_NAMES[e]}). Dùng cho đồ trên bàn, sổ tay, ốp điện thoại, chậu cây.</p>
        <dl className="mt-4 grid max-w-3xl gap-x-8 gap-y-2 sm:grid-cols-[12rem_1fr]">
          <dt className="text-ink">Màu bản mệnh</dt><dd className="text-soft">{b.colors.own}</dd>
          <dt className="text-ink">Màu tương sinh</dt><dd className="text-soft">{b.colors.support}</dd>
          <dt className="text-ink">Màu nên dùng ít</dt><dd className="text-soft">{b.colors.avoid}</dd>
        </dl>
        <h4 className="mt-6 text-sm font-medium text-moc">Cây hợp mệnh</h4>
        <PlantList plants={r.plants.fit} />
        {r.plants.careful.length > 0 && <p className="mt-4 max-w-[68ch] text-sm text-muted">Theo quan niệm, các cây chỉ mang hành {ELEMENT_NAMES[r.plants.careful[0].elements[0]]} (khắc mệnh bạn) như {r.plants.careful.map((p) => p.name.toLowerCase()).join(", ")} nên cân nhắc. Nếu bạn thích chúng, đặt cạnh một chậu màu hợp mệnh.</p>}
        <p className="mt-3 text-sm"><Link href="/phong-thuy-van-phong/cay-hop-menh" className="text-gold-soft underline-offset-4 hover:underline">Xem bảng đầy đủ các loại cây văn phòng</Link></p>
      </section>

      </div>
      </Paywall>

      <p className="max-w-[68ch] text-sm text-muted">Phong thủy là quan niệm truyền thống, chưa được khoa học chứng minh. Một chỗ ngồi đủ sáng, yên tĩnh, có chỗ dựa và gọn gàng mới là điều giúp bạn làm việc tốt.</p>
    </div>
  );
}
