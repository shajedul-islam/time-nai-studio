import React from "react";
import {useCurrentFrame} from "remotion";

// Boltu — bulb-head kid with a white diaper base, necktie, thin limbs, gloves, sneakers.
// Drawn in code (SVG) so he is identical in every video and fully animatable.
//
// brightness 0..1 : how "lit" the bulb is (his understanding meter)
// mood            : face + default arm pose
// talking         : animated mouth + bounce while his line plays

export type Mood = "timid" | "happy" | "confused" | "aha" | "blown";
type Pose = "idle" | "wave" | "point" | "shy" | "think" | "up";

const INK = "#3B1F3F";
const LIMB = "#5A3A5E";
const SLIM =
  "M0 10 C-34 10 -54 34 -54 62 C-54 82 -44 94 -34 104 C-28 110 -24 116 -24 124 L24 124 C24 116 28 110 34 104 C44 94 54 82 54 62 C54 34 34 10 0 10 Z";

const mix = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};
// deterministic pseudo-random for flicker
const noise = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

const Limb: React.FC<{x0: number; y0: number; x1: number; y1: number; bx: number; by: number; w?: number}> = ({x0, y0, x1, y1, bx, by, w = 11}) => {
  const d = `M${x0} ${y0} Q${(x0 + x1) / 2 + bx} ${(y0 + y1) / 2 + by} ${x1} ${y1}`;
  return (
    <>
      <path d={d} fill="none" stroke={INK} strokeWidth={w} strokeLinecap="round" />
      <path d={d} fill="none" stroke={LIMB} strokeWidth={w - 6} strokeLinecap="round" />
    </>
  );
};

