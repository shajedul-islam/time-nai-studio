import React from "react";
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Boltu} from "./Boltu";
import {theme} from "../theme";

// The same ~1.8s intro in every video: Boltu pops up, "time n[AI]" logo,
// tagline "টাইম নাই? আসো সহজে শেখাই!", bulb lights with a ting, then wipe away.
export const Sting: React.FC<{durationInFrames: number}> = ({durationInFrames}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: f - 2, fps, config: {damping: 9, stiffness: 160}});
  const logo = spring({frame: f - 6, fps, config: {damping: 10}});
  const tag = spring({frame: f - 14, fps, config: {damping: 11}});
  const lit = interpolate(f, [30, 36], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const exit = interpolate(f, [durationInFrames - 7, durationInFrames], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const enter = interpolate(f, [0, 5], [1, 0], {extrapolateRight: "clamp"});

  return (
    <AbsoluteFill style={{background: theme.paper, transform: `translateY(${(enter - exit) * -100}%)`, alignItems: "center"}}>
      {/* logo: time n[AI] — AI in the same selection box as caption keywords */}
      <div style={{marginTop: 300, display: "flex", alignItems: "center", gap: 10, transform: `scale(${0.6 + 0.4 * logo})`, opacity: logo}}>
        <span style={{fontFamily: theme.mono, fontWeight: 800, fontSize: 130, color: theme.ink, letterSpacing: -2}}>time n</span>
        <span style={{position: "relative", background: theme.peach, border: `5px solid ${theme.accent}`, padding: "0 18px", fontFamily: theme.mono, fontWeight: 800, fontSize: 130, color: theme.accent}}>
          AI
          {[
            {left: -12, top: -12},
            {right: -12, top: -12},
            {left: -12, bottom: -12},
            {right: -12, bottom: -12},
          ].map((pos, i) => (
            <span key={i} style={{position: "absolute", width: 18, height: 18, borderRadius: 9, background: theme.accent, ...pos}} />
          ))}
        </span>
      </div>

      <div style={{marginTop: 40, transform: `translateY(${(1 - pop) * 700}px) scale(${0.7 + 0.3 * pop}) rotate(${(1 - pop) * -12}deg)`}}>
        <Boltu size={620} brightness={lit} mood={lit > 0.5 ? "aha" : "happy"} talking={f > 10 && f < 34} pose={lit > 0.5 ? "up" : "wave"} />
      </div>

      <div
        style={{
          marginTop: 30,
          fontFamily: theme.font,
          fontWeight: 700,
          fontSize: 76,
          color: theme.ink,
          opacity: tag,
          transform: `scale(${0.7 + 0.3 * tag})`,
          background: "#FFFFFF",
          border: `5px solid ${theme.ink}`,
          borderRadius: 24,
          padding: "10px 36px",
          boxShadow: `0 8px 0 ${theme.grey}`,
        }}
      >
        টাইম নাই? আসো <span style={{color: theme.accent}}>সহজে</span> শেখাই!
      </div>
    </AbsoluteFill>
  );
};
