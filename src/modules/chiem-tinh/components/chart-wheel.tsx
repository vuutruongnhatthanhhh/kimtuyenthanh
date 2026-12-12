import type { NatalChart } from "../engine/chart";
import { ASPECT_TEXT, PLANETS } from "../knowledge/planets";
import { SIGNS } from "../knowledge/signs";

const R_OUT = 190, R_SIGN = 158, R_PLANET = 136, R_TICK = 152, R_IN = 100;
const ELEMENT_FILL = ["fill-hoa/15", "fill-tho/15", "fill-kim/15", "fill-thuy/15"];

/** Vòng bản đồ sao: cung mọc nằm bên trái, hoàng kinh tăng ngược chiều kim đồng hồ. */
export function ChartWheel({ chart }: { chart: NatalChart }) {
  const base = chart.angles ? chart.angles.asc : 0;
  const pt = (lon: number, r: number) => {
    const t = ((180 + lon - base) * Math.PI) / 180;
    return [r * Math.cos(t), -r * Math.sin(t)] as const;
  };
  const arc = (from: number, to: number, r1: number, r2: number) => {
    const [x1, y1] = pt(from, r1), [x2, y2] = pt(to, r1), [x3, y3] = pt(to, r2), [x4, y4] = pt(from, r2);
    return `M${x1},${y1} A${r1},${r1} 0 0 0 ${x2},${y2} L${x3},${y3} A${r2},${r2} 0 0 1 ${x4},${y4} Z`;
  };

  // Giãn các hành tinh đứng sát nhau để ký hiệu không chồng lên nhau.
  const sorted = [...chart.bodies].sort((a, b) => a.lon - b.lon);
  const shown = sorted.map((b) => ({ id: b.id, lon: b.lon, at: b.lon }));
  for (let pass = 0; pass < 20; pass++) {
    for (let i = 0; i < shown.length; i++) {
      const a = shown[i], b = shown[(i + 1) % shown.length];
      const gap = ((b.at - a.at + 360) % 360);
      if (shown.length > 1 && gap < 8) { a.at -= (8 - gap) / 2; b.at += (8 - gap) / 2; }
    }
  }
  const lonOf = Object.fromEntries(chart.bodies.map((b) => [b.id, b.lon]));
  const label = `Vòng bản đồ sao. ${chart.bodies.map((b) => `${PLANETS[b.id].name} ${SIGNS[b.sign].name} ${Math.floor(b.deg)}°`).join(", ")}${chart.angles ? `. Cung mọc ${SIGNS[chart.angles.ascSign].name}` : ""}.`;

  return (
    <svg viewBox="-200 -200 400 400" role="img" aria-label={label} className="mx-auto w-full max-w-md" style={{ fontFamily: '"Segoe UI Symbol", "Noto Sans Symbols 2", "Apple Symbols", sans-serif' }}>
      <circle r={R_OUT} className="fill-deep/60 stroke-gold/60" strokeWidth="1" />
      {SIGNS.map((s, i) => {
        const [gx, gy] = pt(i * 30 + 15, (R_OUT + R_SIGN) / 2);
        const [lx1, ly1] = pt(i * 30, R_OUT), [lx2, ly2] = pt(i * 30, R_IN);
        return (
          <g key={s.latin}>
            <path d={arc(i * 30, i * 30 + 30, R_OUT, R_SIGN)} className={ELEMENT_FILL[i % 4]} />
            <line x1={lx1} y1={ly1} x2={lx2} y2={ly2} className="stroke-line" strokeWidth="0.75" />
            <text x={gx} y={gy} textAnchor="middle" dominantBaseline="central" className="fill-gold-soft" fontSize="17">{s.glyph}</text>
            {chart.angles && (() => { const [hx, hy] = pt(i * 30 + 15, R_IN + 10); return <text x={hx} y={hy} textAnchor="middle" dominantBaseline="central" className="fill-muted" fontSize="9">{((i - chart.angles!.ascSign + 12) % 12) + 1}</text>; })()}
          </g>
        );
      })}
      <circle r={R_SIGN} className="fill-none stroke-gold/60" strokeWidth="1" />
      <circle r={R_IN} className="fill-none stroke-line" strokeWidth="0.75" />

      {chart.aspects.filter((a) => a.type !== "conjunction").map((a) => {
        const [x1, y1] = pt(lonOf[a.a], R_IN - 4), [x2, y2] = pt(lonOf[a.b], R_IN - 4);
        const hard = ASPECT_TEXT[a.type].tone === "thu-thach";
        return <line key={`${a.a}-${a.b}-${a.type}`} x1={x1} y1={y1} x2={x2} y2={y2} className={hard ? "stroke-hoa/70" : "stroke-moc/70"} strokeWidth={a.orb < 2 ? 1.4 : 0.8} strokeDasharray={a.type === "sextile" ? "3 3" : undefined} />;
      })}

      {shown.map((p) => {
        const [tx1, ty1] = pt(p.lon, R_SIGN), [tx2, ty2] = pt(p.lon, R_TICK);
        const [gx, gy] = pt(p.at, R_PLANET);
        return (
          <g key={p.id}>
            <line x1={tx1} y1={ty1} x2={tx2} y2={ty2} className="stroke-gold-soft" strokeWidth="1.2" />
            <text x={gx} y={gy} textAnchor="middle" dominantBaseline="central" className="fill-ink" fontSize="15">{PLANETS[p.id].glyph}</text>
          </g>
        );
      })}

      {chart.angles && (["asc", "mc"] as const).map((k) => {
        const lon = chart.angles![k];
        const [x1, y1] = pt(lon, R_IN), [x2, y2] = pt(lon, R_OUT + 2), [lx, ly] = pt(lon, R_IN - 14);
        return (
          <g key={k}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-gold" strokeWidth="1.6" />
            <text x={lx} y={ly} textAnchor="middle" dominantBaseline="central" className="fill-gold-soft font-sans" fontSize="9" fontWeight="600">{k === "asc" ? "AC" : "MC"}</text>
          </g>
        );
      })}
    </svg>
  );
}
