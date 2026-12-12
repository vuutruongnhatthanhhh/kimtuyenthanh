import Link from "next/link";
import { Page } from "@/components/shared/page";
import { pageMeta } from "@/config/site";
import { BRANCHES, ELEMENT_NAMES, STEMS, napAmOf, yearStemBranch } from "@/modules/lich/can-chi";
import { KUA_NAMES, isEastGroup, kuaNumber } from "@/modules/phong-thuy/engine/bat-trach";

export const metadata = pageMeta("Tra cung mệnh theo năm sinh", "Bảng tra cung phi Bát Trạch cho nam và nữ, Đông hay Tây tứ mệnh, can chi và mệnh nạp âm theo năm sinh từ 1940 đến 2030.", "/phong-thuy/cung-menh");

const YEARS = Array.from({ length: 91 }, (_, i) => 1940 + i);

export default function KuaTablePage() {
  return (
    <Page title="Tra cung mệnh theo năm sinh" lead="Năm sinh tính theo âm lịch: người sinh trước Tết thuộc năm trước.">
      <p className="max-w-[68ch] text-soft">Cung phi dùng để xem hướng nhà theo Bát Trạch, khác nhau giữa nam và nữ. Mệnh nạp âm dùng khi chọn màu sắc, giống nhau cho cả hai. Muốn chắc chắn về năm âm lịch, hãy dùng <Link href="/phong-thuy/xem-huong" className="text-gold-soft underline-offset-4 hover:underline">công cụ xem hướng</Link> với ngày sinh đầy đủ.</p>
      <div className="mt-8 overflow-x-auto" role="region" aria-label="Bảng cung mệnh theo năm" tabIndex={0}>
        <table className="w-full min-w-[36rem] text-left">
          <thead>
            <tr className="border-b border-gold/50 text-sm text-muted">
              {["Năm", "Can chi", "Mệnh nạp âm", "Cung nam", "Cung nữ"].map((h) => <th key={h} scope="col" className="py-2 pr-4 font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {YEARS.map((y) => {
              const sb = yearStemBranch(y), na = napAmOf(sb), m = kuaNumber(y, "nam"), f = kuaNumber(y, "nu");
              return (
                <tr key={y} className="border-b border-line/60">
                  <th scope="row" className="py-2 pr-4 font-normal text-ink">{y}</th>
                  <td className="py-2 pr-4 text-soft">{STEMS[sb.stem]} {BRANCHES[sb.branch]}</td>
                  <td className="py-2 pr-4 text-soft">{na.name} <span className="text-muted">({ELEMENT_NAMES[na.element]})</span></td>
                  <td className="py-2 pr-4 text-soft">{KUA_NAMES[m]} <span className="text-xs text-muted">{isEastGroup(m) ? "Đông" : "Tây"}</span></td>
                  <td className="py-2 pr-4 text-soft">{KUA_NAMES[f]} <span className="text-xs text-muted">{isEastGroup(f) ? "Đông" : "Tây"}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Page>
  );
}
