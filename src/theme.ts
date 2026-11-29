import type {CSSProperties} from "react";
import {loadFont as loadBangla} from "@remotion/google-fonts/HindSiliguri";
import {loadFont as loadMono} from "@remotion/google-fonts/JetBrainsMono";

const bangla = loadBangla("normal", {weights: ["400", "600", "700"], subsets: ["bengali", "latin"]});
const mono = loadMono("normal", {weights: ["700", "800"], subsets: ["latin"]});

// "Paper lab" style: cream paper, black ink outlines, one terracotta accent.
export const theme = {
  paper: "#F7F5F0",
  ink: "#1F1F1F",
  inkSoft: "#8C8A86", // already-spoken caption words
  accent: "#D4683F", // terracotta
  peach: "#F3DCD0",
  sand: "#E7D3C8",
  grey: "#D3D0CA",
  greyDark: "#9C9893",
  bulbOn: "#F6B93B",
  bulbOff: "#ECE9E3",
  night: "#2B2F3A",
  font: bangla.fontFamily, // Bangla + Latin
  mono: mono.fontFamily,
  stroke: 5,
};

// Hand-drawn card: thick ink outline + soft offset shadow
export const card: CSSProperties = {
  background: "#FFFFFF",
  border: `${theme.stroke}px solid ${theme.ink}`,
  borderRadius: 18,
  boxShadow: `0 8px 0 ${theme.grey}`,
};

// Small uppercase monospace tag, e.g. "STAGE 4/5", "AI", "1/8"
export const tag = (bg = theme.accent, color = "#FFFFFF"): CSSProperties => ({
  background: bg,
  color,
  fontFamily: theme.mono,
  fontWeight: 800,
  letterSpacing: 3,
  textTransform: "uppercase",
  padding: "6px 18px",
  borderRadius: 10,
  display: "inline-block",
});

// Layout (1080x1920): presenter column on the left, scene on the right,
// captions below the scene, bottom area left clear for Reels/Shorts UI.
export const LAYOUT = {
  presenter: {x: 36, y: 300, w: 250, h: 620}, // Ifthy (top of the left column)
  boltu: {x: 44, y: 930, h: 250}, // Boltu (bottom of the left column)
  stage: {x: 300, y: 190, w: 750, h: 960}, // visuals
  captionTop: 1250,
};
