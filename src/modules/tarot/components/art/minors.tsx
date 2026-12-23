import type { ReactNode } from "react";
import type { SuitId } from "../../data/minor";
import { Cap, Cloud, Crown, Figure, GOLD, Ground, H, Helmet, INK, PIP_LAYOUT, RED, SKIN, SUIT_EMBLEM, SUIT_SCENE, Sky, W } from "./parts";

/** Cảnh nền nhẹ của từng bộ: Gậy là đồi cát, Cốc là sóng nước, Kiếm là mây gió, Tiền là đồng ruộng. */
function SuitBackdrop({ suit, p }: { suit: SuitId; p: string }) {
  const s = SUIT_SCENE[suit];
  return (
    <>
      <Sky id={`${p}s`} from={s.from} to={s.to} />
      {suit === "gay" && <><path d="M0 270 Q60 250 120 266 T228 258 V330 H0Z" fill="#d8945a" /><path d="M0 296 Q80 280 150 296 T228 292 V330 H0Z" fill={s.ground} /></>}
      {suit === "coc" && [270, 290, 310].map((y, i) => <path key={y} d={`M0 ${y} q19 -8 38 0 t38 0 t38 0 t38 0 t38 0 t38 0 V330 H0Z`} fill={i === 2 ? s.ground : i === 1 ? "#6d9bb6" : "#9cc0d2"} />)}
      {suit === "kiem" && <><Cloud x={40} y={40} s={0.9} /><Cloud x={190} y={70} s={0.8} /><Cloud x={60} y={300} s={1} fill="#e6e9ee" /><path d="M0 290 Q114 276 228 290 V330 H0Z" fill={s.ground} /></>}
      {suit === "tien" && <><Ground y={262} fill="#a5bb6a" /><Ground y={290} fill={s.ground} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 20} 330 L${100 + i * 3} 292`} stroke="#6b8a3c" strokeWidth={1} />)}</>}
      <ellipse cx={W / 2} cy={H / 2 - 8} rx={96} ry={140} fill="#fffaf0" opacity={0.28} />
    </>
  );
}

const Emblem = ({ suit, x, y, s = 1, r = 0 }: { suit: SuitId; x: number; y: number; s?: number; r?: number }) => {
  const E = SUIT_EMBLEM[suit];
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><E /></g>;
};

/** Lá Át: một biểu tượng lớn được bàn tay từ đám mây nâng lên, tỏa sáng. */
function Ace({ suit, p }: { suit: SuitId; p: string }) {
  return (
    <>
      <SuitBackdrop suit={suit} p={p} />
      <defs>
        <radialGradient id={`${p}g`}><stop offset="0" stopColor="#fff6d6" stopOpacity={0.95} /><stop offset="1" stopColor="#fff6d6" stopOpacity={0} /></radialGradient>
      </defs>
      <circle cx={114} cy={140} r={92} fill={`url(#${p}g)`} />
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i * Math.PI) / 8;
        return <path key={i} d={`M${114 + 58 * Math.cos(a)} ${140 + 58 * Math.sin(a)} L${114 + 86 * Math.cos(a)} ${140 + 86 * Math.sin(a)}`} stroke={GOLD} strokeWidth={1.6} opacity={0.7} />;
      })}
      <Emblem suit={suit} x={114} y={136} s={2.3} />
      <path d="M40 252 Q70 236 98 214" stroke="#f4efe6" strokeWidth={14} strokeLinecap="round" fill="none" />
      <g stroke={INK} strokeWidth={1} strokeLinejoin="round" fill={SKIN}>
        <path d="M96 216 Q98 200 106 196 H124 Q130 198 128 204 Q126 214 116 218 Q104 222 96 216Z" />
        <path d="M108 196 Q104 190 110 188 H124 Q130 190 126 196 M108 202 H128 M110 208 H126" fill="none" />
      </g>
      <Cloud x={46} y={252} s={1.6} />
    </>
  );
}

/** Lá số 2–10: biểu tượng xếp theo bố cục bộ bài cổ. Gậy và kiếm nghiêng nhẹ xen kẽ cho sinh động. */
function Pips({ suit, n, p }: { suit: SuitId; n: number; p: string }) {
  const s = n <= 3 ? 1.5 : n <= 6 ? 1.28 : 0.98;
  const tilt = suit === "gay" || suit === "kiem";
  return (
    <>
      <SuitBackdrop suit={suit} p={p} />
      {PIP_LAYOUT[n].map(([x, y], i) => <Emblem key={i} suit={suit} x={x} y={y} s={s} r={tilt ? (i % 2 ? 12 : -12) : 0} />)}
    </>
  );
}

