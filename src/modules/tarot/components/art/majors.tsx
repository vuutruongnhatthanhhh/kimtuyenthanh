import type { ReactNode } from "react";
import {
  BLUE, CREAM, Cap, Cloud, Coin, Crown, Cup, Figure, GOLD, GOLD_DEEP, GREEN, Ground, H, Halo, Hood, Horns, INK, Mountains, PURPLE, RED, SKIN, STONE,
  Sky, Star, Sun, Sword, TripleCrown, W, Wand, starPath,
} from "./parts";

/** Một cái cây tròn tán. */
const Tree = ({ x, y, s = 1, leaf = "#5f8a45", trunk = "#7a5330", fruit }: { x: number; y: number; s?: number; leaf?: string; trunk?: string; fruit?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={1}>
    <rect x={-3} y={-24} width={6} height={24} fill={trunk} />
    <circle cx={0} cy={-36} r={18} fill={leaf} />
    {fruit && [[-8, -40], [6, -30], [7, -46], [-4, -28]].map(([fx, fy], i) => <circle key={i} cx={fx} cy={fy} r={2.6} fill={fruit} />)}
  </g>
);

/** Cột trụ đá. */
const Pillar = ({ x, y, h, fill, letter, letterFill = CREAM }: { x: number; y: number; h: number; fill: string; letter?: string; letterFill?: string }) => (
  <g stroke={INK} strokeWidth={1}>
    <rect x={x - 11} y={y - h} width={22} height={h} fill={fill} />
    <rect x={x - 14} y={y - h - 8} width={28} height={8} fill={fill} />
    <rect x={x - 14} y={y} width={28} height={6} fill={fill} />
    {letter && <text x={x} y={y - h + 26} textAnchor="middle" fontSize={16} fontFamily="serif" fill={letterFill} stroke="none">{letter}</text>}
  </g>
);

/** Tháp. */
const Tower = ({ x, y, w = 26, h = 80, fill = STONE, top = "#6d655b" }: { x: number; y: number; w?: number; h?: number; fill?: string; top?: string }) => (
  <g stroke={INK} strokeWidth={1}>
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill={fill} />
    <path d={`M${x - w / 2 - 3} ${y - h} h${w + 6} v-8 h-5 v5 h-5 v-5 h-5 v5 h-${w - 14} v-5 h-5 v5 h-5 v-5 h-${0} Z`} fill={top} />
    <rect x={x - 3} y={y - h + 18} width={6} height={10} rx={3} fill="#2b2118" />
  </g>
);

/** Đôi cánh thiên thần. */
const Wings = ({ x, y, s = 1, fill = "#e27b5a" }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill} stroke={INK} strokeWidth={1}>
    <path d="M-6 0 Q-40 -30 -52 -4 Q-40 -8 -38 4 Q-28 -2 -26 10 Q-16 4 -6 14Z" />
    <path d="M6 0 Q40 -30 52 -4 Q40 -8 38 4 Q28 -2 26 10 Q16 4 6 14Z" />
  </g>
);

/** Sư tử nằm/đứng (đầu bên trái). */
const Lion = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={1.1} strokeLinejoin="round">
    <path d="M-10 -22 Q20 -30 46 -20 Q56 -16 54 -4 L52 10 H44 L44 0 Q30 4 12 2 L10 10 H2 L2 -2 Q-8 -6 -10 -22Z" fill="#d99a3d" />
    <path d="M54 -14 Q66 -22 64 -6" fill="none" stroke="#a86a1f" strokeWidth={2.5} />
    <circle cx={-12} cy={-22} r={15} fill="#b56d22" />
    <circle cx={-14} cy={-20} r={9} fill="#e2a84b" />
    <circle cx={-17} cy={-22} r={1.2} fill={INK} />
  </g>
);

/** Ngựa trắng (đầu bên phải). */
const Horse = ({ x, y, s = 1, fill = "#f3efe6" }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={1.1} strokeLinejoin="round" fill={fill}>
    <path d="M-40 -30 Q-10 -38 22 -32 L34 -54 Q40 -60 48 -56 L52 -46 Q46 -44 42 -40 L36 -26 Q36 -14 28 -10 L30 14 H23 L20 -6 Q0 -2 -22 -6 L-26 14 H-33 L-34 -8 Q-46 -14 -40 -30Z" />
    <path d="M-40 -28 Q-52 -22 -50 -6" fill="none" strokeWidth={3} stroke="#c9bfae" />
    <circle cx={44} cy={-50} r={1.3} fill={INK} />
  </g>
);

