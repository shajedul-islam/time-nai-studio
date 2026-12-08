import React from "react";
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Appliance, Beat, Bit} from "../types";
import {card, tag, theme} from "../theme";

// A real bedroom, drawn in the paper-lab style: window, tube light, ceiling fan, bed,
// mosquito machine on the wall socket, and the switchboard that controls them.
// Used whenever the dialogue talks about the room / switchboard (docs/STYLE.md "Real-life scenes on screen").

type RoomProps = Extract<Beat, {type: "room"}>;
type GridProps = Extract<Beat, {type: "roomGrid"}>;

const S = theme.ink;
const SW = 5;
const NAMES: Record<Appliance, string> = {fan: "Fan", light: "Light", machine: "মেশিন"};
const WALL = "#F1E6D8";
const FLOOR = "#E2C9AE";
const SKIN = "#C98B62";

const sumOf = (states: Bit[], values?: number[]) => states.reduce<number>((s, b, i) => s + (b ? (values?.[i] ?? 0) : 0), 0);
const isOn = (appliances: Appliance[], states: Bit[], a: Appliance) => {
  const i = appliances.indexOf(a);
  return i >= 0 && states[i] === 1;
};

// Which state the room is in at time t (seconds into the beat). A sequence steps through evenly.
export const roomStateAt = (b: Pick<RoomProps, "states" | "sequence" | "appliances" | "duration">, t: number): {states: Bit[]; step: number; stepStart: number} => {
  const seq = b.sequence && b.sequence.length ? b.sequence : [b.states ?? b.appliances.map(() => 0 as Bit)];
  const per = Math.max(0.8, (b.duration * 0.9) / seq.length);
  const step = Math.min(seq.length - 1, Math.max(0, Math.floor(t / per)));
  return {states: seq[step], step, stepStart: step * per};
};
export const roomStepSeconds = (b: Pick<RoomProps, "sequence" | "duration">) => Math.max(0.8, (b.duration * 0.9) / Math.max(1, b.sequence?.length ?? 1));

// ---------- pieces ----------

const Fan: React.FC<{cx: number; cy: number; r: number; on: boolean; frame: number}> = ({cx, cy, r, on, frame}) => {
  const angle = on ? (frame * 31) % 360 : 18;
  return (
    <g>
      <line x1={cx} y1={0} x2={cx} y2={cy} stroke={S} strokeWidth={SW} />
      <g transform={`translate(${cx} ${cy}) scale(1 0.36)`}>
        {on && <circle r={r * 1.05} fill={theme.grey} opacity={0.35} />}
        <g transform={`rotate(${angle})`}>
          {[0, 120, 240].map((a) => (
            <ellipse key={a} cx={r / 2} cy={0} rx={r / 2} ry={r * 0.16} transform={`rotate(${a})`} fill="#B98B5E" stroke={S} strokeWidth={SW * 1.6} opacity={on ? 0.75 : 1} />
          ))}
        </g>
      </g>
      <ellipse cx={cx} cy={cy} rx={r * 0.2} ry={r * 0.12} fill={theme.greyDark} stroke={S} strokeWidth={SW} />
    </g>
  );
};

const TubeLight: React.FC<{x: number; y: number; w: number; on: boolean}> = ({x, y, w, on}) => (
  <g>
    <rect x={x} y={y} width={w} height={20} rx={6} fill={theme.grey} stroke={S} strokeWidth={SW} />
    <rect x={x + 12} y={y + 18} width={w - 24} height={14} rx={7} fill={on ? "#FFF6C8" : theme.bulbOff} stroke={S} strokeWidth={4} />
  </g>
);

const Window: React.FC<{x: number; y: number; w: number; h: number; night: boolean; frame: number}> = ({x, y, w, h, night, frame}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={night ? "#2E3550" : "#BFE3EE"} stroke={S} strokeWidth={SW} />
    {night ? (
      <>
        <circle cx={x + w * 0.7} cy={y + h * 0.3} r={16} fill="#F3E8C6" stroke={S} strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={x + 18 + i * 34} cy={y + 24 + ((i * 37) % 60)} r={2.5} fill="#FFFFFF" opacity={0.4 + 0.5 * Math.abs(Math.sin(frame / 18 + i))} />
        ))}
      </>
    ) : (
      <circle cx={x + w * 0.72} cy={y + h * 0.3} r={18} fill="#FFD66B" stroke={S} strokeWidth={3} />
    )}
    <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={S} strokeWidth={4} />
    <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={S} strokeWidth={4} />
    <rect x={x - 10} y={y + h} width={w + 20} height={12} fill={theme.sand} stroke={S} strokeWidth={4} />
  </g>
);

