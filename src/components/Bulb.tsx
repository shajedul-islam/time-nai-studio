import React from "react";
import {theme} from "../theme";

// Line-art bulb: thick ink outline, flat fill; warm glow rays when on. on: 0..1
export const Bulb: React.FC<{on: number; size?: number}> = ({on, size = 180}) => {
  const fill = mix(theme.bulbOff, theme.bulbOn, on);
  return (
    <svg width={size} height={size * 1.4} viewBox="-20 -20 140 180" style={{overflow: "visible"}}>
      {on > 0.05 && (
        <g stroke={theme.accent} strokeWidth={5} strokeLinecap="round" opacity={on}>
          {[-60, -30, 0, 30, 60, 120, 150, 180, 210, 240].map((a) => {
            const r1 = 62 + 4 * on;
            const r2 = 74 + 10 * on;
            const rad = ((a - 90) * Math.PI) / 180;
            return <line key={a} x1={50 + r1 * Math.cos(rad)} y1={46 + r1 * Math.sin(rad)} x2={50 + r2 * Math.cos(rad)} y2={46 + r2 * Math.sin(rad)} />;
          })}
        </g>
      )}
      <g stroke={theme.ink} strokeWidth={5} strokeLinejoin="round">
        <path d="M50 8 C26 8 12 26 12 46 C12 62 22 72 30 82 L30 96 L70 96 L70 82 C78 72 88 62 88 46 C88 26 74 8 50 8 Z" fill={fill} />
        <path d="M42 96 L42 66 Q50 52 58 66 L58 96" fill="none" strokeWidth={4} />
        <rect x="30" y="98" width="40" height="11" rx="3" fill={theme.grey} />
        <rect x="33" y="111" width="34" height="11" rx="3" fill={theme.greyDark} />
        <path d="M42 124 L58 124 L54 132 L46 132 Z" fill={theme.ink} />
      </g>
      {on > 0.3 && <path d="M28 40 Q30 24 44 18" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />}
    </svg>
  );
};

const mix = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (shift: number) => Math.round(((pa >> shift) & 255) * (1 - t) + ((pb >> shift) & 255) * t);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};
