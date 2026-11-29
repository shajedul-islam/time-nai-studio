import React from "react";
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Beat} from "../types";
import {card, tag, theme} from "../theme";

type Props = Extract<Beat, {type: "torchStory"}>;

const FLASH_ON = 0.35; // seconds (sfx.ts uses the same 0.65s cycle)
const FLASH_GAP = 0.3;
const S = theme.ink;
const SW = 5;

const torchState = (signals: Props["signals"], side: "left" | "right", t: number) => {
  for (const s of signals ?? []) {
    if (s.side !== side) continue;
    const local = t - s.at;
    const span = s.count * (FLASH_ON + FLASH_GAP);
    if (local >= 0 && local < span + 0.8) {
      const on = local < span && local % (FLASH_ON + FLASH_GAP) < FLASH_ON;
      return {on, active: s};
    }
  }
  return {on: false, active: null as null | {count: number}};
};

// Flat line-art building. kidWin = which window (col) on row 2 holds the kid.
const Building: React.FC<{x: number; kidCol: number; lit: boolean}> = ({x, kidCol, lit}) => (
  <g>
    <rect x={x} y={150} width={230} height={560} fill={theme.sand} stroke={S} strokeWidth={SW} />
    <rect x={x - 10} y={136} width={250} height={22} fill={theme.grey} stroke={S} strokeWidth={SW} />
    {Array.from({length: 5}).map((_, r) =>
      Array.from({length: 2}).map((__, c) => {
        const kid = r === 1 && c === kidCol;
        return (
          <rect
            key={`${r}-${c}`}
            x={x + 26 + c * 104}
            y={190 + r * 100}
            width={76}
            height={70}
            rx={4}
            fill={kid ? (lit ? "#FCE7B2" : "#F3E3C6") : (r + c) % 3 === 0 ? "#F6D98E" : theme.night}
            stroke={S}
            strokeWidth={SW}
          />
        );
      }),
    )}
  </g>
);

// Flat illustrated kid peeking from a window, holding a torch.
const Kid: React.FC<{cx: number; cy: number; torchOn: boolean; dir: 1 | -1; shirt: string; girl?: boolean}> = ({cx, cy, torchOn, dir, shirt, girl}) => (
  <g stroke={S} strokeWidth={4} strokeLinejoin="round">
    {torchOn && <polygon points={`${cx + dir * 30},${cy + 14} ${cx + dir * 300},${cy - 60} ${cx + dir * 300},${cy + 90}`} fill={theme.bulbOn} opacity={0.55} stroke="none" />}
    <path d={`M${cx - 24},${cy + 34} Q${cx},${cy + 6} ${cx + 24},${cy + 34} Z`} fill={shirt} />
    <circle cx={cx} cy={cy - 2} r={17} fill="#C98B62" />
    {girl ? (
      <path d={`M${cx - 19},${cy - 2} Q${cx - 18},${cy - 24} ${cx},${cy - 22} Q${cx + 18},${cy - 24} ${cx + 19},${cy - 2} L${cx + 24},${cy + 18} L${cx + 14},${cy + 4} Q${cx},${cy - 12} ${cx - 14},${cy + 4} L${cx - 24},${cy + 18} Z`} fill={S} />
    ) : (
      <path d={`M${cx - 18},${cy - 6} Q${cx - 12},${cy - 26} ${cx + 4},${cy - 22} Q${cx + 20},${cy - 22} ${cx + 18},${cy - 6} Q${cx + 4},${cy - 14} ${cx - 18},${cy - 6} Z`} fill={S} />
    )}
    <circle cx={cx - 6} cy={cy} r={2.5} fill={S} stroke="none" />
    <circle cx={cx + 6} cy={cy} r={2.5} fill={S} stroke="none" />
    <rect x={dir > 0 ? cx + 14 : cx - 34} y={cy + 8} width={20} height={11} rx={3} fill={theme.greyDark} />
    <circle cx={cx + dir * 34} cy={cy + 13} r={torchOn ? 8 : 4} fill={torchOn ? "#FFF4C2" : theme.grey} />
  </g>
);