const Bed: React.FC<{sleeper: boolean; frame: number}> = ({sleeper, frame}) => (
  <g stroke={S} strokeWidth={SW} strokeLinejoin="round">
    <rect x={30} y={350} width={28} height={140} rx={6} fill="#B98B5E" />
    <rect x={40} y={420} width={300} height={56} rx={6} fill="#C99A6B" />
    <rect x={52} y={396} width={286} height={30} rx={8} fill="#FFFFFF" />
    <ellipse cx={100} cy={394} rx={38} ry={15} fill={theme.peach} />
    {sleeper && (
      <>
        <circle cx={104} cy={378} r={19} fill={SKIN} />
        <path d="M86 372 Q92 354 108 357 Q124 358 122 372 Q108 365 86 372 Z" fill={S} />
        <path d="M96 380 q4 3 8 0" fill="none" strokeWidth={3} />
        {[0, 1, 2].map((i) => {
          const p = ((frame / 40 + i / 3) % 1);
          return (
            <text key={i} x={130 + i * 22 + p * 20} y={350 - p * 60 - i * 12} fontFamily={theme.mono} fontWeight={800} fontSize={22 + i * 6} fill={S} stroke="none" opacity={1 - p}>
              z
            </text>
          );
        })}
      </>
    )}
    <path d={sleeper ? "M120 392 Q150 372 200 386 L338 386 L338 430 L112 430 Z" : "M150 398 L338 398 L338 430 L150 430 Z"} fill="#7FB7B0" />
  </g>
);

const Machine: React.FC<{x: number; y: number; on: boolean; frame: number}> = ({x, y, on, frame}) => (
  <g stroke={S} strokeWidth={4} strokeLinejoin="round">
    <rect x={x} y={y + 8} width={56} height={56} rx={6} fill="#FFFFFF" />
    <rect x={x + 6} y={y} width={44} height={48} rx={9} fill="#E9EEF2" />
    <rect x={x + 12} y={y + 46} width={32} height={40} rx={7} fill="#9ED3C7" />
    {on && <circle cx={x + 28} cy={y + 14} r={14} fill="#FF7A45" opacity={0.3} stroke="none" />}
    <circle cx={x + 28} cy={y + 14} r={6} fill={on ? "#FF6B3D" : "#B8B4AE"} />
    {on &&
      [0, 1].map((i) => {
        const p = (frame / 45 + i / 2) % 1;
        return (
          <path
            key={i}
            d={`M${x + 22 + i * 12} ${y - 4 - p * 50} q-8 -10 0 -20 q8 -10 0 -20`}
            fill="none"
            stroke={theme.greyDark}
            strokeWidth={3}
            opacity={0.7 * (1 - p)}
          />
        );
      })}
  </g>
);

