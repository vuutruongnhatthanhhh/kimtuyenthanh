"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useState, useTransition, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useBazi } from "@/modules/bat-tu/components/bazi-context";
import { createBazi } from "@/modules/bat-tu/services/actions";
import { useAstro } from "@/modules/chiem-tinh/components/astro-context";
import { computeNatal } from "@/modules/chiem-tinh/engine/chart";
import { useNumerology } from "@/modules/than-so-hoc/components/numerology-context";
import { computeNumerology } from "@/modules/than-so-hoc/engine/compute";
import { useCompat } from "@/modules/tinh-duyen/components/compat-context";
import { createCompatibility } from "@/modules/tinh-duyen/services/actions";
import { useReading } from "@/modules/tu-vi/components/reading-context";
import { readingFromProfile } from "@/modules/tu-vi/services/actions";
import { dmy, relationshipLabel, toBirthInput, type Profile } from "../domain/profile";
import { useSetPrefill, type Prefill } from "./prefill-context";

/** Tải trước các trang đích để bấm là chuyển ngay. */
const TARGETS = ["/tu-vi/ket-qua", "/bat-tu/ket-qua", "/than-so-hoc/ket-qua", "/chiem-tinh/ket-qua", "/tinh-duyen/ket-qua", "/tra-cuu", "/dat-ten/phan-tich", "/dat-ten/goi-y", "/phong-thuy/xem-huong", "/phong-thuy-van-phong/ban-lam-viec", "/sim-so/xem-sim", "/bien-so-xe/xem-bien", "/lich-van-nien/ngay-tot"];

const OFFLINE = "Không kết nối được máy chủ. Kiểm tra mạng rồi thử lại.";

function Card({ title, text, children }: { title: string; text: ReactNode; children: ReactNode }) {
  return (
    <li className="flex flex-col gap-4 rounded-sm border border-line/70 bg-umber/40 p-5">
      <div className="flex-1">
        <h3 className="font-display text-xl">{title}</h3>
        <p className="mt-1 text-sm text-soft">{text}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </li>
  );
}

const person = (p: Profile) => ({ name: p.name, gender: p.gender, ...p.solar, hour: p.hour });