export const TorchStory: React.FC<Props> = ({names, bubble, signals, codebook}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const left = torchState(signals, "left", t);
  const right = torchState(signals, "right", t);
  const activeCount = left.active?.count ?? right.active?.count ?? null;
  const intro = spring({frame, fps, config: {damping: 14}});
  const bubbleIn = spring({frame: frame - 12, fps, config: {damping: 10}});
  const L = {cx: 20 + 26 + 104 + 38, cy: 190 + 100 + 40}; // left building x=20, col 1
  const R = {cx: 500 + 26 + 38, cy: 190 + 100 + 40}; // right building x=500, col 0

  return (
    <AbsoluteFill style={{alignItems: "center", justifyContent: codebook ? "flex-start" : "center", paddingTop: codebook ? 10 : 0}}>
      <div style={{...card, position: "relative", overflow: "hidden", width: 740, transform: `scale(${0.9 + 0.1 * intro})`, opacity: intro, padding: 0}}>
        <svg width={730} height={codebook ? 520 : 700} viewBox="0 100 750 640" preserveAspectRatio="xMidYMid slice" style={{display: "block"}}>
          <rect x={0} y={0} width={750} height={760} fill="#3A3F52" />
          {Array.from({length: 18}).map((_, i) => (
            <circle key={i} cx={(i * 389) % 750} cy={110 + ((i * 97) % 120)} r={3} fill="#FFFFFF" opacity={0.3 + 0.5 * Math.abs(Math.sin(frame / 20 + i))} />
          ))}
          <circle cx={375} cy={150} r={34} fill="#F3E8C6" stroke={S} strokeWidth={SW} />
          <Building x={20} kidCol={1} lit={right.on} />
          <Building x={500} kidCol={0} lit={left.on} />
          <Kid cx={L.cx} cy={L.cy} torchOn={left.on} dir={1} shirt="#4BA3A3" />
          <Kid cx={R.cx} cy={R.cy} torchOn={right.on} dir={-1} shirt={theme.accent} girl />
          {bubble && (
            <g opacity={bubbleIn} transform={`translate(375 ${470}) scale(${0.7 + 0.3 * bubbleIn}) translate(-375 -470)`}>
              <rect x={150} y={420} width={450} height={96} rx={20} fill="#FFFFFF" stroke={S} strokeWidth={SW} />
              <path d="M240 512 L222 548 L272 512" fill="#FFFFFF" stroke={S} strokeWidth={SW} strokeLinejoin="round" />
              <text x={375} y={482} textAnchor="middle" fontFamily={theme.font} fontSize={40} fontWeight={700} fill={S}>
                {bubble}
              </text>
            </g>
          )}
        </svg>
        {names && (
          <div style={{position: "absolute", top: 16, left: 20, right: 20, display: "flex", justifyContent: "space-between"}}>
            <span style={{...tag("#4BA3A3"), fontSize: 30, fontFamily: theme.font, letterSpacing: 0}}>{names[0]}</span>
            <span style={{...tag(), fontSize: 30, fontFamily: theme.font, letterSpacing: 0}}>{names[1]}</span>
          </div>
        )}
      </div>

      {codebook && (
        <div style={{display: "flex", flexDirection: "column", gap: 14, marginTop: 26, width: 700}}>
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <span style={{fontFamily: theme.mono, fontWeight: 800, fontSize: 34}}>SECRET CODE</span>
            <span style={{...tag(), fontSize: 24}}>{codebook.length} signals</span>
          </div>
          {codebook.map((c) => {
            const hot = activeCount === c.flashes;
            return (
              <div
                key={c.flashes}
                style={{
                  ...card,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  padding: "8px 20px",
                  fontSize: 38,
                  fontWeight: 700,
                  background: hot ? theme.peach : "#FFFFFF",
                  borderColor: hot ? theme.accent : theme.ink,
                  transform: `scale(${hot ? 1.04 : 1})`,
                }}
              >
                <span style={{display: "flex", gap: 6, minWidth: 130}}>
                  {Array.from({length: c.flashes}).map((_, k) => (
                    <span key={k} style={{width: 30, height: 30, borderRadius: 15, background: theme.bulbOn, border: `4px solid ${theme.ink}`}} />
                  ))}
                </span>
                <span>{c.meaning}</span>
              </div>
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};
