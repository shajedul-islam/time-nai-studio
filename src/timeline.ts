import {Beat, Caption, Line, Mood, SessionProps} from "./types";

export const STING_SECONDS = 1.8; // "টাইম নাই? আসো সহজে শেখাই!" + logo
export const STING_AFTER_LINE = 0; // cold open: Boltu's question first, then the sting

export type TimedLine = Line & {index: number; start: number; end: number; brightness: number; mood: Mood};
export type TimedVisual = {beat: Beat; start: number; end: number};
export type Timeline = {
  total: number;
  lines: TimedLine[];
  visuals: TimedVisual[];
  sting: {start: number; end: number};
  captions: Caption[];
  ahaAt: number | null; // when Boltu's bulb goes fully on (the "ting")
};

// Rough speaking time for a Banglish line when no recording exists yet
export const estimateSeconds = (text: string) => Math.max(1.6, text.replace(/\*/g, "").length * 0.075 + 0.6);

export const buildTimeline = (p: Pick<SessionProps, "lines" | "durations">): Timeline => {
  const durs = p.durations && p.durations.length === p.lines.length ? p.durations : p.lines.map((l) => estimateSeconds(l.text));
  const teachTotal = p.lines.filter((l) => l.speaker === "ifthy").length;
  let t = 0;
  let taught = 0;
  let sting = {start: 0, end: 0};
  const lines: TimedLine[] = p.lines.map((l, i) => {
    const start = t;
    const end = t + durs[i];
    t = end;
    if (i === STING_AFTER_LINE) {
      sting = {start: t, end: t + STING_SECONDS};
      t += STING_SECONDS;
    }
    // Bulb fills up step by step as Ifthy explains; "aha" forces full.
    const mood: Mood = l.mood ?? (taught === 0 ? "timid" : "happy");
    const brightness = mood === "aha" ? 1 : Math.min(0.9, taught / (teachTotal + 1));
    if (l.speaker === "ifthy") taught++;
    return {...l, index: i, start, end, brightness, mood};
  });

  const visuals: TimedVisual[] = [];
  lines.forEach((l) => {
    if (!l.visual) return;
    if (visuals.length) visuals[visuals.length - 1].end = l.start;
    visuals.push({beat: {...l.visual, duration: 0} as Beat, start: l.start, end: t});
  });
  visuals.forEach((v) => (v.beat.duration = v.end - v.start));

  const aha = lines.find((l) => l.mood === "aha");
  return {
    total: t,
    lines,
    visuals,
    sting,
    captions: lines.map((l) => ({text: l.text, start: l.start, end: l.end, speaker: l.speaker})),
    ahaAt: aha ? aha.start : null,
  };
};

export const lineAt = (tl: Timeline, sec: number) => tl.lines.find((l) => sec >= l.start && sec < l.end) ?? null;

// Brightness eases from the previous line's level to the current one
export const boltuStateAt = (tl: Timeline, sec: number) => {
  let idx = tl.lines.findIndex((l) => sec < l.end);
  if (idx === -1) idx = tl.lines.length - 1;
  const cur = tl.lines[idx];
  const prev = tl.lines[Math.max(0, idx - 1)];
  const k = Math.min(1, Math.max(0, (sec - cur.start) / 0.5));
  const brightness = prev.brightness + (cur.brightness - prev.brightness) * k;
  const speaking = sec >= cur.start && sec < cur.end ? cur.speaker : null;
  return {brightness, mood: cur.mood, talking: speaking === "boltu", speaker: speaking, line: cur};
};
