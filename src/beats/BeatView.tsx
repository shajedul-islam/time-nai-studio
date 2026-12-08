import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Beat, Bit} from "../types";
import {card, tag, theme} from "../theme";
import {Bulb} from "../components/Bulb";
import {TorchStory} from "./TorchStory";
import {RoomBeat, RoomGridBeat} from "./Room";
import {Boltu, Mood} from "../components/Boltu";

export type BoltuState = {brightness: number; mood: Mood; talking: boolean};

// Stage is 750x990 (right of the presenter). Everything centres inside it.
const Stage: React.FC<{children: React.ReactNode}> = ({children}) => (
  <AbsoluteFill style={{alignItems: "center", justifyContent: "center", padding: 20}}>{children}</AbsoluteFill>
);

const headline = `${theme.mono}, ${theme.font}`; // stencil-like mono for Latin, Bangla falls back

const useIn = (delayFrames = 0, damping = 11) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delayFrames, fps, config: {damping}});
};

// "● ● ● ◉ ○" step indicator like the reference
const Dots: React.FC<{count: number; active: number}> = ({count, active}) => (
  <div style={{display: "flex", gap: 22, marginTop: 34}}>
    {Array.from({length: count}, (_, i) => (
      <div
        key={i}
        style={{
          width: 26,
          height: 26,
          borderRadius: 13,
          border: `4px solid ${theme.ink}`,
          background: i < active ? theme.ink : i === active ? theme.accent : "transparent",
        }}
      />
    ))}
  </div>
);

export const BeatView: React.FC<{beat: Beat; boltu: BoltuState}> = ({beat, boltu}) => {
  switch (beat.type) {
    case "question":
      return <BigBoltu boltu={boltu} bubble={beat.text ?? "?"} />;
    case "aha":
      return <BigBoltu boltu={{...boltu, brightness: 1, mood: "aha"}} bubble={beat.text} />;
    case "title":
      return <TitleBeat {...beat} />;
    case "bulbs":
      return <BulbsBeat {...beat} />;
    case "combos":
      return <CombosBeat bulbs={beat.bulbs} meanings={beat.meanings} />;
    case "torchStory":
      return <TorchStory {...beat} />;
    case "room":
      return <RoomBeat {...beat} />;
    case "roomGrid":
      return <RoomGridBeat {...beat} />;
    case "text":
      return <TextBeat text={beat.text} sub={beat.sub} emoji={beat.emoji} />;
    case "binaryRain":
      return <BinaryRainBeat text={beat.text} />;
    case "outro":
      return <OutroBeat next={beat.next} series={beat.series} />;
  }
};

const TitleBeat: React.FC<{kicker?: string; title: string; subtitle?: string}> = ({kicker, title, subtitle}) => {
  const a = useIn();
  const b = useIn(10);
  return (
    <Stage>
      {kicker && <div style={{...tag(), fontSize: 30, transform: `rotate(-3deg) scale(${a})`}}>{kicker}</div>}
      <div style={{fontFamily: headline, fontSize: 92, fontWeight: 800, textAlign: "center", lineHeight: 1.15, marginTop: 24, opacity: a, transform: `translateY(${(1 - a) * 40}px)`}}>
        {title}
      </div>
      {subtitle && <div style={{fontSize: 50, marginTop: 24, opacity: b, color: theme.accent, fontWeight: 700}}>{subtitle}</div>}
    </Stage>
  );
};

