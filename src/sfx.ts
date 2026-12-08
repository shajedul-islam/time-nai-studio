import {TRANSITION} from "./types";
import {Timeline} from "./timeline";
import {gridRooms, gridStagger, roomStepSeconds} from "./beats/Room";

// Sound effects are derived from the timeline automatically — no manual timing.
// Files live in public/sfx/ (synthesised, royalty-free).
export type Cue = {src: string; frame: number; volume: number};

const FLASH = 0.65; // seconds per torch flash cycle (matches TorchStory)

export const buildSfxCues = (tl: Timeline, fps: number): Cue[] => {
  const cues: Cue[] = [];
  const F = (s: number) => Math.round(s * fps);

  // sting: whoosh in, pop when Boltu lands, ting when his bulb lights
  cues.push({src: "sfx/whoosh.wav", frame: F(tl.sting.start), volume: 0.4});
  cues.push({src: "sfx/pop.wav", frame: F(tl.sting.start + 0.25), volume: 0.45});
  cues.push({src: "sfx/ding.wav", frame: F(tl.sting.start + 1.15), volume: 0.5});

  tl.visuals.forEach((v, i) => {
    const f = F(v.start);
    const b = v.beat;
    if (i > 0) cues.push({src: "sfx/whoosh.wav", frame: Math.max(0, f - TRANSITION), volume: 0.3});
    switch (b.type) {
      case "title":
      case "outro":
        cues.push({src: "sfx/pop.wav", frame: f + 6, volume: 0.35});
        break;
      case "bulbs":
        if (b.blink) {
          for (let s = 0; s < b.duration - 0.5; s += 1) cues.push({src: "sfx/click.wav", frame: f + F(s), volume: 0.55});
        } else {
          b.states.forEach((bit, j) => bit && cues.push({src: "sfx/click.wav", frame: f + j * 8 + 6, volume: 0.55}));
        }
        if (b.showSum) cues.push({src: "sfx/ding.wav", frame: f + F(b.duration * 0.5), volume: 0.35});
        break;
      case "combos": {
        const per = b.meanings ? 30 : 10;
        for (let k = 0; k < 2 ** b.bulbs; k++) cues.push({src: "sfx/pop.wav", frame: f + k * per, volume: 0.28});
        break;
      }
      case "torchStory":
        for (const s of b.signals ?? []) {
          for (let n = 0; n < s.count; n++) cues.push({src: "sfx/click.wav", frame: f + F(s.at + n * FLASH), volume: 0.55});
        }
        break;
      case "room": {
        const seq = b.sequence && b.sequence.length ? b.sequence : [b.states ?? []];
        const per = roomStepSeconds(b);
        seq.forEach((st, k) => {
          const prev = k === 0 ? b.appliances.map(() => 0) : seq[k - 1];
          if (st.some((x, j) => x !== prev[j])) cues.push({src: "sfx/click.wav", frame: f + F(k * per) + 4, volume: 0.55});
        });
        if (b.showSum && b.values) cues.push({src: "sfx/ding.wav", frame: f + F(0.6), volume: 0.35});
        break;
      }
      case "roomGrid": {
        const per = gridStagger(b, fps);
        const n = gridRooms(b).length;
        for (let k = 0; k < n; k++) cues.push({src: "sfx/pop.wav", frame: f + k * per, volume: 0.28});
        if (b.verdict) cues.push({src: "sfx/ding.wav", frame: f + n * per + 6, volume: 0.35});
        break;
      }
      case "text":
        cues.push({src: "sfx/pop.wav", frame: f + 4, volume: 0.32});
        break;
    }
  });

  // the signature "ting" when Boltu finally gets it
  if (tl.ahaAt !== null) cues.push({src: "sfx/ding.wav", frame: F(tl.ahaAt) + 2, volume: 0.7});
  return cues;
};
