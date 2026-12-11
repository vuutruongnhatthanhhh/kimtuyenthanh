import { BRANCHES } from "@/modules/lich/can-chi";
import { cn } from "@/lib/utils";

const f = (n: number) => Number(n.toFixed(2));
const polar = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [f(300 + r * Math.cos(a)), f(300 + r * Math.sin(a))] as const;
};

/** Các chòm sao cách điệu: [bán kính, góc] của từng điểm, nối theo thứ tự. */
const CONSTELLATIONS: [number, number][][] = [
  [[172, 8], [158, 18], [176, 27], [164, 37], [180, 46], [166, 52]],
  [[160, 96], [176, 106], [160, 116], [172, 124]],
  [[178, 170], [162, 180], [176, 190], [160, 198], [174, 208]],
  [[162, 250], [178, 258], [166, 270], [180, 280]],
  [[174, 318], [160, 328], [176, 338]],
];
const ELEMENTS = [
  { name: "Mộc", color: "var(--color-moc)" },
  { name: "Hỏa", color: "var(--color-hoa)" },
  { name: "Thổ", color: "var(--color-tho)" },
  { name: "Kim", color: "var(--color-kim)" },
  { name: "Thủy", color: "var(--color-thuy)" },
];

/** Vòng tròn thiên văn: mười hai địa chi, chòm sao, ngũ hành tương sinh tương khắc và âm dương. */
export function Astrolabe({ className }: { className?: string }) {
  const star = (i: number) => polar(106, i * 72);
  return (
    <svg viewBox="0 0 600 600" className={cn("text-gold", className)} aria-hidden="true" fill="none" stroke="currentColor">
      <defs>
        <radialGradient id="astro-glow">
          <stop offset="0" stopColor="#d4b47a" stopOpacity=".34" />
          <stop offset=".5" stopColor="#c6a15b" stopOpacity=".1" />
          <stop offset="1" stopColor="#c6a15b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="astro-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0d9a4" />
          <stop offset=".45" stopColor="#a67c3b" />
          <stop offset="1" stopColor="#d4b47a" />
        </linearGradient>
      </defs>
      <circle cx="300" cy="300" r="300" fill="url(#astro-glow)" stroke="none" />

      <g className="origin-center animate-orbit">
        <circle cx="300" cy="300" r="286" stroke="url(#astro-metal)" strokeWidth="2.5" />
        <circle cx="300" cy="300" r="278" strokeWidth=".6" opacity=".7" />
        <circle cx="300" cy="300" r="228" stroke="url(#astro-metal)" strokeWidth="1.2" />
        {Array.from({ length: 120 }, (_, i) => {
          const [x1, y1] = polar(278, i * 3);
          const [x2, y2] = polar(i % 10 === 0 ? 264 : i % 5 === 0 ? 270 : 274, i * 3);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={i % 10 === 0 ? 1.4 : 0.6} opacity=".8" />;
        })}
        {BRANCHES.map((b, i) => {
          const [x, y] = polar(246, i * 30);
          const [x1, y1] = polar(228, i * 30 + 15);
          const [x2, y2] = polar(264, i * 30 + 15);
          return (
            <g key={b}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth=".8" opacity=".6" />
              <text x={x} y={y} transform={`rotate(${i * 30} ${x} ${y})`} textAnchor="middle" dominantBaseline="central" fontSize="21" fill="currentColor" stroke="none" style={{ fontFamily: "var(--font-display)" }}>
                {b}
              </text>
            </g>
          );
        })}
      </g>

      <g className="origin-center animate-orbit-reverse">
        <circle cx="300" cy="300" r="192" strokeWidth=".6" strokeDasharray="2 7" />
        <ellipse cx="300" cy="300" rx="200" ry="148" strokeWidth=".7" opacity=".45" transform="rotate(24 300 300)" />
        {CONSTELLATIONS.map((points, i) => {
          const xy = points.map(([r, a]) => polar(r, a));
          return (
            <g key={i}>
              <polyline points={xy.map((p) => p.join()).join(" ")} strokeWidth=".7" opacity=".55" />
              {xy.map(([x, y], j) => <circle key={j} cx={x} cy={y} r={j % 2 ? 2 : 3.2} fill="#f0d9a4" stroke="none" />)}
            </g>
          );
        })}
      </g>

      <circle cx="300" cy="300" r="134" stroke="url(#astro-metal)" strokeWidth="1.6" fill="#1c120d" fillOpacity=".72" />
      <circle cx="300" cy="300" r="106" strokeWidth=".7" opacity=".6" />
      <polygon points={[0, 2, 4, 1, 3].map((i) => star(i).join()).join(" ")} strokeWidth=".8" opacity=".5" />
      {ELEMENTS.map((e, i) => {
        const [x, y] = star(i);
        return (
          <g key={e.name}>
            <circle cx={x} cy={y} r="23" fill="#2d1e16" stroke={e.color} strokeWidth="1.4" />
            <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontSize="15" fill={e.color} stroke="none" style={{ fontFamily: "var(--font-display)" }}>
              {e.name}
            </text>
          </g>
        );
      })}
      <g className="origin-center animate-orbit-reverse" stroke="none">
        <circle cx="300" cy="300" r="42" fill="#e7d4af" />
        <path d="M300 258a42 42 0 0 1 0 84 21 21 0 0 1 0-42 21 21 0 0 0 0-42z" fill="#2d1e16" />
        <circle cx="300" cy="279" r="6" fill="#2d1e16" />
        <circle cx="300" cy="321" r="6" fill="#e7d4af" />
        <circle cx="300" cy="300" r="42" fill="none" stroke="#c6a15b" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
