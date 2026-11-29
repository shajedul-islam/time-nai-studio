import {Timeline} from "./timeline";

// "Shots": where Ifthy's card, Boltu and the visual stage sit for each line.
// Every line cuts to a new shot (never the same twice in a row), and everything
// springs/hops between positions — like an editor cutting between camera angles.
//
// Coordinates are in the 1080x1920 frame. Characters stay above y≈1190 so the
// captions (y≈1250) and the platform UI (bottom third) stay clear.

export type IfthyRect = {x: number; y: number; w: number; h: number; r: number; o?: number};
export type BoltuPos = {x: number; y: number; size: number; rot: number; flip: 1 | -1};
export type StagePos = {x: number; y: number; s: number; o: number};
export type Shot = {ifthy: IfthyRect; boltu: BoltuPos; stage: StagePos};

export const SHOTS = {
  // Ifthy card top-left, Boltu under him, visual on the right
  column: {ifthy: {x: 36, y: 300, w: 250, h: 620, r: 28}, boltu: {x: 44, y: 930, size: 250, rot: 0, flip: 1}, stage: {x: 300, y: 190, s: 1, o: 1}},
  // visual on top, Ifthy and Boltu side by side underneath like a podcast
  podcast: {ifthy: {x: 60, y: 945, w: 330, h: 250, r: 30}, boltu: {x: 760, y: 930, size: 250, rot: -6, flip: -1}, stage: {x: 165, y: 170, s: 0.78, o: 1}},
  // Ifthy zooms in big; Boltu peeks in from the right edge
  ifthyZoom: {ifthy: {x: 90, y: 230, w: 900, h: 900, r: 44}, boltu: {x: 900, y: 840, size: 320, rot: -16, flip: -1}, stage: {x: 640, y: 170, s: 0.5, o: 0}},
  // full visual, Ifthy in a round bubble top-right, Boltu bottom-left
  pip: {ifthy: {x: 840, y: 150, w: 210, h: 210, r: 105}, boltu: {x: 10, y: 960, size: 230, rot: 8, flip: 1}, stage: {x: 165, y: 190, s: 1, o: 1}},
  // Boltu big on the right, visual smaller on the left, Ifthy bubble bottom-left
  boltuBig: {ifthy: {x: 70, y: 980, w: 200, h: 200, r: 100}, boltu: {x: 600, y: 520, size: 560, rot: 0, flip: -1}, stage: {x: 40, y: 230, s: 0.72, o: 1}},
  // Boltu hangs upside-down from the top edge, Ifthy card low on the left
  hang: {ifthy: {x: 24, y: 760, w: 230, h: 400, r: 30}, boltu: {x: 830, y: -30, size: 340, rot: 180, flip: 1}, stage: {x: 230, y: 210, s: 0.95, o: 1}},
  // the question / aha: big Boltu is inside the visual, Ifthy is a small bubble
  hero: {ifthy: {x: 60, y: 990, w: 180, h: 180, r: 90}, boltu: {x: 1300, y: 900, size: 250, rot: 30, flip: 1}, stage: {x: 165, y: 190, s: 1, o: 1}},
} satisfies Record<string, Shot>;

export type ShotName = keyof typeof SHOTS;

const hash = (n: number) => {
  const x = Math.sin(n * 91.345) * 47453.5453;
  return x - Math.floor(x);
};

// Pick a shot per line: speaker-aware, mood-aware, never repeating.
export const chooseShots = (tl: Timeline, seed: number, overrides: (ShotName | undefined)[] = []): ShotName[] => {
  const out: ShotName[] = [];
  tl.lines.forEach((l, i) => {
    const visualHere = tl.visuals.find((v) => v.start === l.start);
    const current = tl.visuals.filter((v) => v.start <= l.start).pop();
    let pick: ShotName;
    if (overrides[i]) pick = overrides[i]!;
    else if (current && (current.beat.type === "question" || current.beat.type === "aha")) pick = "hero";
    else {
      let pool: ShotName[];
      if (l.speaker === "boltu") pool = l.mood === "blown" || l.mood === "confused" ? ["boltuBig", "hang"] : ["boltuBig", "hang", "podcast", "pip"];
      else pool = visualHere ? ["column", "podcast", "pip"] : ["ifthyZoom", "column", "podcast", "pip"]; // zoom on Ifthy only when no new visual needs the space
      const options = pool.filter((p) => p !== out[i - 1]);
      pick = options[Math.floor(hash(seed * 31 + i * 7) * options.length)];
    }
    out.push(pick);
  });
  return out;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Interpolated staging at time `sec`; k is the 0..1(+overshoot) spring progress of the latest cut.
export const stagingAt = (tl: Timeline, shots: ShotName[], sec: number, k: number) => {
  let i = tl.lines.findIndex((l) => sec < l.end);
  if (i === -1) i = tl.lines.length - 1;
  const cur = SHOTS[shots[i]] as Shot;
  const prev = SHOTS[shots[Math.max(0, i - 1)]] as Shot;
  const t = i === 0 ? 1 : k;
  const tc = Math.min(1, Math.max(0, t));

  const ifthy: IfthyRect = {
    x: lerp(prev.ifthy.x, cur.ifthy.x, t),
    y: lerp(prev.ifthy.y, cur.ifthy.y, t),
    w: lerp(prev.ifthy.w, cur.ifthy.w, t),
    h: lerp(prev.ifthy.h, cur.ifthy.h, t),
    r: lerp(prev.ifthy.r, cur.ifthy.r, tc),
  };
  const dist = Math.hypot(cur.boltu.x - prev.boltu.x, cur.boltu.y - prev.boltu.y);
  const hop = dist > 250 && prev.boltu.rot !== 180 && cur.boltu.rot !== 180 ? -160 * Math.sin(Math.PI * tc) : 0; // Boltu jumps across
  const boltu: BoltuPos = {
    x: lerp(prev.boltu.x, cur.boltu.x, t),
    y: lerp(prev.boltu.y, cur.boltu.y, t) + hop,
    size: lerp(prev.boltu.size, cur.boltu.size, t),
    rot: lerp(prev.boltu.rot, cur.boltu.rot, tc) + (hop ? 360 * tc * (cur.boltu.x > prev.boltu.x ? 1 : -1) : 0), // flip in the air
    flip: tc > 0.5 ? cur.boltu.flip : prev.boltu.flip,
  };
  const stage: StagePos = {
    x: lerp(prev.stage.x, cur.stage.x, t),
    y: lerp(prev.stage.y, cur.stage.y, t),
    s: lerp(prev.stage.s, cur.stage.s, t),
    o: lerp(prev.stage.o, cur.stage.o, tc),
  };
  return {ifthy, boltu, stage, lineIndex: i, shot: shots[i]};
};