const HEADWEAR: Record<number, (suit: SuitId) => ReactNode> = {
  10: (suit) => <Cap fill={SUIT_SCENE[suit].robe} feather={GOLD} />,
  11: (suit) => <Helmet plume={SUIT_SCENE[suit].robe} />,
  12: () => <Crown tall />,
  13: () => <Crown tall fill="#d9b44f" />,
};

/** Tư thế từng bậc: Tiểu Đồng nâng biểu tượng ngang mặt, Hiệp Sĩ giơ cao khi phi ngựa, Nữ Hoàng ôm trước ngực, Vua cầm bên tay phải. */
const POSES: Record<number, { x: number; arms: [number, number][]; ex: number; ey: number; es: number; er: number }> = {
  10: { x: 104, arms: [[-20, -50], [30, -88]], ex: 166, ey: 106, es: 1.35, er: 0 },
  11: { x: 152, arms: [[-22, -50], [24, -96]], ex: 202, ey: 92, es: 1.25, er: 14 },
  12: { x: 114, arms: [[-14, -52], [14, -52]], ex: 114, ey: 192, es: 1.4, er: 0 },
  13: { x: 106, arms: [[-20, -50], [32, -62]], ex: 172, ey: 168, es: 1.45, er: 0 },
};
const RED_CAPE: Record<SuitId, string> = { gay: "#7a2a14", coc: "#1f3f58", kiem: "#2e3644", tien: "#2f4724" };

/** Ngựa nhìn nghiêng quay sang trái (cho Hiệp Sĩ), chỉ phần đầu và cổ. */
const HorseHead = ({ fill }: { fill: string }) => (
  <g stroke={INK} strokeWidth={1.1} strokeLinejoin="round" transform="translate(146 0) scale(-1 1)">
    <path d="M6 300 Q14 240 40 206 Q52 170 74 156 L80 140 L88 154 Q104 160 112 176 L124 200 Q126 212 116 214 Q106 214 100 204 L90 196 Q82 222 86 250 L96 300Z" fill={fill} />
    <path d="M40 206 Q44 176 62 160 Q56 184 52 214 Q46 236 44 260" stroke="#6b4420" strokeWidth={5} fill="none" />
    <circle cx={96} cy={174} r={2} fill={INK} />
    <path d="M100 186 L116 206" stroke={RED} strokeWidth={2} />
  </g>
);

/** Lá hoàng gia: nhân vật đội mũ hoặc vương miện theo bậc, cầm biểu tượng của bộ. */
function Court({ suit, rank, p }: { suit: SuitId; rank: number; p: string }) {
  const sc = SUIT_SCENE[suit];
  const seated = rank >= 12;
  const pose = POSES[rank];
  return (
    <>
      <SuitBackdrop suit={suit} p={p} />
      {seated && <path d="M56 300 V120 Q56 96 80 96 H148 Q172 96 172 120 V300Z" fill="#a59a8a" stroke={INK} strokeWidth={1} />}
      {seated && <circle cx={114} cy={112} r={9} fill={GOLD} stroke={INK} strokeWidth={1} />}
      {rank === 11 && <HorseHead fill={suit === "tien" ? "#2b211a" : "#f3efe6"} />}
      <Figure x={pose.x} y={300} h={seated ? 200 : 210} robe={sc.robe} cape={rank === 13 ? RED_CAPE[suit] : sc.accent} trim={GOLD} sit={seated} head={HEADWEAR[rank](suit)} arms={pose.arms}>
        {rank === 13 && <path d="M-8 -86 Q0 -74 8 -86 Q6 -80 0 -78 Q-6 -80 -8 -86Z" fill="#8a7a6a" />}
        {rank === 12 && <path d="M-10 -96 Q-14 -80 -12 -70 M10 -96 Q14 -80 12 -70" stroke="#6b4420" strokeWidth={3} fill="none" />}
      </Figure>
      <Emblem suit={suit} x={pose.ex} y={pose.ey} s={pose.es} r={pose.er} />
    </>
  );
}

/** Tranh của lá Ẩn phụ theo bậc: 0 = Át, 1–9 = lá 2–10, 10–13 = lá hoàng gia. */
export function MinorScene({ suit, rank, p }: { suit: SuitId; rank: number; p: string }) {
  if (rank === 0) return <Ace suit={suit} p={p} />;
  if (rank <= 9) return <Pips suit={suit} n={rank + 1} p={p} />;
  return <Court suit={suit} rank={rank} p={p} />;
}