/** Các công cụ dùng được với một hồ sơ. Kết quả chỉ nằm trong bộ nhớ của tab, không đưa ngày sinh vào URL. */
export function ProfileTools({ profile, others, lunarYear }: { profile: Profile; others: Profile[]; lunarYear: number }) {
  const router = useRouter();
  const uid = useId();
  const [pending, start] = useTransition();
  const [busy, setBusy] = useState<string>();
  const [error, setError] = useState<{ key: string; text: string }>();
  const [partnerId, setPartnerId] = useState(others[0]?.id ?? "");
  const { setReading } = useReading();
  const { setChart: setBazi } = useBazi();
  const { setChart: setNumerology } = useNumerology();
  const { setChart: setAstro } = useAstro();
  const { setResult: setCompat } = useCompat();
  const setPrefill = useSetPrefill();
  useEffect(() => {
    for (const href of TARGETS) router.prefetch(href);
  }, [router]);

  const run = (key: string, job: () => Promise<string | null>) => {
    setError(undefined);
    setBusy(key);
    start(async () => {
      const failed = await job().catch(() => OFFLINE);
      if (failed) setError({ key, text: failed });
      setBusy(undefined);
    });
  };
  const errorFor = (key: string) => (error?.key === key ? <p role="alert" className="w-full text-sm text-danger">{error.text}</p> : null);
  const label = (key: string, idle: string) => (pending && busy === key ? "Đang lập…" : idle);

  const openTuVi = () =>
    run("tu-vi", async () => {
      const r = await readingFromProfile(profile.id);
      if (!r.ok) return r.error;
      setReading(r.reading);
      router.push("/tu-vi/ket-qua");
      return null;
    });
  const openBazi = () =>
    run("bat-tu", async () => {
      const r = await createBazi(toBirthInput(profile));
      if (!r.ok) return r.error;
      setBazi(r.chart);
      router.push("/bat-tu/ket-qua");
      return null;
    });
  const openNumerology = () => {
    setNumerology(computeNumerology({ fullName: profile.name, ...profile.solar }));
    router.push("/than-so-hoc/ket-qua");
  };
  const openAstro = () => {
    try {
      setAstro(computeNatal({ name: profile.name, ...profile.solar, hour: profile.hour, minute: profile.hour === undefined ? undefined : profile.minute, placeId: profile.placeId }));
      router.push("/chiem-tinh/ket-qua");
    } catch {
      setError({ key: "chiem-tinh", text: "Chưa lập được bản đồ từ dữ liệu này." });
    }
  };
  const openCompat = () =>
    run("tinh-duyen", async () => {
      const partner = others.find((o) => o.id === partnerId);
      if (!partner) return "Chọn người thứ hai.";
      const r = await createCompatibility({ a: person(profile), b: person(partner) });
      if (!r.ok) return r.error;
      setCompat(r.result);
      router.push("/tinh-duyen/ket-qua");
      return null;
    });
  const openWith = (href: string) => {
    const prefill: Prefill = { name: profile.name, gender: profile.gender, date: dmy(profile.solar), lunarYear, surname: profile.name.trim().split(/\s+/)[0] ?? "" };
    setPrefill(prefill);
    router.push(href);
  };

  const noHour = profile.hour === undefined;
  return (
    <div className="space-y-10">
      <section aria-labelledby={`${uid}-a`}>
        <h2 id={`${uid}-a`} className="text-2xl">Lá số và bản đồ</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          <Card title="Tử Vi" text={noHour ? "Chưa có giờ sinh nên chỉ xem được phần theo ngày. Thêm giờ sinh ở mục Sửa để có lá số đầy đủ." : "Lá số 12 cung và báo cáo tham khảo."}>
            <Button size="sm" onClick={openTuVi} disabled={pending}>{label("tu-vi", "Lập lá số Tử Vi")}</Button>
            {errorFor("tu-vi")}
          </Card>
          <Card title="Bát Tự" text={noHour ? "Ba trụ năm, tháng, ngày (chưa có giờ sinh)." : "Tứ trụ năm, tháng, ngày, giờ và ngũ hành."}>
            <Button size="sm" onClick={openBazi} disabled={pending}>{label("bat-tu", "Lập Bát Tự")}</Button>
            {errorFor("bat-tu")}
          </Card>
          <Card title="Thần số học" text="Con số chủ đạo, các con số từ họ tên và biểu đồ ngày sinh.">
            <Button size="sm" onClick={openNumerology}>Xem các con số</Button>
          </Card>
          <Card title="Chiêm tinh" text={noHour ? "Mặt Trời và các hành tinh. Có giờ và nơi sinh mới tính được cung mọc." : profile.placeId ? "Bản đồ sao với cung mọc và 12 nhà." : "Mặt Trời và các hành tinh. Chưa có nơi sinh nên chưa tính cung mọc và các nhà."}>
            <Button size="sm" onClick={openAstro}>Lập bản đồ sao</Button>
            {errorFor("chiem-tinh")}
          </Card>
        </ul>
      </section>

      <section aria-labelledby={`${uid}-b`}>
        <h2 id={`${uid}-b`} className="text-2xl">Tình duyên</h2>
        {others.length === 0 ? (
          <p className="mt-3 text-soft">Thêm hồ sơ của người còn lại để xem hợp tuổi giữa hai người.</p>
        ) : (
          <div className="mt-4 flex flex-wrap items-end gap-3">
            <div>
              <label htmlFor={`${uid}-partner`} className="mb-1.5 block text-sm font-medium text-soft">Xem cùng với</label>
              <select id={`${uid}-partner`} value={partnerId} onChange={(e) => setPartnerId(e.target.value)} className="h-10 min-w-56 rounded-sm border border-line bg-deep/50 px-3 text-ink [&>option]:bg-umber">
                {others.map((o) => <option key={o.id} value={o.id}>{o.name}{relationshipLabel(o.relationship) ? ` (${relationshipLabel(o.relationship)})` : ""}</option>)}
              </select>
            </div>
            <Button size="sm" onClick={openCompat} disabled={pending}>{label("tinh-duyen", "Xem tình duyên")}</Button>
            {errorFor("tinh-duyen")}
          </div>
        )}
      </section>

      <section aria-labelledby={`${uid}-c`}>
        <h2 id={`${uid}-c`} className="text-2xl">Phong thủy và tiện ích</h2>
        <p className="mt-2 text-sm text-muted">Mở công cụ với ngày sinh và giới tính đã điền sẵn, bạn chỉ cần nhập thêm phần còn lại (hướng nhà, số điện thoại, biển số…).</p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card title="Ngũ hành và cung mệnh" text="Ngày âm dương, can chi năm, tháng, ngày sinh và mệnh nạp âm."><Button size="sm" variant="outline" onClick={() => openWith("/tra-cuu")}>Xem chi tiết</Button></Card>
          <Card title="Phân tích tên" text="Âm điệu, ngũ hành của từng chữ so với mệnh, và con số của tên."><Button size="sm" variant="outline" onClick={() => openWith("/dat-ten/phan-tich")}>Phân tích tên</Button></Card>
          <Card title="Phong thủy nhà cửa" text="Cung phi, hướng tốt xấu và hướng nhà."><Button size="sm" variant="outline" onClick={() => openWith("/phong-thuy/xem-huong")}>Xem hướng nhà</Button></Card>
          <Card title="Bàn làm việc" text="Hướng ngồi và cách bố trí bàn làm việc."><Button size="sm" variant="outline" onClick={() => openWith("/phong-thuy-van-phong/ban-lam-viec")}>Xem bàn làm việc</Button></Card>
          <Card title="Sim số" text="Đối chiếu số điện thoại với mệnh."><Button size="sm" variant="outline" onClick={() => openWith("/sim-so/xem-sim")}>Xem sim</Button></Card>
          <Card title="Biển số xe" text="Đối chiếu biển số với mệnh."><Button size="sm" variant="outline" onClick={() => openWith("/bien-so-xe/xem-bien")}>Xem biển số</Button></Card>
          <Card title="Chọn ngày tốt" text="Lọc ngày theo việc, bỏ ngày xung tuổi."><Button size="sm" variant="outline" onClick={() => openWith("/lich-van-nien/ngay-tot")}>Chọn ngày</Button></Card>
          {profile.relationship === "con" && (
            <Card title="Gợi ý tên cho con" text="Gợi ý tên theo họ, giới tính và ngày sinh của con."><Button size="sm" variant="outline" onClick={() => openWith("/dat-ten/goi-y")}>Gợi ý tên</Button></Card>
          )}
        </ul>
      </section>
    </div>
  );
}