/** Chó nhỏ. */
const Dog = ({ x, y, s = 1, fill = "#f2ede4" }: { x: number; y: number; s?: number; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={1} fill={fill} strokeLinejoin="round">
    <path d="M-14 -10 Q0 -14 10 -10 L14 -20 L18 -12 Q22 -8 18 -4 L14 -2 L12 8 H8 L7 -1 Q-2 1 -8 0 L-10 8 H-14 L-14 -2 Q-22 -6 -20 -14 Q-16 -8 -14 -10Z" />
  </g>
);

/** Hoa hồng nhỏ. */
const Rose = ({ x, y, r = 5, fill = RED }: { x: number; y: number; r?: number; fill?: string }) => (
  <g stroke={INK} strokeWidth={0.8}><circle cx={x} cy={y} r={r} fill={fill} /><circle cx={x} cy={y} r={r * 0.45} fill="none" /></g>
);
const Lily = ({ x, y }: { x: number; y: number }) => (
  <g stroke={INK} strokeWidth={0.8} fill="#fbf7ee"><path d={`M${x} ${y} l-5 -10 l5 4 l5 -4z`} /><path d={`M${x} ${y} v12`} stroke={GREEN} /></g>
);

/** Hướng dương. */
const Sunflower = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={0.8}>
    <path d="M0 0 V30" stroke={GREEN} strokeWidth={2} />
    {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={0} cy={-9} rx={3} ry={7} fill="#f2c14e" transform={`rotate(${i * 36})`} />)}
    <circle r={5} fill="#7a4b1e" />
  </g>
);

/** Biểu tượng vô cực. */
const Infinity = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0 C-6 -8 -16 -8 -16 0 C-16 8 -6 8 0 0 C6 -8 16 -8 16 0 C16 8 6 8 0 0Z" fill="none" stroke={GOLD_DEEP} strokeWidth={2.2} />
);

/** Nước gợn sóng. */
const Water = ({ y, fill = "#6f9fbf", h = H - y }: { y: number; fill?: string; h?: number }) => (
  <g>
    <rect x={0} y={y} width={W} height={h} fill={fill} />
    {[0, 1, 2].map((r) => <path key={r} d={`M${10 + r * 14} ${y + 10 + r * 12} q10 -4 20 0 t20 0 M${120 - r * 10} ${y + 16 + r * 12} q10 -4 20 0 t20 0`} stroke="#e8f1f6" strokeWidth={1.2} fill="none" opacity={0.7} />)}
  </g>
);

type Scene = (p: string) => ReactNode;

