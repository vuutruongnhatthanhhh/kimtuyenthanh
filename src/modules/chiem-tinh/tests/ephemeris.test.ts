import { describe, expect, it } from "vitest";
import { newMoon, solarLongitude, toJdn } from "@/modules/lich/astronomy";
import { angles, localSiderealTime, longitude, moonLongitude, norm360, obliquity, speed } from "../engine/ephemeris";

const jd = (y: number, m: number, d: number, h = 0, min = 0) => toJdn(y, m, d) - 0.5 + (h + min / 60) / 24;
const diff = (a: number, b: number) => Math.abs(norm360(a - b + 180) - 180);

describe("Mặt Trăng", () => {
  it("trùng kinh độ Mặt Trời tại mọi lần trăng mới 1900–2100 (sai dưới 0,05°)", () => {
    let worst = 0;
    for (let k = -1236; k <= 1236; k += 7) worst = Math.max(worst, diff(moonLongitude(newMoon(k)), solarLongitude(newMoon(k))));
    expect(worst).toBeLessThan(0.05);
  });
});

describe("hành tinh", () => {
  // Thời điểm vào cung (UTC) theo lịch thiên văn công bố rộng rãi.
  const INGRESS: [string, Parameters<typeof longitude>[0], number, number, number, number, number, number][] = [
    ["Sao Mộc vào Bạch Dương", "jupiter", 2022, 12, 20, 14, 32, 0],
    ["Sao Thổ vào Song Ngư", "saturn", 2023, 3, 7, 13, 35, 330],
    ["Sao Diêm Vương vào Bảo Bình", "pluto", 2023, 3, 23, 12, 13, 300],
    ["Sao Thiên Vương vào Kim Ngưu", "uranus", 2018, 5, 15, 15, 16, 30],
    ["Sao Hải Vương vào Song Ngư", "neptune", 2011, 4, 4, 13, 0, 330],
    ["Sao Hỏa vào Song Tử", "mars", 2022, 8, 20, 7, 55, 60],
    ["Sao Kim vào Sư Tử", "venus", 2023, 6, 5, 13, 46, 120],
  ];
  for (const [name, body, y, m, d, h, mi, target] of INGRESS) {
    it(name, () => {
      // Sai số cho phép: sai số của bảng JPL (tới 0,17° với Sao Thổ) hoặc vài giờ chuyển động của hành tinh.
      const tol = Math.max(0.15, Math.abs(speed(body, jd(y, m, d, h, mi))) * 0.25);
      expect(diff(longitude(body, jd(y, m, d, h, mi)), target)).toBeLessThan(tol);
    });
  }
  it("Đại hội tụ Mộc – Thổ 21/12/2020 ở khoảng 0°29′ Bảo Bình", () => {
    const t = jd(2020, 12, 21, 18, 20);
    expect(diff(longitude("jupiter", t), 300.49)).toBeLessThan(0.1);
    expect(diff(longitude("saturn", t), 300.49)).toBeLessThan(0.1);
  });
  it("Sao Thủy giao hội trên Mặt Trời 17/03/2023", () => {
    const t = jd(2023, 3, 17, 6);
    expect(diff(longitude("mercury", t), longitude("sun", t))).toBeLessThan(0.3);
  });
  it("Mặt Trời theo bộ tính sẵn có", () => {
    expect(longitude("sun", jd(1990, 5, 20, 2, 30))).toBeCloseTo(solarLongitude(jd(1990, 5, 20, 2, 30)), 6);
  });
  it("phát hiện nghịch hành: Sao Thủy nghịch hành cuối tháng 12/2023", () => {
    expect(speed("mercury", jd(2023, 12, 20))).toBeLessThan(0);
    expect(speed("mercury", jd(2024, 1, 10))).toBeGreaterThan(0);
  });
});

describe("góc chiếu của trục", () => {
  it("ASC luôn nằm trên đường chân trời phía đông, MC trên kinh tuyến", () => {
    for (const [lat, lon] of [[21.03, 105.85], [10.78, 106.7], [51.5, -0.13], [-33.87, 151.2], [0, 0]]) {
      for (let h = 0; h < 24; h += 3) {
        const t = jd(1995, 3, 10, h);
        const { asc, mc } = angles(t, lat, lon);
        const T = (t - 2451545) / 36525, eps = obliquity(T) * (Math.PI / 180);
        const toEq = (l: number) => {
          const L = l * (Math.PI / 180);
          return { ra: Math.atan2(Math.sin(L) * Math.cos(eps), Math.cos(L)), dec: Math.asin(Math.sin(L) * Math.sin(eps)) };
        };
        const lst = localSiderealTime(t, lon) * (Math.PI / 180), phi = lat * (Math.PI / 180);
        const a = toEq(asc), H = lst - a.ra;
        const alt = Math.asin(Math.sin(phi) * Math.sin(a.dec) + Math.cos(phi) * Math.cos(a.dec) * Math.cos(H));
        expect(Math.abs(alt)).toBeLessThan(1e-6);
        expect(Math.sin(H)).toBeLessThan(0); // đang mọc
        const m = toEq(mc);
        expect(diff(m.ra * (180 / Math.PI), lst * (180 / Math.PI))).toBeLessThan(1e-6);
      }
    }
  });
});
