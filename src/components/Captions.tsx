import React from "react";
import {spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Caption} from "../types";
import {theme} from "../theme";

// Reference-style captions: one short line, spoken words fade to grey,
// the current word is bold black, *keywords* sit in a peach "selection box"
// with orange corner handles. Word timing is spread across each caption by
// length; with audio alignment later, real word timestamps drop straight in.
type Word = {text: string; start: number; end: number; key: boolean};
type Page = {words: Word[]; start: number; end: number; speaker?: Caption["speaker"]};

const MAX_WORDS = 3;

const toPages = (captions: Caption[]): Page[] => {
  const pages: Page[] = [];
  for (const c of captions) {
    const tokens = c.text.split(/\s+/).filter(Boolean);
    const weights = tokens.map((t) => t.replace(/\*/g, "").length + 2);
    const total = weights.reduce((a, b) => a + b, 0);
    let t = c.start;
    const words: Word[] = tokens.map((tok, i) => {
      const d = ((c.end - c.start) * weights[i]) / total;
      const w = {text: tok.replace(/\*/g, ""), start: t, end: t + d, key: /\*/.test(tok)};
      t += d;
      return w;
    });
    for (let i = 0; i < words.length; i += MAX_WORDS) {
      const chunk = words.slice(i, i + MAX_WORDS);
      pages.push({words: chunk, start: chunk[0].start, end: chunk[chunk.length - 1].end, speaker: c.speaker});
    }
  }
  return pages;
};

const Handle: React.FC<{style: React.CSSProperties}> = ({style}) => (
  <span style={{position: "absolute", width: 12, height: 12, borderRadius: 6, background: theme.accent, ...style}} />
);

export const KineticCaptions: React.FC<{captions: Caption[]; top: number}> = ({captions, top}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pages = React.useMemo(() => toPages(captions), [captions]);
  const t = frame / fps;
  const page = pages.find((p) => t >= p.start && t < p.end);
  if (!page) return null;

  const who = page.speaker === "boltu" ? {name: "BOLTU", bg: "#FFD83A", fg: theme.ink} : page.speaker === "ifthy" ? {name: "IFTHY BHAIYA", bg: "#46BDB6", fg: "#FFFFFF"} : null;
  return (
    <>
    {who && (
      <div style={{position: "absolute", left: 0, right: 0, top: top - 52, display: "flex", justifyContent: "center"}}>
        <span style={{fontFamily: theme.mono, fontWeight: 800, fontSize: 26, letterSpacing: 3, background: who.bg, color: who.fg, padding: "4px 14px", borderRadius: 8, border: `3px solid ${theme.ink}`}}>{who.name}</span>
      </div>
    )}
    <div style={{position: "absolute", left: 50, right: 50, top, display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "0 22px"}}>
      {page.words.map((w, i) => {
        if (t < w.start) return null; // words appear one by one
        const active = t < w.end;
        const pop = spring({frame: frame - Math.round(w.start * fps), fps, config: {damping: 12, stiffness: 200}});
        const text = (
          <span
            style={{
              fontSize: 84,
              lineHeight: 1.2,
              fontWeight: active || w.key ? 700 : 400,
              color: active || w.key ? theme.ink : theme.inkSoft,
              display: "inline-block",
              transform: `translateY(${(1 - pop) * 24}px)`,
              opacity: pop,
            }}
          >
            {w.text}
          </span>
        );
        if (!w.key) return <React.Fragment key={i}>{text}</React.Fragment>;
        return (
          <span
            key={i}
            style={{
              position: "relative",
              background: theme.peach,
              border: `3px solid ${theme.accent}`,
              padding: "0 14px",
              transform: `scale(${0.8 + 0.2 * pop})`,
              display: "inline-block",
            }}
          >
            <Handle style={{left: -8, top: -8}} />
            <Handle style={{right: -8, top: -8}} />
            <Handle style={{left: -8, bottom: -8}} />
            <Handle style={{right: -8, bottom: -8}} />
            {text}
          </span>
        );
      })}
    </div>
    </>
  );
};
