import React from "react";
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {SessionProps, TRANSITION} from "./types";
import {LAYOUT, theme} from "./theme";
import {BeatView} from "./beats/BeatView";
import {KineticCaptions} from "./components/Captions";
import {FaceCam} from "./components/FaceCam";
import {Header} from "./components/Header";
import {Background} from "./components/Background";
import {Boltu} from "./components/Boltu";
import {Sting} from "./components/Sting";
import {boltuStateAt, buildTimeline} from "./timeline";
import {buildSfxCues} from "./sfx";
import {chooseShots, stagingAt} from "./staging";

// Each visual enters with a different move so cuts never feel repetitive.
const ENTER = ["pop", "slideUp", "slideLeft", "pop", "slideRight"] as const;

const BeatTransition: React.FC<{index: number; exitAt: number; first: boolean; children: React.ReactNode}> = ({index, exitAt, first, children}) => {
  const f = useCurrentFrame();
  const ease = Easing.bezier(0.2, 0.9, 0.2, 1.15); // slight overshoot = bouncy, playful
  const p = first ? 1 : interpolate(f, [0, TRANSITION], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease});
  const q = interpolate(f, [exitAt, exitAt + TRANSITION], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const kind = ENTER[index % ENTER.length];
  const enter =
    kind === "pop"
      ? `scale(${0.85 + 0.15 * p})`
      : kind === "slideUp"
        ? `translateY(${(1 - p) * 160}px)`
        : kind === "slideLeft"
          ? `translateX(${(1 - p) * 260}px)`
          : `translateX(${(p - 1) * 260}px)`;
  const push = 1 + 0.03 * (f / Math.max(1, exitAt + TRANSITION)); // slow camera push-in
  return (
    <AbsoluteFill style={{opacity: Math.min(1, p * 1.4) * (1 - q), transform: `${enter} scale(${push * (1 - 0.06 * q)}) translateY(${-q * 40}px)`}}>
      {children}
    </AbsoluteFill>
  );
};

export const Short: React.FC<SessionProps> = (props) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const tl = React.useMemo(() => buildTimeline(props), [props]);
  const sec = frame / fps;
  const boltu = boltuStateAt(tl, sec);
  const cues = props.sfx === false ? [] : buildSfxCues(tl, fps);
  const s = LAYOUT.stage;
  const F = (x: number) => Math.round(x * fps);

  // Camera: each line cuts to a new "shot" — characters spring/hop to new spots.
  const shots = React.useMemo(() => chooseShots(tl, props.session, props.lines.map((l) => l.shot)), [tl, props.session, props.lines]);
  const lineIdx = Math.max(0, tl.lines.findIndex((l) => sec < l.end));
  const cutFrame = F(tl.lines[lineIdx]?.start ?? 0);
  const k = spring({frame: frame - cutFrame, fps, config: {damping: 13, stiffness: 110}});
  const st = stagingAt(tl, shots, sec, k);
  // punch-zoom on every cut: snap in a little, settle back out
  const punch = 1 + 0.045 * (1 - spring({frame: frame - cutFrame, fps, config: {damping: 18, stiffness: 140}}));
  const talkPop = 1 + 0.06 * (1 - spring({frame: frame - cutFrame - 2, fps, config: {damping: 8}}));

  const current = tl.visuals.find((v) => sec >= v.start && sec < v.end);
  const bigBoltu = current && (current.beat.type === "question" || current.beat.type === "aha");
  const enterIn = interpolate(frame, [F(tl.sting.end), F(tl.sting.end) + 12], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const bw = (st.boltu.size * 200) / 270;

  return (
    <AbsoluteFill style={{fontFamily: theme.font, color: theme.ink}}>
      <Background />

      <AbsoluteFill style={{transform: `scale(${punch})`, transformOrigin: "50% 40%"}}>
        <div style={{position: "absolute", left: st.stage.x, top: st.stage.y, width: s.w, height: s.h, transform: `scale(${st.stage.s})`, transformOrigin: "0 0", opacity: st.stage.o}}>
          {tl.visuals.map((v, i) => {
            const from = F(v.start) - (i === 0 ? 0 : TRANSITION);
            const dur = F(v.end - v.start);
            return (
              <Sequence key={i} from={from} durationInFrames={Math.max(1, i === 0 ? dur : dur + TRANSITION)} layout="none">
                <BeatTransition index={i} exitAt={i === 0 ? dur - TRANSITION : dur} first={i === 0}>
                  <BeatView beat={v.beat} boltu={boltu} />
                </BeatTransition>
              </Sequence>
            );
          })}
        </div>

        <FaceCam
          src={props.faceSrc}
          tl={tl}
          ifthyClips={props.ifthyClips}
          listenClip={props.listenClip}
          speaker={boltu.speaker}
          rect={st.ifthy}
          pop={boltu.speaker === "ifthy" ? talkPop : 1}
        />

        {!bigBoltu && (
          <div
            style={{
              position: "absolute",
              left: st.boltu.x,
              top: st.boltu.y,
              width: bw,
              height: st.boltu.size,
              transform: `translateY(${(1 - enterIn) * 400}px) rotate(${st.boltu.rot}deg) scale(${(boltu.talking ? talkPop * 1.05 : 1) * st.boltu.flip}, ${boltu.talking ? talkPop * 1.05 : 1})`,
              transformOrigin: "50% 50%",
            }}
          >
            <Boltu size={st.boltu.size} brightness={boltu.brightness} mood={boltu.mood} talking={boltu.talking} />
          </div>
        )}
      </AbsoluteFill>

      <Header session={props.session} total={props.total} title={props.title} />

      <KineticCaptions captions={tl.captions} top={LAYOUT.captionTop} />

      <Sequence from={F(tl.sting.start)} durationInFrames={F(tl.sting.end - tl.sting.start)} layout="none">
        <Sting durationInFrames={F(tl.sting.end - tl.sting.start)} />
        {props.stingVoice && <Audio src={staticFile(props.stingVoice)} />}
      </Sequence>

      {props.narration && <Audio src={staticFile(props.narration)} />}
      {cues.map((c, i) => (
        <Sequence key={`sfx-${i}`} from={c.frame} durationInFrames={fps * 2} layout="none">
          <Audio src={staticFile(c.src)} volume={c.volume} />
        </Sequence>
      ))}
      {props.music && <Audio src={staticFile(props.music)} volume={0.08} loop />}
    </AbsoluteFill>
  );
};
