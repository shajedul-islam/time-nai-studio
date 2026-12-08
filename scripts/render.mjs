#!/usr/bin/env node
// Usage: npm run render -- 001   (or: npm run render -- cs 001)
//
// Recording workflow (see the session's script.md):
//   face.mp4  — Ifthy on camera. 3 sec of silent smiling first ("listening" footage),
//               then ONLY his lines, in order, with a 1-sec pause between lines.
//   boltu.m4a — (any of .m4a .mp3 .wav .mp4 .ogg) Ifthy doing Boltu's lines, in order,
//               1-sec pause between lines. The pipeline pitch-shifts it into Boltu's voice.
//
// This script splits both recordings at the pauses, gives every line its real length,
// builds one narration track (Ifthy + squeaky Boltu, with a gap for the sting),
// and renders out/<series>-<episode>.mp4. Missing recordings → estimated timing, silent preview.
import {spawnSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {resolveEpisode} from "./episode.mjs";

const PITCH = 1.32; // Boltu voice: >1 = higher/cuter. Try 1.25–1.45.
const PAD = 0.3; // breathing room after each line (s)
const STING = 1.8; // keep in sync with src/timeline.ts
const STING_AFTER_LINE = 0;

let ep;
try {
  ep = resolveEpisode(process.argv.slice(2));
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
const {dir, dirName, key} = ep;
const id = key; // unique per series + episode, used for temp/output file names
const scene = JSON.parse(fs.readFileSync(path.join(dir, "scene.json"), "utf8"));
const lines = scene.lines;
const find = (base, exts) => exts.map((e) => path.join(dir, base + e)).find(fs.existsSync);
const face = find("face", [".mp4", ".mov", ".MOV", ".MP4"]);
const boltuRec = find("boltu", [".m4a", ".mp3", ".wav", ".mp4", ".ogg", ".aac", ".MP4", ".M4A"]);

const run = (cmd, args) => {
  const r = spawnSync(cmd, args, {encoding: "utf8", maxBuffer: 64 * 1024 * 1024});
  if (r.status !== 0) {
    console.error(r.stderr?.slice(-2000));
    throw new Error(`${cmd} failed`);
  }
  return r;
};
const duration = (file) => parseFloat(run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).stdout);

// Speech segments = gaps between silences
const speechSegments = (file) => {
  const r = run("ffmpeg", ["-hide_banner", "-i", file, "-af", "silencedetect=noise=-35dB:d=0.6", "-f", "null", "-"]);
  const total = duration(file);
  const sil = [];
  let s = null;
  for (const line of r.stderr.split(/\r?\n/)) {
    const a = line.match(/silence_start: ([\d.]+)/);
    const b = line.match(/silence_end: ([\d.]+)/);
    if (a) s = parseFloat(a[1]);
    if (b) {
      sil.push([s ?? 0, parseFloat(b[1])]);
      s = null;
    }
  }
  if (s !== null) sil.push([s, total]);
  const segs = [];
  let cur = 0;
  for (const [a, b] of sil) {
    if (a - cur > 0.25) segs.push({start: Math.max(0, cur - 0.08), end: a + 0.08});
    cur = b;
  }
  if (total - cur > 0.25) segs.push({start: Math.max(0, cur - 0.08), end: total});
  return {segs, sil, total};
};

const work = path.resolve("out", `work-${id}`);
fs.mkdirSync(work, {recursive: true});
const renderDir = path.resolve("public/_render");
fs.mkdirSync(renderDir, {recursive: true});

const props = {...scene, faceSrc: null, narration: null, durations: null, ifthyClips: null, listenClip: null};
const ifthyIdx = lines.map((l, i) => (l.speaker === "ifthy" ? i : -1)).filter((i) => i >= 0);
const boltuIdx = lines.map((l, i) => (l.speaker === "boltu" ? i : -1)).filter((i) => i >= 0);

if (face) {
  const ext = path.extname(face).toLowerCase();
  fs.copyFileSync(face, path.join(renderDir, `face-${id}${ext}`));
  props.faceSrc = `_render/face-${id}${ext}`;
}

if (face && boltuRec) {
  const F = speechSegments(face);
  const B = speechSegments(boltuRec);
  console.log(`Ifthy: found ${F.segs.length} spoken lines (script has ${ifthyIdx.length})`);
  console.log(`Boltu: found ${B.segs.length} spoken lines (script has ${boltuIdx.length})`);
  if (F.segs.length !== ifthyIdx.length || B.segs.length !== boltuIdx.length) {
    console.warn(
      "\n⚠️  Line count mismatch — re-record with clearer 1-sec pauses between lines,\n" +
        "   or adjust silencedetect noise (-35dB) in scripts/render.mjs. Using estimated timing.\n",
    );
  } else {
    // listening footage: the silent intro of face.mp4 (falls back to the first pause)
    const lead = F.segs[0].start;
    const gap = F.sil.find(([a, b]) => b - a > 1.2);
    props.listenClip = lead > 1.5 ? {start: 0.2, end: lead - 0.2} : gap ? {start: gap[0] + 0.1, end: gap[1] - 0.1} : null;
    props.ifthyClips = F.segs.map((s) => ({start: s.start}));

    // cut every line to its own wav (Boltu pitch-shifted), then concat with the sting gap
    const parts = [];
    const durations = [];
    let fi = 0;
    let bi = 0;
    lines.forEach((l, i) => {
      const seg = l.speaker === "ifthy" ? F.segs[fi++] : B.segs[bi++];
      const src = l.speaker === "ifthy" ? face : boltuRec;
      const out = path.join(work, `line-${String(i).padStart(2, "0")}.wav`);
      const filters = [`apad=pad_dur=${PAD}`];
      if (l.speaker === "boltu") filters.unshift(`asetrate=44100*${PITCH}`, "aresample=44100", `atempo=${(1 / PITCH).toFixed(4)}`);
      run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-ss", String(seg.start), "-to", String(seg.end), "-i", src, "-vn", "-ac", "1", "-ar", "44100", "-af", filters.join(","), out]);
      durations.push(duration(out));
      parts.push(out);
      if (i === STING_AFTER_LINE) {
        const gapFile = path.join(work, "sting-gap.wav");
        run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", String(STING), gapFile]);
        parts.push(gapFile);
      }
    });
    const list = path.join(work, "list.txt");
    fs.writeFileSync(list, parts.map((p) => `file '${path.basename(p)}'`).join("\n"));
    const narration = path.join(renderDir, `narration-${id}.wav`);
    run("ffmpeg", ["-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-c", "pcm_s16le", narration]);
    props.narration = `_render/narration-${id}.wav`;
    props.durations = durations;
    const total = durations.reduce((a, b) => a + b, 0) + STING;
    console.log(`Narration built: ${(total - STING).toFixed(1)}s of speech + ${STING}s sting`);
    if (total > 160) console.warn(`⚠ ${total.toFixed(1)}s — over the 2:40 cap. Cut a whole idea (never compress the wording) or split the episode.`);
    else if (total > 90) console.warn(`ℹ ${total.toFixed(1)}s — over 90s: fine for YouTube Shorts; check Facebook accepts it as a Reel (else post as a Page video).`);
    else if (total > 62 && !scene.long) console.warn(`⚠ ${total.toFixed(1)}s — longer than a standard episode (45–60s). Fine only if intended.`);
  }
} else {
  console.log(
    face
      ? "Found face.mp4 but no boltu recording — rendering with estimated timing."
      : "No recordings yet — rendering a silent preview with placeholder faces and estimated timing.",
  );
}

const stingVoice = path.resolve("public/sting/tagline.wav");
if (fs.existsSync(stingVoice)) props.stingVoice = "sting/tagline.wav";

fs.mkdirSync("out", {recursive: true});
// Relative path on purpose: absolute paths with spaces break on Windows (shell: true).
const propsPath = `out/props-${id}.json`;
fs.writeFileSync(propsPath, JSON.stringify(props, null, 2));

if (process.env.NO_RENDER) {
  console.log(`Props written to ${propsPath} (NO_RENDER set, skipping video render)`);
  process.exit(0);
}
const outFile = `out/${ep.series}-${dirName}.mp4`;
const r = spawnSync("npx", ["remotion", "render", "src/index.ts", "Short", outFile, `--props=${propsPath}`], {
  stdio: "inherit",
  shell: process.platform === "win32",
});
if (r.status === 0) console.log(`\n✅ Rendered ${outFile}`);
process.exit(r.status ?? 1);
