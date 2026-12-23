import type { ReactNode } from "react";

/**
 * Các mảnh vẽ dùng chung cho mặt bài. Tọa độ theo khung tranh 228 × 330 (khung trong của lá bài).
 * Hình do Kim Tuyền Thanh tự vẽ, theo phong cách bộ bài cổ điển, không sao chép hình của bộ bài nào.
 */
export const W = 228;
export const H = 330;

export const INK = "#3b2616";
export const GOLD = "#c6a15b";
export const GOLD_DEEP = "#9c7432";
export const CREAM = "#f6ecd4";
export const RED = "#a2401f";
export const BLUE = "#2f5d7c";
export const GREEN = "#4e6b3a";
export const PURPLE = "#5b3a6b";
export const SKIN = "#f1d3b0";
export const STONE = "#8d8478";

/** Nền trời chuyển màu theo chiều dọc. */
export function Sky({ id, from, to, h = H }: { id: string; from: string; to: string; h?: number }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width={W} height={h} fill={`url(#${id})`} />
    </>
  );
}

/** Mặt đất có đường gợn nhẹ, bắt đầu từ độ cao y. */
export const Ground = ({ y, fill, wave = 6 }: { y: number; fill: string; wave?: number }) => (
  <path d={`M0 ${y} Q${W * 0.25} ${y - wave} ${W * 0.5} ${y} T${W} ${y} V${H} H0Z`} fill={fill} />
);

/** Dãy núi xa. */
export const Mountains = ({ y, fill, peaks = [[20, 40], [70, 70], [130, 45], [185, 80], [228, 35]] }: { y: number; fill: string; peaks?: number[][] }) => (
  <path d={`M0 ${y} ${peaks.map(([x, h]) => `L${x} ${y - h}`).join(" ")} L${W} ${y} Z`} fill={fill} />
);