// Switchboard on the wall. BD convention: rocker pressed at the bottom = ON (with a small red neon dot).
const Switchboard: React.FC<{
  x: number;
  y: number;
  appliances: Appliance[];
  states: Bit[];
  values?: number[];
  showBits?: boolean;
  flipFrame: number;
  frame: number;
  fps: number;
}> = ({x, y, appliances, states, values, showBits, flipFrame, frame, fps}) => {
  const n = appliances.length;
  const gap = 78;
  const w = 36 + n * gap;
  const pulse = spring({frame: frame - flipFrame, fps, config: {damping: 14}});
  return (
    <g>
      <rect x={x} y={y} width={w} height={150} rx={14} fill="#FFFFFF" stroke={S} strokeWidth={SW} />
      {appliances.map((a, i) => {
        const on = states[i] === 1;
        const sx = x + 24 + i * gap;
        return (
          <g key={a}>
            <text x={sx + 27} y={y + 30} textAnchor="middle" fontFamily={theme.font} fontWeight={700} fontSize={22} fill={S}>
              {NAMES[a]}
            </text>
            <circle cx={sx + 27} cy={y + 46} r={5} fill={on ? "#FF4D2E" : theme.grey} stroke={S} strokeWidth={2} />
            <rect x={sx} y={y + 58} width={54} height={78} rx={8} fill={theme.bulbOff} stroke={S} strokeWidth={4} />
            <rect x={sx + 6} y={on ? y + 98 : y + 64} width={42} height={32} rx={6} fill={on ? theme.accent : "#FFFFFF"} stroke={S} strokeWidth={3} />
            {on && pulse < 0.98 && <circle cx={sx + 27} cy={y + 97} r={20 + 30 * pulse} fill="none" stroke={theme.accent} strokeWidth={4} opacity={1 - pulse} />}
            {values && (
              <g>
                <line x1={sx + 27} y1={y + 150} x2={sx + 27} y2={y + 170} stroke={S} strokeWidth={3} />
                <rect x={sx + 2} y={y + 168} width={50} height={40} rx={8} fill={on ? theme.peach : "#FFFFFF"} stroke={on ? theme.accent : S} strokeWidth={4} />
                <text x={sx + 27} y={y + 198} textAnchor="middle" fontFamily={theme.mono} fontWeight={800} fontSize={28} fill={S}>
                  {values[i]}
                </text>
              </g>
            )}
            {showBits && (
              <text x={sx + 27} y={y + (values ? 262 : 210)} textAnchor="middle" fontFamily={theme.mono} fontWeight={800} fontSize={56} fill={on ? theme.accent : theme.greyDark}>
                {on ? 1 : 0}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
};

// ---------- the big room ----------

export const RoomBeat: React.FC<RoomProps> = (b) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const {states, stepStart} = roomStateAt(b, t);
  const intro = spring({frame, fps, config: {damping: 14}});
  const lightOn = isOn(b.appliances, states, "light");
  const fanOn = isOn(b.appliances, states, "fan");
  const machineOn = isOn(b.appliances, states, "machine");
  const night = !!b.night;
  const dark = night ? (lightOn ? 0 : 0.5) : lightOn ? 0 : 0.12;
  const sum = sumOf(states, b.values);
  const onValues = states.map((s, i) => (s ? b.values?.[i] ?? 0 : 0));
  const sumIn = spring({frame: frame - Math.round(fps * 0.6), fps, config: {damping: 10}});

  return (
    <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
      <div style={{...card, overflow: "hidden", padding: 0, width: 740, transform: `scale(${0.9 + 0.1 * intro})`, opacity: intro}}>
        <svg width={730} height={630} viewBox="0 0 720 620" style={{display: "block"}}>
          <rect x={0} y={0} width={720} height={490} fill={WALL} />
          <rect x={0} y={490} width={720} height={130} fill={FLOOR} />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={i * 160 + 40} y1={490} x2={i * 160 - 20} y2={620} stroke="#C9AC8C" strokeWidth={3} />
          ))}
          <line x1={0} y1={490} x2={720} y2={490} stroke={S} strokeWidth={SW} />
          {lightOn && <ellipse cx={330} cy={150} rx={300} ry={210} fill="#FFE9A6" opacity={0.45} />}
          <Window x={40} y={90} w={170} h={150} night={night} frame={frame} />
          {b.appliances.includes("light") && <TubeLight x={250} y={56} w={200} on={lightOn} />}
          <Bed sleeper={!!b.sleeper} frame={frame} />
          {b.appliances.includes("machine") && <Machine x={372} y={404} on={machineOn} frame={frame} />}
          {dark > 0 && <rect x={0} y={0} width={720} height={620} fill="#141828" opacity={dark} />}
          {b.appliances.includes("fan") && <Fan cx={560} cy={110} r={120} on={fanOn} frame={frame} />}
          {machineOn && dark > 0 && <circle cx={400} cy={418} r={7} fill="#FF6B3D" />}
          <Switchboard
            x={720 - 36 - b.appliances.length * 78 - 20}
            y={210}
            appliances={b.appliances}
            states={states}
            values={b.values}
            showBits={b.showBits}
            flipFrame={Math.round(stepStart * fps)}
            frame={frame}
            fps={fps}
          />
        </svg>
      </div>
      {(b.label || (b.showSum && b.values)) && (
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 16, marginTop: 22}}>
          {b.showSum && b.values && (
            <div style={{...card, fontFamily: theme.mono, fontWeight: 800, fontSize: 56, padding: "6px 30px", opacity: sumIn, transform: `scale(${0.5 + 0.5 * sumIn})`}}>
              {onValues.join(" + ")} = <span style={{color: theme.accent, fontSize: 72}}>{sum}</span>
            </div>
          )}
          {b.label && <div style={{...tag(theme.ink), fontSize: 30, fontFamily: theme.font, letterSpacing: 0, textTransform: "none"}}>{b.label}</div>}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------- a grid of small rooms ----------

const MiniRoom: React.FC<{appliances: Appliance[]; states: Bit[]; frame: number}> = ({appliances, states, frame}) => {
  const lightOn = isOn(appliances, states, "light");
  const fanOn = isOn(appliances, states, "fan");
  const machineOn = isOn(appliances, states, "machine");
  return (
    <svg width="100%" viewBox="0 0 200 130" style={{display: "block"}}>
      <rect x={0} y={0} width={200} height={104} fill={WALL} />
      <rect x={0} y={104} width={200} height={26} fill={FLOOR} />
      {lightOn && <ellipse cx={60} cy={40} rx={90} ry={60} fill="#FFE9A6" opacity={0.55} />}
      {appliances.includes("light") && (
        <g>
          <rect x={22} y={14} width={76} height={9} rx={4} fill={theme.grey} stroke={S} strokeWidth={3} />
          <rect x={28} y={22} width={64} height={8} rx={4} fill={lightOn ? "#FFF6C8" : theme.bulbOff} stroke={S} strokeWidth={2.5} />
        </g>
      )}
      {appliances.includes("machine") && (
        <g stroke={S} strokeWidth={2.5}>
          <rect x={92} y={74} width={22} height={24} rx={5} fill="#E9EEF2" />
          <rect x={96} y={96} width={14} height={14} rx={3} fill="#9ED3C7" />
          <circle cx={103} cy={81} r={4} fill={machineOn ? "#FF6B3D" : "#B8B4AE"} />
        </g>
      )}
      {!lightOn && <rect x={0} y={0} width={200} height={130} fill="#141828" opacity={0.22} />}
      {appliances.includes("fan") && <Fan cx={155} cy={34} r={40} on={fanOn} frame={frame} />}
    </svg>
  );
};

export const gridRooms = (b: Pick<GridProps, "rooms" | "appliances">) =>
  b.rooms ??
  Array.from({length: 2 ** b.appliances.length}, (_, k) => ({
    states: k.toString(2).padStart(b.appliances.length, "0").split("").map((c) => (c === "1" ? 1 : 0)) as Bit[],
    label: undefined as string | undefined,
  }));
export const gridStagger = (b: Pick<GridProps, "rooms" | "appliances" | "duration">, fps: number) =>
  Math.max(6, Math.min(30, Math.floor((b.duration * fps * 0.6) / gridRooms(b).length)));

export const RoomGridBeat: React.FC<GridProps> = (b) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rooms = gridRooms(b);
  const per = gridStagger(b, fps);
  const cols = rooms.length <= 4 ? 2 : 4;
  const cardW = cols === 2 ? 330 : 168;
  const allIn = frame >= per * rooms.length;
  const verdictIn = spring({frame: frame - per * rooms.length - 6, fps, config: {damping: 10}});
  const sums = rooms.map((r) => sumOf(r.states, b.values));

  return (
    <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
      <div style={{display: "grid", gridTemplateColumns: `repeat(${cols}, ${cardW}px)`, gap: cols === 2 ? 22 : 12}}>
        {rooms.map((r, i) => {
          const s = spring({frame: frame - i * per, fps, config: {damping: 11}});
          const visible = frame >= i * per;
          const clash = b.verdict === "clash" && allIn;
          return (
            <div
              key={i}
              style={{
                ...card,
                overflow: "hidden",
                padding: 0,
                opacity: visible ? s : 0,
                transform: `scale(${0.7 + 0.3 * s})`,
                borderColor: clash ? "#D63B2F" : theme.ink,
              }}
            >
              <MiniRoom appliances={b.appliances} states={r.states} frame={frame} />
              <div style={{display: "flex", justifyContent: "center", alignItems: "baseline", gap: 10, padding: "4px 6px 8px", borderTop: `4px solid ${theme.ink}`, background: theme.sand}}>
                <span style={{fontFamily: theme.mono, fontWeight: 800, fontSize: cols === 2 ? 40 : 28}}>{r.states.join("")}</span>
                {b.values && b.showSum && (
                  <span style={{fontFamily: theme.mono, fontWeight: 800, fontSize: cols === 2 ? 44 : 32, color: theme.accent}}>= {sums[i]}</span>
                )}
              </div>
              {r.label && <div style={{textAlign: "center", fontSize: cols === 2 ? 32 : 24, fontWeight: 700, padding: "4px 6px 8px", lineHeight: 1.15}}>{r.label}</div>}
            </div>
          );
        })}
      </div>
      {b.verdict && allIn && (
        <div
          style={{
            ...tag(b.verdict === "clash" ? "#D63B2F" : "#2E9E6A"),
            fontSize: 34,
            fontFamily: theme.font,
            letterSpacing: 0,
            textTransform: "none",
            marginTop: 26,
            transform: `scale(${verdictIn})`,
          }}
        >
          {b.verdict === "clash" ? "✗ একই সংখ্যা!" : "✓ সব আলাদা"}
        </div>
      )}
      {b.label && <div style={{...tag(theme.ink), fontSize: 30, fontFamily: theme.font, letterSpacing: 0, textTransform: "none", marginTop: 20}}>{b.label}</div>}
    </AbsoluteFill>
  );
};
