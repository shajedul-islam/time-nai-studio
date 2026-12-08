import type {Mood} from "./components/Boltu";
export type {Mood};

// A session is a conversation: a list of lines spoken by Ifthy or Boltu.
// Each line can start a new visual (beat) that stays on screen until the next one.
// Line timing comes from the real recordings (scripts/render.mjs measures them);
// without recordings it's estimated from text length so previews still work.

export type Bit = 0 | 1;
export type Appliance = "fan" | "light" | "machine"; // machine = mosquito machine on the wall socket

export type Beat =
  | {type: "question"; duration: number; text?: string} // big Boltu asking (cold open)
  | {type: "aha"; duration: number; text?: string} // big Boltu fully lit
  | {type: "title"; duration: number; kicker?: string; title: string; subtitle?: string}
  | {
      type: "bulbs";
      duration: number;
      states: Bit[];
      blink?: boolean;
      showBits?: boolean;
      placeValues?: boolean;
      showSum?: boolean;
      label?: string;
    }
  | {type: "combos"; duration: number; bulbs: number; meanings?: string[]}
  | {
      type: "torchStory";
      duration: number;
      names?: [string, string];
      bubble?: string;
      signals?: {side: "left" | "right"; count: number; at: number}[];
      codebook?: {flashes: number; meaning: string}[];
    }
  | {
      // a real bedroom + switchboard; states/sequence follow the appliances order
      type: "room";
      duration: number;
      appliances: Appliance[];
      states?: Bit[];
      sequence?: Bit[][]; // steps through these evenly during the line
      values?: number[]; // price tags hung under the switches
      showSum?: boolean;
      showBits?: boolean;
      night?: boolean;
      sleeper?: boolean; // someone asleep in the bed
      label?: string;
    }
  | {
      // a grid of small rooms (all 2^n states, or the listed ones)
      type: "roomGrid";
      duration: number;
      appliances: Appliance[];
      rooms?: {states: Bit[]; label?: string}[];
      values?: number[];
      showSum?: boolean;
      verdict?: "clash" | "ok";
      label?: string;
    }
  | {type: "text"; duration: number; text: string; sub?: string; emoji?: string}
  | {type: "binaryRain"; duration: number; text?: string}
  | {type: "outro"; duration: number; next: string; series: string};

type DistributiveOmit<T, K extends keyof never> = T extends unknown ? Omit<T, K> : never;
export type Visual = DistributiveOmit<Beat, "duration">;

export type Speaker = "ifthy" | "boltu";

export type Line = {
  speaker: Speaker;
  text: string; // wrap keywords in *asterisks*
  visual?: Visual; // starts a new visual at this line
  mood?: Mood; // Boltu's mood during this line (default: timid → happy as he learns)
  shot?: "column" | "podcast" | "ifthyZoom" | "pip" | "boltuBig" | "hang" | "hero"; // optional: force a camera shot
};

export type SessionProps = {
  session: number;
  total: number;
  title: string;
  lines: Line[];
  // filled in by scripts/render.mjs from the recordings:
  durations?: number[] | null; // seconds per line
  ifthyClips?: {start: number}[] | null; // where each Ifthy line starts inside face.mp4
  listenClip?: {start: number; end: number} | null; // silent "listening" footage looped while Boltu talks
  faceSrc: string | null;
  narration?: string | null; // assembled voice track (Ifthy + pitch-shifted Boltu)
  stingVoice?: string | null; // optional: "টাইম নাই? আসো সহজে শেখাই!" recorded once
  music?: string | null;
  sfx?: boolean;
};

export type Caption = {text: string; start: number; end: number; speaker?: Speaker};

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TRANSITION = 10; // frames of overlap between visuals
