import { Paywall } from "@/modules/billing/components/paywall";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ELEMENT_NAMES } from "@/modules/lich/can-chi";
import { HOANG_OC, HOANG_OC_GOOD, KUA_NAMES, type FengShuiResult } from "../engine/bat-trach";
import { Compass } from "./compass";

const dirs = (r: FengShuiResult, ids: string[]) => r.stars.filter((s) => ids.includes(s.star.id)).sort((a, b) => a.star.rank - b.star.rank).map((s) => `${s.direction.name} (${s.star.name})`).join(", ");

export function FengShuiView({ r }: { r: FengShuiResult }) {
  const good = r.stars.filter((s) => s.star.good).sort((a, b) => a.star.rank - b.star.rank);
  const bad = r.stars.filter((s) => !s.star.good).sort((a, b) => a.star.rank - b.star.rank);
  const h = r.house;
  const layout: [string, string, string][] = [
    ["Cửa chính, cổng", dirs(r, ["sinh-khi", "thien-y", "dien-nien"]), "Ưu tiên Sinh Khí. Nếu không đổi được hướng nhà, có thể chỉnh hướng cổng hoặc hướng mở cửa."],
    ["Đầu giường, phòng ngủ", dirs(r, ["thien-y", "dien-nien"]), "Đầu giường quay về hướng này, phía sau là tường chắc."],
    ["Bàn làm việc", dirs(r, ["sinh-khi"]), "Hướng mặt khi ngồi làm việc."],
    ["Bàn học, đọc sách", dirs(r, ["phuc-vi"]), "Phục Vị gắn với sự tĩnh tâm, tập trung."],
    ["Bàn thờ", dirs(r, ["thien-y", "sinh-khi", "dien-nien"]), "Hướng bàn thờ nhìn ra, lưng tựa tường, ở nơi yên tĩnh."],
    ["Bếp", `Đặt ở khu ${dirs(r, ["tuyet-menh", "ngu-quy", "luc-sat"])}`, "“Tọa hung hướng cát”: bếp nằm ở khu hướng xấu, hướng bếp nhìn về một trong các hướng tốt ở trên."],
    ["Nhà vệ sinh, kho", `Khu ${dirs(r, ["tuyet-menh", "ngu-quy", "luc-sat", "hoa-hai"])}`, "Đặt phòng phụ ở khu hướng xấu để giữ các khu hướng tốt cho phòng chính."],
  ];

  return (
    <div className="mt-10 space-y-14">
      <section aria-labelledby="cung-phi" className="grid items-center gap-10 md:grid-cols-[minmax(0,22rem)_1fr]">
        <Compass stars={r.stars} center={r.kuaName} facing={h?.facing.id} label={`La bàn tám hướng cho cung ${r.kuaName}. Hướng tốt: ${good.map((g) => `${g.direction.name} ${g.star.name}`).join(", ")}.`} className="mx-auto" />
        <div>
          <h3 id="cung-phi" className="font-display text-3xl">Cung {r.kuaName}, {r.east ? "Đông tứ mệnh" : "Tây tứ mệnh"}</h3>
          <p className="mt-2 max-w-[60ch] text-soft">Cung phi (quái mệnh) của bạn là {r.kuaName}, hành {ELEMENT_NAMES[r.kuaElement]}. Người {r.east ? "Đông tứ mệnh hợp các hướng Bắc, Nam, Đông, Đông Nam" : "Tây tứ mệnh hợp các hướng Tây, Tây Bắc, Tây Nam, Đông Bắc"}.</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-medium text-moc">Bốn hướng tốt</h4>
              <ul className="mt-2 space-y-2">{good.map((s) => <li key={s.direction.id}><span className="text-ink">{s.direction.name}</span> <span className="text-gold-soft">{s.star.name}</span><span className="block text-sm text-soft">{s.star.meaning}</span></li>)}</ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-hoa">Bốn hướng kém</h4>
              <ul className="mt-2 space-y-2">{bad.map((s) => <li key={s.direction.id}><span className="text-ink">{s.direction.name}</span> <span className="text-soft">{s.star.name}</span><span className="block text-sm text-muted">{s.star.meaning}</span></li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <Paywall module="phong-thuy" data={{ person: r.person }} what="hướng nhà, cách bố trí, màu sắc và năm làm nhà">
      <div className="space-y-14">
      {h && (
        <section aria-labelledby="nha" className={cn("rounded-sm border p-5 sm:p-6", h.facingStar.good ? "border-moc/50 bg-moc/5" : "border-hoa/40 bg-hoa/5")}>
          <h3 id="nha" className="font-display text-3xl">Nhà hướng {h.facing.name}</h3>
          {h.degree && <p className="mt-1 text-sm text-muted">{h.degree.degree}° thuộc sơn {h.degree.mountain} ({h.degree.mountainRange[0]}°–{h.degree.mountainRange[1]}°), cung {h.facing.name}.</p>}
          {h.degree?.nearBoundary && <p className="mt-2 text-sm text-gold-soft">Số độ này nằm sát ranh giới hai cung. Nên đo lại vài lần ở các vị trí khác nhau, tránh xa đồ kim loại và thiết bị điện.</p>}
          <ul className="mt-4 max-w-[68ch] space-y-3 text-soft">
            <li><span className="text-ink">Hướng nhà gặp {h.facingStar.name}</span> ({h.facingStar.good ? "hướng tốt" : "hướng kém"} với tuổi bạn). {h.facingStar.meaning}</li>
            <li><span className="text-ink">Nhà tọa {h.sitting.name}</span>, tức trạch {KUA_NAMES[h.houseKua]}, thuộc {h.houseEast ? "Đông tứ trạch" : "Tây tứ trạch"}. {h.groupMatch ? "Cùng nhóm với mệnh của bạn: theo Bát Trạch là nhà hợp người." : "Khác nhóm với mệnh của bạn."}</li>
          </ul>
          {!h.facingStar.good && (
            <div className="mt-4 max-w-[68ch] text-soft">
              <p className="text-ink">Không cần vội sửa nhà. Những cách điều chỉnh thường dùng:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>Đổi hướng cổng hoặc hướng mở cửa chính sang một hướng tốt nếu được.</li>
                <li>Bố trí giường, bàn làm việc, bàn thờ theo hướng tốt của bạn (xem bảng bên dưới).</li>
                <li>Dùng khu vực các hướng kém cho bếp, nhà vệ sinh, kho.</li>
              </ul>
              <p className="mt-2 text-sm text-muted">Kim Tuyền Thanh không khuyên mua vật phẩm để “hóa giải”. Một ngôi nhà sáng, thoáng, an toàn quan trọng hơn mọi hướng.</p>
            </div>
          )}
        </section>
      )}

      <section aria-labelledby="bo-tri">
        <h3 id="bo-tri" className="font-display text-3xl">Gợi ý bố trí theo tuổi bạn</h3>
        <p className="mt-2 max-w-[68ch] text-soft">Khu vực tính từ tâm nhà. Các hướng xếp từ tốt nhất trở xuống.</p>
        <dl className="mt-5 grid max-w-4xl gap-x-8 gap-y-5 sm:grid-cols-[12rem_1fr]">
          {layout.map(([k, v, note]) => (
            <div key={k} className="contents">
              <dt className="text-ink">{k}</dt>
              <dd><span className="text-gold-soft">{v}</span><span className="block text-sm text-soft">{note}</span></dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm"><Link href="/phong-thuy/nguyen-tac" className="text-gold-soft underline-offset-4 hover:underline">Xem nguyên tắc bố trí chung cho từng phòng</Link></p>
      </section>

      <section aria-labelledby="mau">
        <h3 id="mau" className="font-display text-3xl">Màu sắc hợp mệnh {r.napAm.name}</h3>
        <p className="mt-2 max-w-[68ch] text-soft">Màu theo hành của mệnh nạp âm ({ELEMENT_NAMES[r.colors.element]}), cách dân gian hay dùng khi chọn sơn nhà, nội thất.</p>
        <dl className="mt-4 grid max-w-3xl gap-x-8 gap-y-3 sm:grid-cols-[12rem_1fr]">
          <dt className="text-ink">Màu bản mệnh</dt><dd className="text-soft">{r.colors.own}</dd>
          <dt className="text-ink">Màu tương sinh</dt><dd className="text-soft">{r.colors.support}</dd>
          <dt className="text-ink">Màu nên dùng ít</dt><dd className="text-soft">{r.colors.avoid}</dd>
        </dl>
        <p className="mt-3 max-w-[68ch] text-sm text-muted">Đây là gợi ý để tham khảo. Màu tường còn phụ thuộc ánh sáng, diện tích phòng và sở thích của cả nhà.</p>
      </section>

      <section aria-labelledby="nam-lam-nha">
        <h3 id="nam-lam-nha" className="font-display text-3xl">Năm làm nhà theo tục lệ</h3>
        <p className="mt-2 max-w-[68ch] text-soft">Theo tục lệ, người đứng tên làm nhà xét ba điều: Kim Lâu, Hoang Ốc và Tam Tai, tính theo tuổi mụ.</p>
        <div className="mt-5 overflow-x-auto" role="region" aria-label="Bảng năm làm nhà" tabIndex={0}>
          <table className="w-full min-w-[34rem] text-left">
            <thead><tr className="border-b border-gold/50 text-sm text-muted">{["Năm", "Tuổi mụ", "Kim Lâu", "Hoang Ốc", "Tam Tai", "Theo tục lệ"].map((x) => <th key={x} scope="col" className="py-2 pr-4 font-medium">{x}</th>)}</tr></thead>
            <tbody>
              {r.years.map((y) => {
                const ok = !y.kimLau && !y.tamTai && HOANG_OC_GOOD[y.hoangOc] !== false;
                return (
                  <tr key={y.year} className="border-b border-line/60">
                    <td className="py-2.5 pr-4 text-ink">{y.year} <span className="text-sm text-muted">{y.canChi}</span></td>
                    <td className="py-2.5 pr-4 text-soft">{y.tuoiMu}</td>
                    <td className={cn("py-2.5 pr-4", y.kimLau ? "text-hoa" : "text-soft")}>{y.kimLau ? "Phạm" : "Không"}</td>
                    <td className={cn("py-2.5 pr-4", y.hoangOc >= 0 && !HOANG_OC_GOOD[y.hoangOc] ? "text-hoa" : "text-soft")}>{y.hoangOc >= 0 ? HOANG_OC[y.hoangOc] : "—"}</td>
                    <td className={cn("py-2.5 pr-4", y.tamTai ? "text-hoa" : "text-soft")}>{y.tamTai ? "Phạm" : "Không"}</td>
                    <td className={cn("py-2.5 pr-4", ok ? "text-moc" : "text-muted")}>{ok ? "Năm đẹp" : "Nên cân nhắc"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-[68ch] text-sm text-muted">Khi năm định làm nhà không hợp tuổi, nhiều gia đình mượn tuổi một người thân hợp tuổi đứng ra làm lễ động thổ. Đây là tục lệ, không có cơ sở khoa học; tài chính, giấy phép, thời tiết và đội thợ đáng tin mới là những điều quyết định. <Link href="/phong-thuy/kien-thuc/tuoi-lam-nha" className="text-gold-soft underline-offset-4 hover:underline">Tìm hiểu thêm</Link></p>
      </section>

      </div>
      </Paywall>

      <p className="max-w-[68ch] text-sm text-muted">Phong thủy là hệ thống quan niệm truyền thống, chưa được khoa học chứng minh. Hãy dùng như một góc nhìn tham khảo khi thiết kế, và ưu tiên sự an toàn, ánh sáng, thông gió và nhu cầu thực tế của gia đình.</p>
    </div>
  );
}
