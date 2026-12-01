import React from "react";
import {Loop, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {theme} from "../theme";
import {IfthyRect} from "../staging";
import {Timeline} from "../timeline";

type Props = {
  src: string | null;
  tl: Timeline;
  ifthyClips?: {start: number}[] | null;
  listenClip?: {start: number; end: number} | null;
  speaker: "ifthy" | "boltu" | null;
  rect: IfthyRect;
  pop?: number; // extra scale for a little bounce when he starts talking
};

// Ifthy's card in the left column.
// - While Ifthy speaks: his matching recorded line plays (muted; sound comes from the narration track).
// - While Boltu speaks: a silent "listening" loop plays and the card dims slightly (speaker focus).
export const FaceCam: React.FC<Props> = ({src, tl, ifthyClips, listenClip, speaker, rect, pop = 1}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const k = speaker === "boltu" ? 0 : 1; // dim slightly while Boltu talks
  const breathe = 1.03 + 0.015 * Math.sin(f / 45);
  const ifthyLines = tl.lines.filter((l) => l.speaker === "ifthy");

  return (
    <div
      style={{
        position: "absolute",
        left: rect.x,
        top: rect.y,
        width: rect.w,
        height: rect.h,
        borderRadius: rect.r,
        overflow: "hidden",
        background: theme.sand,
        border: `${theme.stroke}px solid ${theme.ink}`,
        boxShadow: `0 10px 0 ${theme.grey}`,
        transform: `scale(${(0.96 + 0.04 * k) * pop})`,
        filter: `saturate(${0.6 + 0.4 * k}) brightness(${0.92 + 0.08 * k})`,
      }}
    >
      {src ? (
        ifthyClips && ifthyClips.length === ifthyLines.length ? (
          <>
            {listenClip && (
              <Loop durationInFrames={Math.max(1, Math.round((listenClip.end - listenClip.start) * fps))}>
                <OffthreadVideo
                  src={staticFile(src)}
                  muted
                  trimBefore={Math.round(listenClip.start * fps)}
                  style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", transform: `scale(${breathe})`, position: "absolute"}}
                />
              </Loop>
            )}
            {ifthyLines.map((l, i) => (
              <Sequence key={i} from={Math.round(l.start * fps)} durationInFrames={Math.max(1, Math.round((l.end - l.start) * fps))} layout="none">
                <OffthreadVideo
                  src={staticFile(src)}
                  muted
                  trimBefore={Math.round(ifthyClips[i].start * fps)}
                  style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", transform: `scale(${breathe})`, position: "absolute"}}
                />
              </Sequence>
            ))}
          </>
        ) : (
          // fallback: one continuous recording (old single-take workflow)
          <OffthreadVideo src={staticFile(src)} style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", transform: `scale(${breathe})`}} />
        )
      ) : (
        <PresenterPlaceholder talking={speaker === "ifthy"} />
      )}
    </div>
  );
};

// Simple line-art stand-in until Ifthy's recording is added
const PresenterPlaceholder: React.FC<{talking: boolean}> = ({talking}) => {
  const f = useCurrentFrame();
  const open = talking ? 4 + 8 * Math.abs(Math.sin(f / 2.6)) : 0;
  return (
    <svg width="100%" height="100%" viewBox="0 0 250 620" preserveAspectRatio="xMidYMid slice">
      <rect width="250" height="620" fill={theme.sand} />
      <g stroke={theme.ink} strokeWidth={5} strokeLinejoin="round">
        <path d="M30 620 L40 400 Q125 340 210 400 L220 620 Z" fill="#FFFFFF" />
        <path d="M95 370 L125 450 L155 370" fill={theme.ink} />
        <circle cx="125" cy="260" r="78" fill="#C98B62" />
        <path d="M50 245 Q60 160 125 158 Q195 160 202 248 Q175 210 125 212 Q80 210 50 245 Z" fill={theme.ink} />
        <circle cx="98" cy="270" r="7" fill={theme.ink} />
        <circle cx="152" cy="270" r="7" fill={theme.ink} />
        {talking ? <ellipse cx="125" cy="306" rx="14" ry={open} fill={theme.ink} /> : <path d="M100 302 Q125 322 150 302" fill="none" />}
      </g>
      <text x="125" y="580" textAnchor="middle" fontSize="26" fontWeight="700" fill={theme.ink} fontFamily={theme.mono}>
        IFTHY
      </text>
    </svg>
  );
};