export const MAJOR_SCENES: Scene[] = [
  // 0 Kẻ Khờ
  (p) => (
    <>
      <Sky id={`${p}s`} from="#f7e6b5" to="#a9cbe0" />
      <Sun cx={180} cy={52} r={22} />
      <Mountains y={220} fill="#c3cfd6" />
      <path d="M0 230 Q60 222 120 232 L150 236 L170 330 H0Z" fill="#b5925c" stroke={INK} strokeWidth={1} />
      <path d="M150 236 L172 238 L160 330 H150Z" fill="#8a6a3c" />
      <Figure x={110} y={232} h={120} robe="#e8d9b6" trim={RED} cape="#d9a646" arms={[[-30, -96], [26, -50]]} head={<Cap fill={RED} feather={GOLD} />} />
      <path d="M84 114 L150 92" stroke="#6b4420" strokeWidth={3} />
      <circle cx={150} cy={90} r={9} fill={RED} stroke={INK} strokeWidth={1} />
      <Rose x={78} y={116} r={5} fill="#fbf7ee" />
      <Dog x={74} y={228} s={1.1} />
    </>
  ),
  // I Nhà Ảo Thuật
  (p) => (
    <>
      <Sky id={`${p}s`} from="#f4d98a" to="#e9b45a" />
      <Infinity x={114} y={40} s={1.3} />
      <Figure x={114} y={230} h={150} robe={CREAM} cape={RED} trim={GOLD} arms={[[-26, -122], [28, -40]]} />
      <path d="M88 52 L88 76" stroke={INK} strokeWidth={3} />
      <rect x={40} y={222} width={148} height={14} fill="#8a5a2b" stroke={INK} strokeWidth={1} />
      <rect x={52} y={236} width={8} height={40} fill="#6b4420" /><rect x={168} y={236} width={8} height={40} fill="#6b4420" />
      <g transform="translate(64 208) scale(0.45)"><Cup /></g>
      <g transform="translate(96 206) scale(0.45) rotate(90)"><Sword /></g>
      <g transform="translate(132 210) scale(0.45)"><Coin /></g>
      <g transform="translate(164 206) scale(0.45) rotate(90)"><Wand /></g>
      {[30, 60, 168, 198].map((x) => <Rose key={x} x={x} y={300} r={7} />)}
      {[45, 183].map((x) => <Lily key={x} x={x} y={300} />)}
      <path d="M0 290 H228 V330 H0Z" fill="#6f9a4b" opacity={0.6} />
    </>
  ),
  // II Nữ Tư Tế
  (p) => (
    <>
      <Sky id={`${p}s`} from="#1f2f4a" to="#3f5f84" />
      <rect x={50} y={60} width={128} height={210} fill="#6b8f5b" />
      {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={62 + (i % 6) * 21} cy={78 + Math.floor(i / 6) * 34} r={6} fill={RED} stroke={INK} strokeWidth={0.8} />)}
      <Pillar x={34} y={290} h={230} fill="#1a1512" letter="B" />
      <Pillar x={194} y={290} h={230} fill="#efe7d6" letter="J" letterFill={INK} />
      <Figure x={114} y={290} h={170} robe="#c9d9ea" cape={BLUE} trim={CREAM} sit head={<g><circle cx={0} cy={-104} r={7} fill="none" stroke={CREAM} strokeWidth={1.5} /><path d="M-12 -104 Q-6 -100 0 -104 Q6 -100 12 -104" fill="none" stroke={CREAM} strokeWidth={1.5} /></g>} />
      <rect x={100} y={196} width={28} height={20} rx={3} fill={CREAM} stroke={INK} strokeWidth={1} />
      <path d="M86 300 Q114 318 142 300 Q114 308 86 300Z" fill="#f2e7c9" stroke={INK} strokeWidth={1} />
    </>
  ),
  // III Hoàng Hậu
  (p) => (
    <>
      <Sky id={`${p}s`} from="#f5e7b2" to="#d6c27c" />
      <Tree x={30} y={200} s={1.3} leaf="#4c7a3a" /><Tree x={200} y={190} s={1.5} leaf="#4c7a3a" />
      <path d="M180 120 Q186 200 170 240" stroke="#9ccbe0" strokeWidth={8} fill="none" />
      <Ground y={230} fill="#c9a94a" />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${8 + i * 10} 330 V${262 + (i % 3) * 6} m-2 0 l2 -8 l2 8`} stroke="#8a6a1f" strokeWidth={1.4} fill="#e8c35a" />)}
      <rect x={70} y={170} width={90} height={70} rx={10} fill="#b44a3a" stroke={INK} strokeWidth={1} />
      <Figure x={114} y={250} h={160} robe="#f1e3c4" trim={GOLD} sit head={<g>{Array.from({ length: 12 }, (_, i) => <path key={i} d={starPath(-22 + i * 4, -112 - Math.sin((i / 11) * Math.PI) * 8, 2.6)} fill={GOLD} stroke="none" />)}</g>} arms={[[-24, -30], [26, -64]]} />
      <path d="M140 160 L140 196" stroke={GOLD} strokeWidth={3} />
      <g transform="translate(70 230)"><path d="M0 -16 Q-14 -16 -14 0 Q-14 14 0 22 Q14 14 14 0 Q14 -16 0 -16Z" fill="#e2c27a" stroke={INK} strokeWidth={1} /><circle cx={0} cy={-2} r={5} fill="none" stroke={GOLD_DEEP} strokeWidth={1.6} /><path d="M0 3 V12 M-4 8 H4" stroke={GOLD_DEEP} strokeWidth={1.6} /></g>
    </>
  ),
  // IV Hoàng Đế
  (p) => (
    <>
      <Sky id={`${p}s`} from="#f3b673" to="#c9542f" />
      <Mountains y={240} fill="#8c3d22" peaks={[[0, 60], [40, 110], [90, 60], [140, 120], [190, 70], [228, 100]]} />
      <rect x={46} y={120} width={136} height={170} fill="#a59a8a" stroke={INK} strokeWidth={1} />
      {[[60, 136], [168, 136], [60, 250], [168, 250]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={9} fill="#c8bfae" stroke={INK} strokeWidth={1} /><path d={`M${x - 4} ${y - 2} q4 -6 8 0 q-4 6 -8 0`} fill="none" stroke={INK} strokeWidth={1} /></g>)}
      <Ground y={290} fill="#7a3a20" />
      <Figure x={114} y={290} h={170} robe="#c6402a" trim={GOLD} sit head={<Crown />} arms={[[-24, -62], [26, -48]]}>
        <path d="M-12 -40 Q0 -36 12 -40" stroke="#b8bcc4" strokeWidth={4} fill="none" />
        <path d="M0 -96 V-104" stroke="#e9e9e9" strokeWidth={0} />
      </Figure>
      <g transform="translate(86 175)"><circle cx={0} cy={-14} r={5} fill="none" stroke={GOLD} strokeWidth={2.5} /><path d="M0 -9 V18 M-6 -4 H6" stroke={GOLD} strokeWidth={2.5} /></g>
      <circle cx={144} cy={196} r={7} fill={GOLD} stroke={INK} strokeWidth={1} />
    </>
  ),
  // V Giáo Hoàng
  (p) => (
    <>
      <Sky id={`${p}s`} from="#d8cfc2" to="#9b9286" />
      <Pillar x={30} y={240} h={180} fill="#8d8478" />
      <Pillar x={198} y={240} h={180} fill="#8d8478" />
      <rect x={0} y={240} width={W} height={90} fill="#6f675c" />
      <Figure x={114} y={250} h={170} robe="#b0332a" trim={CREAM} sit head={<TripleCrown />} arms={[[24, -118], [-26, -50]]} />
      <path d="M88 158 V230 M80 168 H96 M82 178 H94 M84 188 H92" stroke={GOLD} strokeWidth={2.2} />
      <Figure x={64} y={318} h={70} robe="#d96b3a" trim={GOLD} />
      <Figure x={164} y={318} h={70} robe="#efe2c8" trim={RED} />
      <g transform="translate(114 286)" stroke={GOLD_DEEP} strokeWidth={2.5} fill="none"><path d="M-16 -8 L16 8 M-16 8 L16 -8" /><circle cx={-18} cy={-9} r={4} /><circle cx={-18} cy={9} r={4} /></g>
    </>
  ),
  // VI Tình Nhân
  (p) => (
    <>
      <Sky id={`${p}s`} from="#fbe7a8" to="#a9cbe0" />
      <Sun cx={114} cy={38} r={20} />
      <Cloud x={114} y={110} s={1.6} />
      <Wings x={114} y={88} s={0.95} fill="#e37a4f" />
      <Figure x={114} y={120} h={70} robe={PURPLE} trim={GOLD} arms={[[-28, -60], [28, -60]]} />
      <Mountains y={250} fill="#c38e55" peaks={[[60, 20], [114, 90], [170, 20]]} />
      <Ground y={250} fill="#7da352" />
      <Tree x={42} y={258} s={1.3} fruit={RED} />
      <path d="M36 250 q-6 -14 4 -20 q8 -6 2 -14" stroke="#4d7a2a" strokeWidth={3} fill="none" />
      <Tree x={188} y={258} s={1.3} leaf="#c95a2a" />
      <Figure x={66} y={300} h={95} robe="#f0d6b4" trim="#f0d6b4" />
      <Figure x={162} y={300} h={95} robe="#e8c8a0" trim="#e8c8a0" />
    </>
  ),
  // VII Cỗ Xe
  (p) => (
    <>
      <Sky id={`${p}s`} from="#f6e3a8" to="#cfdde3" />
      <g stroke={INK} strokeWidth={1}>{[[20, 210], [60, 200], [168, 200], [208, 210]].map(([x, h]) => <rect key={x} x={x - 14} y={H - 120 - (h - 200)} width={28} height={60} fill="#b5a68c" />)}</g>
      <path d="M40 46 H188 V70 H40Z" fill="#20345a" stroke={INK} strokeWidth={1} />
      {[56, 80, 104, 128, 152, 176].map((x) => <path key={x} d={starPath(x, 58, 5)} fill={GOLD} />)}
      <path d="M44 70 V170 M184 70 V170" stroke={GOLD_DEEP} strokeWidth={3} />
      <Figure x={114} y={170} h={110} robe="#b8bcc4" trim={GOLD} head={<Crown />} arms={[[-24, -50], [26, -50]]}><path d="M-6 -60 L0 -52 L6 -60" fill={GOLD} /></Figure>
      <rect x={52} y={160} width={124} height={70} fill="#a59a8a" stroke={INK} strokeWidth={1} />
      <circle cx={114} cy={194} r={14} fill="#c94a3a" stroke={INK} strokeWidth={1} /><path d="M100 194 h28" stroke={GOLD} strokeWidth={2} />
      {[[78, "#1a1512"], [150, CREAM]].map(([x, f]) => (
        <g key={x as number} transform={`translate(${x} 278)`} stroke={INK} strokeWidth={1}><path d="M-26 20 Q-24 -2 -6 -4 L-2 -24 Q8 -32 16 -22 L16 0 Q24 4 24 20Z" fill={f as string} /><circle cx={6} cy={-24} r={9} fill={SKIN} /></g>
      ))}
      <rect x={0} y={300} width={W} height={30} fill="#b09a6e" />
    </>
  ),
  // VIII Sức Mạnh
  (p) => (
    <>
      <Sky id={`${p}s`} from="#fbe9a8" to="#efc860" />
      <Mountains y={230} fill="#7aa0b8" peaks={[[40, 30], [114, 70], [190, 30]]} />
      <Ground y={230} fill="#89ae58" />
      <Infinity x={86} y={60} s={1.1} />
      <Figure x={86} y={290} h={170} robe="#fbf6ea" trim="#e37a4f" arms={[[30, -60], [36, -40]]} head={<path d="M-11 -98 Q0 -104 11 -98" stroke="#e37a4f" strokeWidth={3} fill="none" />} />
      <Lion x={144} y={290} s={1.05} />
      {[[60, 200], [70, 230], [100, 250]].map(([x, y]) => <Rose key={x} x={x} y={y} r={3.5} />)}
    </>
  ),
  // IX Ẩn Sĩ
  (p) => (
    <>
      <Sky id={`${p}s`} from="#121a2c" to="#2f4566" />
      {[[30, 40], [70, 24], [190, 30], [160, 70], [40, 100]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={1.2} fill="#f6ecd4" />)}
      <path d="M0 330 L0 270 L90 220 L130 200 L228 260 L228 330Z" fill="#e8edf2" stroke={INK} strokeWidth={1} />
      <path d="M90 220 L110 232 L130 200" fill="#c9d3dc" />
      <Figure x={114} y={250} h={170} robe="#7a7a80" cape="#5e5e64" arms={[[-30, -100], [24, -40]]} head={<Hood fill="#5e5e64" />}>
        <path d="M24 -40 V0" stroke="#6b4420" strokeWidth={3.5} />
      </Figure>
      <circle cx={63} cy={80} r={26} fill="#f7d978" opacity={0.25} />
      <rect x={55} y={72} width={16} height={22} rx={3} fill="#f7d978" stroke={INK} strokeWidth={1} />
      <path d={starPath(63, 83, 6, 6, 0.55)} fill="#fff7d6" />
    </>
  ),
  // X Bánh Xe Số Phận
  (p) => (
    <>
      <Sky id={`${p}s`} from="#7fa9c9" to="#3f6f99" />
      {[[34, 34], [194, 34], [34, 296], [194, 296]].map(([x, y]) => <Cloud key={`${x}${y}`} x={x} y={y} s={0.9} />)}
      {[[34, 30, "angel"], [194, 30, "eagle"], [34, 292, "bull"], [194, 292, "lion"]].map(([x, y, k]) => (
        <g key={k as string}><circle cx={x as number} cy={y as number} r={11} fill={k === "angel" ? SKIN : k === "eagle" ? "#8a6a3c" : k === "bull" ? "#a07a50" : "#d99a3d"} stroke={INK} strokeWidth={1} /><path d={`M${(x as number) - 14} ${(y as number) + 2} q14 -12 28 0`} stroke={GOLD} strokeWidth={2} fill="none" /></g>
      ))}
      <circle cx={114} cy={170} r={80} fill="#e9b45a" stroke={INK} strokeWidth={1.5} />
      <circle cx={114} cy={170} r={62} fill="#f2c14e" stroke={INK} strokeWidth={1} />
      <circle cx={114} cy={170} r={26} fill="#d9883a" stroke={INK} strokeWidth={1} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M114 170 L${114 + 62 * Math.cos((i * Math.PI) / 4)} ${170 + 62 * Math.sin((i * Math.PI) / 4)}`} stroke={INK} strokeWidth={1.2} />)}
      {["T", "A", "R", "O"].map((l, i) => <text key={l} x={114 + 71 * Math.cos((i * Math.PI) / 2 - Math.PI / 2)} y={175 + 71 * Math.sin((i * Math.PI) / 2 - Math.PI / 2)} textAnchor="middle" fontSize={13} fontFamily="serif" fill={INK}>{l}</text>)}
      <g transform="translate(114 86)" stroke={INK} strokeWidth={1}><path d="M-20 0 Q-18 -16 0 -18 Q18 -16 20 0Z" fill="#5f6b8a" /><circle cx={0} cy={-24} r={8} fill={SKIN} /><path d="M6 -28 L22 -34" stroke={INK} strokeWidth={2} /></g>
      <path d="M38 150 Q30 190 50 230 Q40 250 60 262" stroke="#d9b13a" strokeWidth={5} fill="none" />
      <path d="M176 250 Q196 210 186 170" stroke="#b5482c" strokeWidth={8} fill="none" />
    </>
  ),
  // XI Công Lý
  (p) => (
    <>
      <Sky id={`${p}s`} from="#e9c46a" to="#c98a3a" />
      <rect x={44} y={40} width={140} height={230} fill={PURPLE} />
      <Pillar x={30} y={280} h={230} fill="#9a9184" />
      <Pillar x={198} y={280} h={230} fill="#9a9184" />
      <Figure x={114} y={290} h={170} robe="#b5332a" cape={GREEN} trim={GOLD} sit head={<Crown />} arms={[[26, -120], [-30, -60]]} />
      <path d="M140 60 V156 M132 148 H148" stroke="#dfe3e8" strokeWidth={4} />
      <path d="M140 60 L144 68 H136Z" fill="#dfe3e8" />
      <g transform="translate(66 192)" stroke={GOLD_DEEP} strokeWidth={1.6} fill="none"><path d="M0 -12 V0 M-18 0 H18 M-18 0 L-24 14 H-12Z M18 0 L12 14 H24Z" /><path d="M-24 14 Q-18 20 -12 14 M12 14 Q18 20 24 14" fill={GOLD} /></g>
      <rect x={0} y={290} width={W} height={40} fill="#8d8478" />
    </>
  ),
  // XII Người Treo Ngược
  (p) => (
    <>
      <Sky id={`${p}s`} from="#d9e7c8" to="#8fb07a" />
      <g stroke={INK} strokeWidth={1}>
        <rect x={50} y={30} width={128} height={14} fill="#7a5330" />
        <rect x={107} y={30} width={14} height={290} fill="#7a5330" />
        {[[60, 30], [168, 30], [114, 300]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={8} fill="#6f9a4b" />)}
      </g>
      <g transform="translate(114 44) rotate(180)">
        <Figure x={0} y={0} h={170} robe={BLUE} trim={GOLD} arms={[[-14, -18], [14, -18]]} head={<Halo />} />
      </g>
      <path d="M114 44 V78" stroke="#c94a3a" strokeWidth={6} />
      <path d="M114 80 L132 98 L114 110" stroke="#c94a3a" strokeWidth={6} fill="none" />
      <rect x={0} y={310} width={W} height={20} fill="#5f7d44" />
    </>
  ),
  // XIII Sự Chuyển Hóa
  (p) => (
    <>
      <Sky id={`${p}s`} from="#f0b27a" to="#7d6a8a" />
      <Sun cx={114} cy={200} r={26} fill="#f7d978" ray="#f2a65a" />
      <Tower x={74} y={220} h={70} /><Tower x={154} y={220} h={70} />
      <Water y={220} fill="#6c7f9a" h={30} />
      <path d="M150 236 q16 6 32 0 l-4 6 h-24z" fill="#5b4636" stroke={INK} strokeWidth={1} />
      <Ground y={250} fill="#5a4a3a" />
      <path d="M60 300 V70" stroke="#3a2c20" strokeWidth={4} />
      <path d="M62 72 Q120 64 164 80 Q150 110 164 140 Q118 126 62 136Z" fill="#1a1512" stroke={INK} strokeWidth={1} />
      <g transform="translate(112 104)">{Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={0} cy={-9} rx={7} ry={10} fill="#fbf7ee" transform={`rotate(${i * 72})`} />)}<circle r={5} fill={GOLD} /></g>
      {[[90, 290], [130, 300], [170, 286]].map(([x, y]) => <path key={x} d={`M${x} ${y} q6 -16 12 0`} stroke="#7da352" strokeWidth={2} fill="none" />)}
    </>
  ),
  // XIV Tiết Độ
  (p) => (
    <>
      <Sky id={`${p}s`} from="#f3e6c0" to="#a9cbe0" />
      <Mountains y={200} fill="#9fb6c6" peaks={[[150, 40], [190, 90], [228, 50]]} />
      <Sun cx={190} cy={104} r={12} />
      <path d="M140 300 Q170 250 190 200" stroke="#e8d9b6" strokeWidth={6} fill="none" />
      <Ground y={250} fill="#8fb26a" />
      <Water y={262} fill="#7fb0cf" h={68} />
      <Wings x={100} y={116} s={1.15} fill="#e37a4f" />
      <Figure x={100} y={290} h={190} robe="#fbf6ea" trim={GOLD} head={<Halo />} arms={[[-34, -76], [34, -50]]}><path d={`M-6 -60 L6 -60 L0 -50Z`} fill={GOLD} /></Figure>
      <g transform="translate(64 152) scale(0.45)"><Cup /></g>
      <g transform="translate(136 176) scale(0.45)"><Cup /></g>
      <path d="M70 146 Q100 150 132 168" stroke="#7fc0e6" strokeWidth={3} fill="none" />
      {[24, 36].map((x) => <g key={x}><path d={`M${x} 300 v-20`} stroke={GREEN} strokeWidth={2} /><path d={`M${x} 280 l-4 -8 l4 3 l4 -3z`} fill="#8a6bd1" stroke={INK} strokeWidth={0.6} /></g>)}
    </>
  ),
  // XV Ác Quỷ
  (p) => (
    <>
      <Sky id={`${p}s`} from="#2a1714" to="#100a08" />
      <path d={starPath(114, 40, 16, 5, 0.38, 90)} fill="none" stroke={CREAM} strokeWidth={1.6} />
      <path d="M60 120 Q30 90 18 120 Q36 116 34 132 Q46 124 50 140Z M168 120 Q198 90 210 120 Q192 116 194 132 Q182 124 178 140Z" fill="#3a2c28" stroke="#6a5048" strokeWidth={1} />
      <Figure x={114} y={200} h={150} robe="#4a3a34" skin="#8a6a58" trim="#6a5048" sit head={<Horns />} arms={[[26, -126], [-26, -60]]} />
      <rect x={74} y={198} width={80} height={30} fill="#3a2c28" stroke="#6a5048" strokeWidth={1} />
      <path d="M88 228 Q70 260 66 270 M140 228 Q158 260 162 270" stroke="#9a8a7a" strokeWidth={1.6} fill="none" strokeDasharray="3 2" />
      <Figure x={62} y={318} h={80} robe="#c89a7a" skin="#e0b896" trim="#c89a7a" />
      <Figure x={166} y={318} h={80} robe="#d8aa8a" skin="#e8c4a2" trim="#d8aa8a" />
      <path d="M78 112 V88" stroke="#6b4420" strokeWidth={3} /><path d="M78 88 q-4 -10 0 -16 q4 6 0 16" fill="#f2a65a" />
    </>
  ),
  // XVI Tòa Tháp
  (p) => (
    <>
      <Sky id={`${p}s`} from="#141018" to="#3a3044" />
      <path d="M150 0 L126 50 L142 52 L112 108" stroke="#f7d978" strokeWidth={4} fill="none" strokeLinejoin="bevel" />
      <path d="M40 330 L70 250 L158 250 L188 330Z" fill="#4a4038" stroke={INK} strokeWidth={1} />
      <rect x={84} y={110} width={60} height={145} fill="#9a9184" stroke={INK} strokeWidth={1} />
      <path d="M78 110 H150 L144 98 H84Z" fill="#7a7266" stroke={INK} strokeWidth={1} />
      <g transform="translate(150 84) rotate(30)"><path d="M-12 6 L-13 -6 L-6 0 L0 -9 L6 0 L13 -6 L12 6Z" fill={GOLD} stroke={INK} strokeWidth={0.8} /></g>
      {[[96, 140], [124, 140], [110, 190], [96, 225]].map(([x, y]) => <g key={`${x}${y}`}><rect x={x - 6} y={y - 9} width={12} height={18} rx={5} fill="#2b2118" /><path d={`M${x - 6} ${y - 6} q6 -20 12 0`} fill="#f2763a" /></g>)}
      <g transform="translate(52 190) rotate(-150)"><Figure x={0} y={0} h={60} robe={RED} trim={GOLD} head={<Crown />} /></g>
      <g transform="translate(180 210) rotate(160)"><Figure x={0} y={0} h={60} robe={BLUE} trim={GOLD} /></g>
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${20 + (i % 7) * 30 + (i > 6 ? 14 : 0)} ${60 + Math.floor(i / 7) * 60 + (i % 3) * 18} l3 6 l-3 4 l-3 -4z`} fill="#f7d978" />)}
    </>
  ),
  // XVII Ngôi Sao
  (p) => (
    <>
      <Sky id={`${p}s`} from="#18284a" to="#4a6f9a" />
      <Star cx={114} cy={56} r={30} n={8} inner={0.4} fill="#f7d978" />
      {[[34, 40], [194, 40], [24, 96], [204, 96], [54, 130], [174, 130], [114, 120]].map(([x, y]) => <Star key={`${x}${y}`} cx={x} cy={y} r={9} n={8} inner={0.4} fill="#fbf7ee" />)}
      <Ground y={230} fill="#5f8a55" />
      <Tree x={196} y={236} s={0.9} leaf="#4a7a45" />
      <path d="M190 194 q6 -8 14 -4 q-6 2 -8 8z" fill="#c94a3a" />
      <Water y={262} fill="#5f95c0" h={68} />
      <Figure x={110} y={268} h={120} robe="#f0d6b4" trim="#f0d6b4" arms={[[-34, -50], [34, -40]]} sit />
      <g fill="#c98a4a" stroke={INK} strokeWidth={1}><path d="M60 210 q-8 0 -8 10 q0 10 8 12 h6 q4 -10 -2 -22z" /><path d="M160 222 q8 0 8 10 q0 10 -8 12 h-6 q-4 -10 2 -22z" /></g>
      <path d="M54 230 Q50 250 56 266" stroke="#bfe0f2" strokeWidth={3} fill="none" />
      <path d="M168 244 Q180 252 176 262 M168 244 Q190 248 196 256 M168 244 Q170 256 162 262" stroke="#bfe0f2" strokeWidth={2} fill="none" />
    </>
  ),
  // XVIII Mặt Trăng
  (p) => (
    <>
      <Sky id={`${p}s`} from="#1a2340" to="#5a6f8f" />
      <circle cx={114} cy={70} r={36} fill="#f2e6b8" stroke="#d9c88a" strokeWidth={2} />
      <path d="M114 34 A36 36 0 0 1 114 106 A26 36 0 0 0 114 34Z" fill="#d9c88a" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${54 + i * 15} ${120 + (i % 2) * 10} l3 6 l-3 4 l-3 -4z`} fill="#f7d978" />)}
      <Tower x={30} y={230} h={100} w={30} /><Tower x={198} y={230} h={100} w={30} />
      <Mountains y={210} fill="#4a5a72" peaks={[[80, 30], [114, 50], [150, 30]]} />
      <Ground y={230} fill="#5f7d55" />
      <path d="M104 230 Q90 260 112 280 Q130 300 114 330 H128 Q146 300 126 278 Q108 260 120 230Z" fill="#c9b78a" />
      <Water y={300} fill="#3f6f99" h={30} />
      <g transform="translate(114 304)" fill="#c95a3a" stroke={INK} strokeWidth={0.8}><ellipse cx={0} cy={0} rx={6} ry={10} /><path d="M-6 -6 l-8 -6 M6 -6 l8 -6" stroke="#c95a3a" strokeWidth={2} /></g>
      <g transform="translate(62 266)"><Dog x={0} y={0} s={1.2} fill="#e8e0d0" /></g>
      <g transform="translate(166 266) scale(-1 1)"><Dog x={0} y={0} s={1.3} fill="#8a8a8a" /></g>
    </>
  ),
  // XIX Mặt Trời
  (p) => (
    <>
      <Sky id={`${p}s`} from="#fbe08a" to="#a9d0e6" />
      <Sun cx={114} cy={74} r={38} rays={24} long={1.7} />
      <rect x={0} y={190} width={W} height={50} fill="#c9a06a" stroke={INK} strokeWidth={1} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${i * 40} 190 V240 M${i * 40 + 20} 215 H${i * 40 + 40}`} stroke="#9c7a4c" strokeWidth={1} />)}
      {[30, 70, 160, 200].map((x, i) => <Sunflower key={x} x={x} y={182 - (i % 2) * 8} s={1.1} />)}
      <Ground y={240} fill="#8fb26a" />
      <Horse x={100} y={300} s={1.2} />
      <Figure x={116} y={252} h={60} robe={SKIN} trim={SKIN} arms={[[-26, -60], [24, -40]]} head={<path d="M-10 -98 Q0 -106 10 -98" stroke={RED} strokeWidth={3} fill="none" />} />
      <path d="M100 216 V170" stroke="#6b4420" strokeWidth={2} />
      <path d="M100 170 Q76 166 60 180 Q78 186 100 186Z" fill={RED} stroke={INK} strokeWidth={0.8} />
    </>
  ),
  // XX Phán Xét
  (p) => (
    <>
      <Sky id={`${p}s`} from="#8fb8d8" to="#cfe0ea" />
      <Cloud x={114} y={110} s={2.4} />
      <Wings x={114} y={60} s={0.9} fill="#e37a4f" />
      <Figure x={114} y={100} h={60} robe="#b8c8e0" trim={GOLD} arms={[[-24, -60], [28, -66]]} />
      <path d="M128 36 L176 74 L184 62" stroke={GOLD} strokeWidth={4} fill="none" />
      <rect x={146} y={60} width={20} height={20} fill="#fbf7ee" stroke={INK} strokeWidth={0.8} />
      <path d="M156 62 V78 M148 70 H164" stroke={RED} strokeWidth={3} />
      <Mountains y={250} fill="#e8edf2" peaks={[[0, 90], [40, 120], [90, 40], [150, 50], [200, 130], [228, 100]]} />
      <Water y={250} fill="#5f8fb4" h={80} />
      {[[54, "#c8a8c0"], [114, "#e0c0a0"], [174, "#d0b090"]].map(([x, c]) => (
        <g key={x as number}><rect x={(x as number) - 22} y={290} width={44} height={22} fill="#6b5a4a" stroke={INK} strokeWidth={1} /><Figure x={x as number} y={300} h={64} robe={c as string} trim={c as string} arms={[[-26, -80], [26, -80]]} /></g>
      ))}
    </>
  ),
  // XXI Thế Giới
  (p) => (
    <>
      <Sky id={`${p}s`} from="#7fa9d6" to="#3f6f99" />
      {[[34, 40], [194, 40], [34, 290], [194, 290]].map(([x, y]) => <Cloud key={`${x}${y}`} x={x} y={y} s={0.95} />)}
      {[[34, 36, SKIN], [194, 36, "#8a6a3c"], [34, 286, "#a07a50"], [194, 286, "#d99a3d"]].map(([x, y, c]) => <circle key={`${x}${y}`} cx={x as number} cy={y as number} r={11} fill={c as string} stroke={INK} strokeWidth={1} />)}
      <ellipse cx={114} cy={168} rx={66} ry={110} fill="none" stroke="#4e7a3a" strokeWidth={14} />
      {Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        return <ellipse key={i} cx={114 + 66 * Math.cos(a)} cy={168 + 110 * Math.sin(a)} rx={4} ry={8} fill="#6f9a4b" stroke={INK} strokeWidth={0.5} transform={`rotate(${(a * 180) / Math.PI + 90} ${114 + 66 * Math.cos(a)} ${168 + 110 * Math.sin(a)})`} />;
      })}
      <path d="M100 56 l-8 -10 l14 4z M128 56 l8 -10 l-14 4z M100 280 l-8 10 l14 -4z M128 280 l8 10 l-14 -4z" fill={RED} />
      <Figure x={114} y={250} h={150} robe="#f0d6b4" trim="#f0d6b4" arms={[[-34, -84], [34, -100]]}>
        <path d="M-16 -70 Q20 -50 -10 -20 Q14 -8 16 0" stroke={PURPLE} strokeWidth={10} fill="none" />
      </Figure>
      <path d="M78 116 V140 M152 92 V116" stroke="#6b4420" strokeWidth={3} />
    </>
  ),
];