const BulbsBeat: React.FC<Extract<Beat, {type: "bulbs"}>> = ({states, blink, showBits, placeValues, showSum, label, duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const n = states.length;
  const size = n <= 1 ? 280 : n <= 3 ? 170 : 110;

  const current: Bit[] = blink ? states.map(() => (Math.floor(frame / fps) % 2 === 0 ? 1 : 0)) : states;
  const sumIn = spring({frame: frame - Math.round(duration * fps * 0.5), fps, config: {damping: 10}});
  const values = states.map((_, i) => 2 ** (n - 1 - i));
  const total = states.reduce<number>((s, b, i) => s + b * values[i], 0);

  return (
    <Stage>
      {placeValues && <div style={{...tag(theme.ink), fontSize: 26, marginBottom: 26}}>Place value</div>}
      <div style={{display: "flex", gap: 30, alignItems: "flex-end"}}>
        {current.map((bit, i) => {
          const on = blink ? bit : bit * spring({frame: frame - 6 - i * 8, fps, config: {damping: 12}});
          const drop = spring({frame: frame - i * 5, fps, config: {damping: 12}});
          return (
            <div key={i} style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 10, transform: `translateY(${(1 - drop) * -200}px)`, opacity: drop}}>
              {placeValues && <div style={{...card, fontFamily: theme.mono, fontWeight: 800, fontSize: 44, padding: "2px 22px", boxShadow: "none"}}>{values[i]}</div>}
              <Bulb on={on} size={size} />
              {showBits && (
                <div style={{fontFamily: theme.mono, fontWeight: 800, fontSize: 96, color: bit ? theme.accent : theme.greyDark, lineHeight: 1}}>{bit}</div>
              )}
            </div>
          );
        })}
      </div>
      {label && <div style={{...tag(theme.ink), fontSize: 34, marginTop: 34}}>{label}</div>}
      {showSum && (
        <div style={{...card, fontFamily: theme.mono, fontWeight: 800, fontSize: 64, marginTop: 36, padding: "10px 34px", opacity: sumIn, transform: `scale(${0.5 + 0.5 * sumIn})`}}>
          {states.map((b, i) => (b ? values[i] : 0)).join(" + ")} = <span style={{color: theme.accent, fontSize: 84}}>{total}</span>
        </div>
      )}
    </Stage>
  );
};

const CombosBeat: React.FC<{bulbs: number; meanings?: string[]}> = ({bulbs, meanings}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const count = 2 ** bulbs;
  const combos = Array.from({length: count}, (_, k) => k.toString(2).padStart(bulbs, "0"));
  const per = meanings ? 30 : 10;
  const shown = Math.min(count, Math.floor(frame / per) + 1);
  const small = count > 4;

  return (
    <Stage>
      <div style={{display: "flex", width: "100%", justifyContent: "space-between", alignItems: "center", marginBottom: 20}}>
        <div style={{fontFamily: headline, fontWeight: 800, fontSize: 40}}>{bulbs} BULBS</div>
        <div style={{...tag(), fontSize: 28}}>
          {shown}/{count}
        </div>
      </div>
      <div style={{display: "grid", gridTemplateColumns: `repeat(${small ? 4 : 2}, 1fr)`, gap: small ? 14 : 22, width: "100%"}}>
        {combos.map((c, i) => {
          const s = spring({frame: frame - i * per, fps, config: {damping: 11}});
          const visible = i < shown;
          const latest = i === shown - 1;
          return (
            <div
              key={c}
              style={{
                ...card,
                overflow: "hidden",
                border: visible ? card.border : `4px dashed ${theme.greyDark}`,
                boxShadow: visible ? card.boxShadow : "none",
                background: visible ? "#FFFFFF" : "transparent",
                transform: visible ? `scale(${0.7 + 0.3 * s})` : "none",
                outline: latest ? `4px solid ${theme.accent}` : "none",
                outlineOffset: 4,
              }}
            >
              <div style={{background: visible ? theme.sand : "transparent", borderBottom: visible ? `4px solid ${theme.ink}` : "none", padding: "4px 14px", fontFamily: theme.mono, fontWeight: 800, fontSize: small ? 30 : 40, opacity: visible ? 1 : 0.4}}>
                {c}
              </div>
              <div style={{display: "flex", justifyContent: "center", gap: 2, padding: small ? "6px 0" : "10px 0", opacity: visible ? 1 : 0}}>
                {c.split("").map((ch, j) => (
                  <Bulb key={j} on={ch === "1" ? 1 : 0} size={small ? 40 : 62} />
                ))}
              </div>
              {meanings?.[i] && visible && <div style={{textAlign: "center", fontSize: 36, fontWeight: 700, paddingBottom: 10}}>{meanings[i]}</div>}
            </div>
          );
        })}
      </div>
      <div style={{fontFamily: theme.mono, fontWeight: 800, fontSize: 54, marginTop: 34}}>
        2<sup>{bulbs}</sup> = <span style={{color: theme.accent}}>{count}</span>
      </div>
    </Stage>
  );
};