/** Ngôi sao n cánh. */
export function starPath(cx: number, cy: number, r: number, n = 5, inner = 0.45, rot = -90) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    const rr = i % 2 ? r * inner : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(" L")}Z`;
}

export const Star = ({ cx, cy, r, n = 5, inner, fill = GOLD, stroke }: { cx: number; cy: number; r: number; n?: number; inner?: number; fill?: string; stroke?: string }) => (
  <path d={starPath(cx, cy, r, n, inner)} fill={fill} stroke={stroke} strokeWidth={stroke ? 1 : 0} strokeLinejoin="round" />
);

/** Mặt trời có tia. */
export function Sun({ cx, cy, r, rays = 16, fill = "#f2c14e", ray = "#e0a53a", long = 1.6 }: { cx: number; cy: number; r: number; rays?: number; fill?: string; ray?: string; long?: number }) {
  return (
    <g>
      {Array.from({ length: rays }, (_, i) => {
        const a = (i * 2 * Math.PI) / rays;
        const l = i % 2 ? r * (long - 0.25) : r * long;
        const w = 0.09;
        return <path key={i} d={`M${cx + r * 0.8 * Math.cos(a - w)} ${cy + r * 0.8 * Math.sin(a - w)} L${cx + l * Math.cos(a)} ${cy + l * Math.sin(a)} L${cx + r * 0.8 * Math.cos(a + w)} ${cy + r * 0.8 * Math.sin(a + w)}Z`} fill={ray} />;
      })}
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={ray} strokeWidth={1.5} />
    </g>
  );
}

/** Mây. */
export const Cloud = ({ x, y, s = 1, fill = "#f4efe6" }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} stroke="#c9bfae" strokeWidth={0.8}>
    <path d="M-30 6 Q-34 -6 -22 -8 Q-20 -20 -6 -18 Q2 -28 14 -20 Q28 -22 28 -8 Q38 -4 32 6 Z" />
  </g>
);

/**
 * Một nhân vật mặc áo choàng, đứng, chân tại (x, y), cao h.
 * Có thể thêm tay (đường kẻ từ vai), mũ/vương miện qua `head`.
 */
export function Figure({ x, y, h, robe, trim = GOLD, skin = SKIN, cape, arms = [], head, sit = false, hair = "#6b4420", children }: {
  x: number; y: number; h: number; robe: string; trim?: string; skin?: string; cape?: string; arms?: [number, number][]; head?: ReactNode; sit?: boolean; hair?: string; children?: ReactNode;
}) {
  const s = h / 100;
  const hw = sit ? 30 : 22;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={1.4 / s} strokeLinejoin="round" strokeLinecap="round">
      {cape && <path d={`M-16 -78 Q-${hw + 8} -30 -${hw + 4} 0 H${hw + 4} Q${hw + 8} -30 16 -78Z`} fill={cape} />}
      <path d={`M-12 -80 Q-18 -76 -19 -66 L-${hw} 0 H${hw} L19 -66 Q18 -76 12 -80Z`} fill={robe} />
      <path d={`M-${hw} 0 H${hw}`} stroke={trim} strokeWidth={3} />
      <path d="M-9 -80 L0 -66 L9 -80" fill="none" stroke={trim} strokeWidth={2} />
      {arms.map(([ax, ay], i) => {
        const sx = ax < 0 ? -15 : 15;
        return <path key={i} d={`M${sx} -70 L${ax} ${ay}`} stroke={robe} strokeWidth={7} fill="none" />;
      })}
      {arms.map(([ax, ay], i) => <circle key={`h${i}`} cx={ax} cy={ay} r={3.6} fill={skin} />)}
      <circle cx={0} cy={-90} r={10} fill={skin} />
      <path d="M-10 -91 Q-10 -101 0 -101 Q10 -101 10 -91 Q7 -97 0 -97 Q-7 -97 -10 -91Z" fill={hair} strokeWidth={0.6 / s} />
      <circle cx={-3.6} cy={-90} r={1.1} fill={INK} stroke="none" />
      <circle cx={3.6} cy={-90} r={1.1} fill={INK} stroke="none" />
      <path d="M-2.4 -85 Q0 -83.6 2.4 -85" fill="none" strokeWidth={0.7 / s} />
      {head}
      {children}
    </g>
  );
}

/* ---------- Mũ, vương miện (tọa độ theo đầu nhân vật ở (0, -90), r = 10) ---------- */

export const Crown = ({ fill = GOLD, tall = false }: { fill?: string; tall?: boolean }) => (
  <path d={tall ? "M-11 -97 L-12 -114 L-6 -104 L0 -118 L6 -104 L12 -114 L11 -97Z" : "M-10 -97 L-11 -108 L-5 -101 L0 -110 L5 -101 L11 -108 L10 -97Z"} fill={fill} />
);
export const TripleCrown = () => (
  <g fill={GOLD}><path d="M-9 -97 Q-10 -126 0 -132 Q10 -126 9 -97Z" /><path d="M-9 -104 H9 M-9 -112 H9 M-8 -120 H8" stroke={INK} strokeWidth={1} /><circle cx={0} cy={-134} r={2.5} /></g>
);
export const Helmet = ({ plume = RED }: { plume?: string }) => (
  <g><path d="M-11 -88 Q-12 -104 0 -104 Q12 -104 11 -88 Z" fill="#b8bcc4" /><path d="M2 -104 Q10 -118 22 -112 Q12 -110 6 -102Z" fill={plume} /></g>
);
export const Cap = ({ fill = RED, feather = GOLD }: { fill?: string; feather?: string }) => (
  <g><path d="M-12 -96 Q-4 -106 12 -98 Q4 -94 -12 -96Z" fill={fill} /><path d="M6 -99 Q16 -112 24 -114 Q18 -104 8 -97Z" fill={feather} /></g>
);
export const Halo = ({ fill = "#f7d978" }: { fill?: string }) => <circle cx={0} cy={-90} r={17} fill={fill} opacity={0.75} stroke="none" />;
export const Hood = ({ fill }: { fill: string }) => <path d="M-13 -84 Q-14 -106 0 -106 Q14 -106 13 -84 L9 -80 Q8 -96 0 -96 Q-8 -96 -9 -80Z" fill={fill} />;
export const Horns = () => <path d="M-8 -97 Q-18 -108 -14 -118 Q-10 -106 -3 -99 M8 -97 Q18 -108 14 -118 Q10 -106 3 -99" fill="#5b4636" />;

/* ---------- Biểu tượng bốn bộ (tâm tại 0,0, cao khoảng 50) ---------- */

export const Wand = () => (
  <g stroke={INK} strokeWidth={1.2} strokeLinejoin="round">
    <rect x={-3.5} y={-26} width={7} height={52} rx={3} fill="#9b6a35" />
    <path d="M-3.5 -14 H3.5 M-3.5 10 H3.5" stroke="#6b4420" />
    <path d="M3 -18 Q12 -24 13 -15 Q8 -13 3 -15Z" fill="#6f9a4b" />
    <path d="M-3 -4 Q-12 -10 -13 -1 Q-8 1 -3 -1Z" fill="#6f9a4b" />
    <path d="M3 8 Q11 4 12 12 Q7 13 3 11Z" fill="#6f9a4b" />
  </g>
);
export const Cup = () => (
  <g stroke={INK} strokeWidth={1.2} strokeLinejoin="round">
    <path d="M-15 -22 H15 Q15 2 0 6 Q-15 2 -15 -22Z" fill={GOLD} />
    <path d="M-12 -19 H12 Q11 -12 0 -10 Q-11 -12 -12 -19Z" fill="#5b8fb0" stroke="none" />
    <path d="M-2.5 6 V16 M2.5 6 V16" />
    <rect x={-3} y={4} width={6} height={13} fill={GOLD} />
    <circle cx={0} cy={9} r={3.2} fill={RED} />
    <path d="M-12 24 Q0 16 12 24Z" fill={GOLD} />
  </g>
);
export const Sword = () => (
  <g stroke={INK} strokeWidth={1.2} strokeLinejoin="round">
    <path d="M0 -30 L4 -24 V10 H-4 V-24Z" fill="#dfe3e8" />
    <path d="M0 -26 V8" stroke="#a9b0ba" />
    <path d="M-14 10 Q0 6 14 10 Q0 14 -14 10Z" fill={GOLD} />
    <rect x={-2.5} y={12} width={5} height={12} fill="#6b4420" />
    <circle cx={0} cy={27} r={3.5} fill={GOLD} />
  </g>
);
export const Coin = () => (
  <g stroke={INK} strokeWidth={1.2}>
    <circle r={20} fill={GOLD} />
    <circle r={16} fill="#e2c27a" />
    <path d={starPath(0, 0, 14, 5, 0.38)} fill="none" stroke={GOLD_DEEP} strokeWidth={1.6} strokeLinejoin="round" />
  </g>
);

export const SUIT_EMBLEM = { gay: Wand, coc: Cup, kiem: Sword, tien: Coin } as const;

/** Bố cục các biểu tượng của lá số 2–10, theo kiểu bộ bài cổ. */
export const PIP_LAYOUT: Record<number, [number, number][]> = {
  2: [[114, 105], [114, 225]],
  3: [[114, 80], [114, 165], [114, 250]],
  4: [[72, 100], [156, 100], [72, 230], [156, 230]],
  5: [[72, 95], [156, 95], [114, 165], [72, 235], [156, 235]],
  6: [[72, 80], [156, 80], [72, 165], [156, 165], [72, 250], [156, 250]],
  7: [[72, 75], [156, 75], [114, 120], [72, 165], [156, 165], [72, 255], [156, 255]],
  8: [[72, 62], [156, 62], [72, 132], [156, 132], [72, 202], [156, 202], [72, 272], [156, 272]],
  9: [[72, 62], [156, 62], [72, 132], [156, 132], [114, 167], [72, 202], [156, 202], [72, 272], [156, 272]],
  10: [[72, 58], [156, 58], [114, 96], [72, 134], [156, 134], [72, 200], [156, 200], [114, 238], [72, 276], [156, 276]],
};

/** Màu nền và cảnh của từng bộ. */
export const SUIT_SCENE = {
  gay: { from: "#f6dca6", to: "#e3955a", ground: "#c9763f", robe: RED, accent: "#e7b34d" },
  coc: { from: "#e1ecef", to: "#86afc4", ground: "#4f7f9c", robe: BLUE, accent: "#cfe3ea" },
  kiem: { from: "#e9ecf1", to: "#a6b1c2", ground: "#7c8796", robe: "#4b5566", accent: "#f4f6f9" },
  tien: { from: "#f1f2d2", to: "#b8c787", ground: "#7d9a4c", robe: GREEN, accent: "#e8d38f" },
} as const;
