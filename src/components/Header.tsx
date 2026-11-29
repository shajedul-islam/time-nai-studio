import React from "react";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {tag, theme} from "../theme";

// Session tag + thin progress line (progress bars help people stay to the end)
export const Header: React.FC<{session: number; total: number; title: string}> = ({session, total, title}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));

  return (
    <>
      <div style={{position: "absolute", top: 0, left: 0, right: 0, height: 8, background: theme.grey}}>
        <div style={{width: `${progress * 100}%`, height: "100%", background: theme.accent}} />
      </div>
      <div style={{position: "absolute", top: 70, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 18}}>
        <span style={{...tag(), fontSize: 30}}>
          Session {String(session).padStart(3, "0")}/{total}
        </span>
        <span style={{fontSize: 34, fontWeight: 600, color: theme.ink}}>{title}</span>
      </div>
    </>
  );
};