const TextBeat: React.FC<{text: string; sub?: string; emoji?: string}> = ({text, sub, emoji}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(" ");
  const e = useIn(0, 8);
  return (
    <Stage>
      {emoji && <div style={{fontSize: 170, transform: `scale(${e}) rotate(${(1 - e) * -30 + Math.sin(frame / 8) * 5}deg)`, marginBottom: 10}}>{emoji}</div>}
      <div style={{fontFamily: headline, fontSize: 76, fontWeight: 800, textAlign: "center", lineHeight: 1.2}}>
        {words.map((w, i) => {
          const s = spring({frame: frame - 4 - i * 4, fps, config: {damping: 10}});
          return (
            <span key={i} style={{display: "inline-block", opacity: s, transform: `translateY(${(1 - s) * 40}px)`, marginRight: 20}}>
              {w}
            </span>
          );
        })}
      </div>
      {sub && (
        <div style={{...tag(), fontSize: 30, marginTop: 30, opacity: interpolate(frame, [20, 30], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}}>
          {sub}
        </div>
      )}
    </Stage>
  );
};

const BinaryRainBeat: React.FC<{text?: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = useIn(8, 10);
  const items = ["TEXT", "PHOTO", "VIDEO"];
  return (
    <AbsoluteFill style={{overflow: "hidden"}}>
      {Array.from({length: 12}, (_, c) => {
        const speed = 5 + ((c * 7) % 5) * 2;
        const y = ((frame * speed + c * 137) % 1300) - 400;
        return (
          <div
            key={c}
            style={{position: "absolute", left: c * 63 + 8, top: y, fontFamily: theme.mono, fontWeight: 800, fontSize: 38, color: c % 4 === 0 ? theme.accent : theme.grey, lineHeight: 1.1, whiteSpace: "pre"}}
          >
            {Array.from({length: 12}, (_, r) => (c * 31 + r * 17 + Math.floor(frame / 6)) % 2).join("\n")}
          </div>
        );
      })}
      <AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
        <div style={{display: "flex", gap: 16, marginBottom: 26}}>
          {items.map((it, i) => {
            const s = spring({frame: frame - 4 - i * 6, fps, config: {damping: 10}});
            return (
              <div key={it} style={{...tag(theme.ink), fontSize: 30, transform: `scale(${s})`}}>
                {it}
              </div>
            );
          })}
        </div>
        {text && (
          <div style={{...card, padding: "28px 44px", fontSize: 64, fontWeight: 700, whiteSpace: "pre-line", textAlign: "center", opacity: a, transform: `scale(${0.6 + 0.4 * a})`}}>
            {text}
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const OutroBeat: React.FC<{next: string; series: string}> = ({next, series}) => {
  const frame = useCurrentFrame();
  const a = useIn();
  const b = useIn(14, 8);
  return (
    <Stage>
      <div style={{...tag(), fontSize: 30, transform: `rotate(-3deg) scale(${a})`}}>Next episode</div>
      <div style={{...card, marginTop: 30, padding: "30px 36px", fontSize: 60, fontWeight: 700, textAlign: "center", lineHeight: 1.3, opacity: a}}>{next}</div>
      <Dots count={5} active={1} />
      <div style={{...tag(theme.ink), marginTop: 40, fontSize: 34, padding: "14px 30px", opacity: b, transform: `scale(${(0.8 + 0.2 * b) * (1 + 0.03 * Math.sin(frame / 5))})`}}>
        {series} · Follow
      </div>
    </Stage>
  );
};

// Big Boltu centre-stage: cold-open question and the final "aha"
const BigBoltu: React.FC<{boltu: BoltuState; bubble?: string}> = ({boltu, bubble}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const inn = spring({frame, fps, config: {damping: 9, stiffness: 150}});
  const b = spring({frame: frame - 8, fps, config: {damping: 10}});
  return (
    <Stage>
      {bubble && (
        <div style={{...card, fontSize: bubble.length > 3 ? 54 : 110, fontWeight: 800, padding: bubble.length > 3 ? "16px 32px" : "0 40px", marginBottom: 10, transform: `scale(${b}) rotate(${-4 + Math.sin(frame / 8) * 2}deg)`, color: theme.accent, textAlign: "center", position: "relative"}}>
          {bubble}
        </div>
      )}
      <div style={{transform: `translateY(${(1 - inn) * 500}px)`}}>
        <Boltu size={640} brightness={boltu.brightness} mood={boltu.mood} talking={boltu.talking} />
      </div>
    </Stage>
  );
};