const Glove: React.FC<{x: number; y: number; rot: number; point?: boolean; flip?: number}> = ({x, y, rot, point, flip = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip} 1)`} stroke={INK} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-9} y={9} width={18} height={10} rx={5} fill="#FFFFFF" />
    {point && <rect x={-2} y={-30} width={11} height={26} rx={5.5} fill="#FFFFFF" />}
    <ellipse cx={0} cy={0} rx={14} ry={12} fill="#FFFFFF" />
    <ellipse cx={-13} cy={3} rx={6} ry={5} fill="#FFFFFF" transform="rotate(-25 -13 3)" />
    {point ? <path d="M-4 -9 Q-2 -3 -4 3" fill="none" strokeWidth={2.5} /> : <path d="M-3 -10 Q-1 -4 -3 2 M5 -10 Q7 -4 5 2" fill="none" strokeWidth={2.5} />}
  </g>
);

const Sneaker: React.FC<{x: number}> = ({x}) => (
  <>
    <path
      d={`M${x - 14} 218 Q${x - 16} 204 ${x - 4} 204 L${x + 6} 204 Q${x + 20} 206 ${x + 20} 216 L${x + 20} 220 L${x - 14} 220 Z`}
      fill="#FFFFFF"
      stroke={INK}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <path d={`M${x - 14} 216 L${x + 20} 216`} stroke="#F45B6D" strokeWidth={5} />
  </>
);

// White diaper base (replaces the screw base)
const Diaper: React.FC = () => {
  const wb =
    "M-32 120 " +
    Array.from({length: 8}, (_, i) => `Q${-32 + i * 8 + 4} ${i % 2 === 0 ? 116 : 124} ${-32 + (i + 1) * 8} 120`).join(" ") +
    " L32 132 Q0 136 -32 132 Z";
  return (
    <g>
      <path d="M-31 124 Q-36 148 -24 164 Q-12 174 0 174 Q12 174 24 164 Q36 148 31 124 Z" fill="#FFFFFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-20 160 Q0 168 20 160" fill="none" stroke="#C9C2B8" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M-25 148 Q-14 152 -10 160 M25 148 Q14 152 10 160" fill="none" stroke="#C9C2B8" strokeWidth={3} strokeLinecap="round" />
      <path d={wb} fill="#FF9AA5" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-28 128 Q0 131 28 128" fill="none" stroke="#FFFFFF" strokeWidth={2} strokeDasharray="3 4" />
      {[-1, 1].map((sx) => (
        <g key={sx}>
          <rect x={sx * 34 - 7} y={130} width={14} height={13} rx={4} fill="#F45B6D" stroke={INK} strokeWidth={3.5} />
          <circle cx={sx * 34} cy={136.5} r={2.2} fill="#C9C2B8" />
        </g>
      ))}
    </g>
  );
};

const Necktie: React.FC<{wiggle: number}> = ({wiggle}) => (
  <g transform={`rotate(${wiggle} 0 122)`}>
    <path d="M-7 120 L7 120 L5 128 L-5 128 Z" fill="#3AA39C" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M-5 128 L5 128 L10 156 L0 160 L-10 156 Z" fill="#46BDB6" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-6 140 L7 134 M-8 152 L8 145" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" />
  </g>
);

const Eyes: React.FC<{dy?: number; look?: [number, number]; size?: number; sizeR?: number; blink?: boolean}> = ({dy = 0, look = [0, 0], size = 10, sizeR, blink}) => (
  <>
    {[-18, 18].map((x) => {
      const s = x > 0 && sizeR ? sizeR : size;
      if (blink) return <path key={x} d={`M${x - 9} ${64 + dy} Q${x} ${69 + dy} ${x + 9} ${64 + dy}`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />;
      return (
        <g key={x}>
          <ellipse cx={x} cy={64 + dy} rx={s} ry={s + 1} fill={INK} />
          <circle cx={x - 3 + look[0]} cy={60 + dy + look[1]} r={s * 0.38} fill="#FFFFFF" />
          <circle cx={x + 3 + look[0]} cy={68 + dy + look[1]} r={s * 0.16} fill="#FFFFFF" />
        </g>
      );
    })}
  </>
);

const POSES: Record<Pose, [number, number, number, number, number, number, number, boolean, number][]> = {
  idle: [
    [-48, 98, -58, 146, -10, 0, 15, false, 1],
    [48, 98, 58, 146, 10, 0, -15, false, -1],
  ],
  wave: [
    [-48, 96, -62, 140, -8, 4, 10, false, 1],
    [48, 92, 66, 56, 16, 10, -20, false, -1],
  ],
  point: [
    [-48, 96, -62, 140, -8, 4, 10, false, 1],
    [48, 88, 64, 40, 18, 10, 10, true, -1],
  ],
  shy: [
    [-46, 100, -26, 150, -18, 10, 30, false, 1],
    [46, 100, 26, 150, 18, 10, -30, false, -1],
  ],
  think: [
    [-48, 98, -58, 146, -10, 0, 15, false, 1],
    [48, 96, 50, 26, 26, 14, -30, false, -1],
  ],
  up: [
    [-48, 92, -66, 44, -18, 10, -10, false, 1],
    [48, 92, 66, 44, 18, 10, 10, false, -1],
  ],
};

const DEFAULT_POSE: Record<Mood, Pose> = {timid: "shy", happy: "idle", confused: "think", aha: "point", blown: "up"};

export const Boltu: React.FC<{
  size?: number; // rendered height in px
  brightness: number;
  mood: Mood;
  talking?: boolean;
  pose?: Pose;
  style?: React.CSSProperties;
}> = ({size = 260, brightness, mood, talking = false, pose, style}) => {
  const f = useCurrentFrame();
  const p = pose ?? (talking && mood === "happy" ? "wave" : DEFAULT_POSE[mood]);

  // flicker when confused, flash when mind-blown
  let b = Math.max(0, Math.min(1, brightness));
  if (mood === "confused") b = b * (0.35 + 0.65 * (noise(Math.floor(f / 2)) > 0.35 ? 1 : 0.2));
  if (mood === "blown") b = f % 6 < 3 ? 1 : 0.55;
  const glass = mood === "blown" && f % 6 < 3 ? "#FFF6CF" : mix("#EEE8DD", "#FFD83A", b);
  const full = b > 0.95 && mood !== "blown";

  const blink = mood !== "blown" && f % 96 < 4;
  const bob = Math.sin(f / 10) * 3 + (talking ? -Math.abs(Math.sin(f / 4)) * 5 : 0);
  const mouthOpen = talking ? 2 + 6 * Math.abs(Math.sin(f / 2.6)) : 0;
  const waveRot = p === "wave" ? Math.sin(f / 4) * 15 : 0;

  const face = (() => {
    const blush = (
      <>
        <ellipse cx={-30} cy={80} rx={7} ry={4} fill="#FF8FA3" opacity={0.7} />
        <ellipse cx={30} cy={80} rx={7} ry={4} fill="#FF8FA3" opacity={0.7} />
      </>
    );
    const talkMouth = <ellipse cx={0} cy={86} rx={8} ry={mouthOpen} fill={INK} />;
    switch (mood) {
      case "timid":
        return (
          <>
            <Eyes dy={4} look={[0, 3]} size={8} blink={blink} />
            {blush}
            {talking ? talkMouth : <path d="M-7 90 Q0 86 7 90" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />}
            <path d="M40 30 Q47 43 40 48 Q33 43 40 30 Z" fill="#9FD3E6" stroke={INK} strokeWidth={3} />
          </>
        );
      case "confused":
        return (
          <>
            <Eyes size={11} sizeR={6} look={[0, 0]} blink={blink} />
            {blush}
            {talking ? talkMouth : <path d="M-9 90 Q-4 86 0 90 Q4 94 9 90" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />}
          </>
        );
      case "aha":
        return (
          <>
            <Eyes dy={-2} size={11} blink={blink} />
            {blush}
            <path d={`M-13 80 Q0 ${100 + mouthOpen} 13 80 Z`} fill={INK} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
            <path d="M-7 90 Q0 85 7 90 Q0 96 -7 90 Z" fill="#FF8FA3" />
          </>
        );
      case "blown":
        return (
          <>
            <path d="M-26 56 L-10 72 M-10 56 L-26 72 M10 56 L26 72 M26 56 L10 72" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <circle cx={0} cy={90} r={7 + mouthOpen * 0.4} fill={INK} />
          </>
        );
      default:
        return (
          <>
            <Eyes blink={blink} />
            {blush}
            {talking ? (
              talkMouth
            ) : (
              <>
                <path d="M-10 82 Q0 92 10 82 Z" fill={INK} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
                <path d="M-5 87 Q0 84 5 87" fill="#FF8FA3" />
              </>
            )}
          </>
        );
    }
  })();

  return (
    <svg viewBox="-100 -30 200 270" height={size} width={(size * 200) / 270} style={{overflow: "visible", ...style}}>
      <ellipse cx={0} cy={222} rx={42} ry={6} fill="#E2DDD5" />
      <g transform={`translate(0 ${bob})`}>
        {full && <circle cx={0} cy={66} r={80} fill="#FFE9A0" opacity={0.55 + 0.1 * Math.sin(f / 6)} />}
        {full &&
          [-90, -58, -122, -152, -28].map((a) => {
            const r = (a * Math.PI) / 180;
            const pulse = 4 * Math.sin(f / 5);
            return (
              <line
                key={a}
                x1={(66 + pulse) * Math.cos(r)}
                y1={64 + (66 + pulse) * Math.sin(r)}
                x2={(84 + pulse) * Math.cos(r)}
                y2={64 + (84 + pulse) * Math.sin(r)}
                stroke="#FFB020"
                strokeWidth={6}
                strokeLinecap="round"
              />
            );
          })}
        <Limb x0={-13} y0={164} x1={-14} y1={200} bx={-2} by={0} w={12} />
        <Limb x0={13} y0={164} x1={14} y1={200} bx={2} by={0} w={12} />
        <Sneaker x={-16} />
        <Sneaker x={16} />
        {POSES[p].map(([x0, y0, x1, y1, bx, by, hr, pt, fl], i) => (
          <g key={i}>
            <Limb x0={x0} y0={y0} x1={x1} y1={y1} bx={bx} by={by} />
            <Glove x={x1} y={y1} rot={hr + (i === 1 ? waveRot : 0)} point={pt} flip={fl} />
          </g>
        ))}
        <g transform="translate(0 2)">
          <path d={SLIM} fill={glass} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          <ellipse cx={-24} cy={38} rx={9} ry={14} fill="#FFFFFF" opacity={0.75} transform="rotate(30 -24 38)" />
          {face}
          <Diaper />
        </g>
        <Necktie wiggle={talking ? Math.sin(f / 3) * 6 : 0} />
        {mood === "confused" && (
          <text x={46} y={14} fontSize={44} fontWeight={800} fill="#D4683F" stroke={INK} strokeWidth={2} transform={`rotate(${Math.sin(f / 6) * 10} 56 0)`}>
            ?
          </text>
        )}
        {mood === "blown" && (
          <g stroke="#FFB020" strokeWidth={5} strokeLinecap="round" fill="none" opacity={f % 4 < 2 ? 1 : 0.4}>
            <path d="M-46 20 L-36 34 L-46 38 L-34 54" />
            <path d="M46 20 L36 34 L46 38 L34 54" />
            <path d="M-6 -6 L0 6 L-8 8 L0 22" />
          </g>
        )}
        {mood === "blown" &&
          [0, 1, 2].map((k) => {
            const t = ((f + k * 10) % 30) / 30;
            return <circle key={k} cx={-20 + k * 20} cy={4 - t * 40} r={8 + t * 8} fill="#D3D0CA" opacity={0.8 * (1 - t)} stroke={INK} strokeWidth={2} />;
          })}
      </g>
    </svg>
  );
};
