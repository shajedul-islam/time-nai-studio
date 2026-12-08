#!/usr/bin/env node
// Usage: npm run validate -- 001   (or: npm run validate -- cs 001)
// Checks an episode against docs/EPISODE_SPEC.md. Agents must pass this before opening a PR.
// Exit code 0 = pass, 1 = errors. Warnings don't fail.
import fs from "node:fs";
import path from "node:path";
import {resolveEpisode} from "./episode.mjs";

const VISUALS = ["question", "aha", "title", "bulbs", "combos", "torchStory", "room", "roomGrid", "text", "binaryRain", "outro"];
const MOODS = ["timid", "happy", "confused", "aha", "blown"];
const SHOTS = ["column", "podcast", "ifthyZoom", "pip", "boltuBig", "hang", "hero"];
const estimate = (t) => Math.max(1.6, t.replace(/\*/g, "").length * 0.075 + 0.6);
const STING = 1.8;
// Two lengths (docs/EPISODE_SPEC.md). "long": true in scene.json = a topic that needs more explanation.
// Hard cap 160 s (2:40) for real renders; estimates stop at 150 s to leave room for pauses and real speech.
// YouTube Shorts allow 3 min. Facebook: test each length; the Reels API may refuse > 90 s (fallback: post as a Page video).
const LIMITS = {
  standard: {lines: [10, 16], ifthy: [5, 8], boltu: [4, 7], secs: [40, 62]},
  long: {lines: [14, 30], ifthy: [7, 22], boltu: [4, 11], secs: [55, 150]},
};

let ep;
try {
  ep = resolveEpisode(process.argv.slice(2));
} catch (e) {
  console.error(`✗ ${e.message}`);
  process.exit(1);
}
const {id, dirName, dir} = ep;
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

for (const f of ["scene.json", "script.md", "notes.md"]) if (!fs.existsSync(path.join(dir, f))) err(`missing ${f}`);

let scene;
try {
  scene = JSON.parse(fs.readFileSync(path.join(dir, "scene.json"), "utf8"));
} catch (e) {
  console.error(`✗ scene.json is not valid JSON: ${e.message}`);
  process.exit(1);
}
const L = scene.lines ?? [];
const ifthy = L.filter((l) => l.speaker === "ifthy");
const boltu = L.filter((l) => l.speaker === "boltu");

if (typeof scene.session !== "number" || scene.session !== parseInt(id, 10)) err(`"session" should be ${parseInt(id, 10)}`);
if (!scene.title) err(`missing "title"`);
if (scene.long !== undefined && typeof scene.long !== "boolean") err(`"long" must be true or false`);
const kind = scene.long === true ? "long" : "standard";
const lim = LIMITS[kind];
const range = (n, [a, b], what) => (n < a || n > b) && err(`${what} ${n} — need ${a}–${b} (${kind})`);
range(L.length, lim.lines, "lines:");
range(ifthy.length, lim.ifthy, "Ifthy lines:");
range(boltu.length, lim.boltu, "Boltu lines:");

L.forEach((l, i) => {
  const n = `line ${i + 1}`;
  if (!["ifthy", "boltu"].includes(l.speaker)) err(`${n}: speaker must be "ifthy" or "boltu"`);
  if (!l.text?.trim()) err(`${n}: empty text`);
  const plain = (l.text ?? "").replace(/\*/g, "");
  if (plain.length > 90) err(`${n}: ${plain.length} chars — max 90 (split it)`);
  const kw = ((l.text ?? "").match(/\*[^*]+\*/g) ?? []).length;
  if (kw > 2) err(`${n}: ${kw} keywords — max 2`);
  if (((l.text ?? "").match(/\*/g) ?? []).length % 2) err(`${n}: unbalanced *asterisks*`);
  if (l.mood && !MOODS.includes(l.mood)) err(`${n}: unknown mood "${l.mood}"`);
  if (l.mood && l.speaker !== "boltu") warn(`${n}: mood only affects Boltu's lines`);
  if (l.shot && !SHOTS.includes(l.shot)) err(`${n}: unknown shot "${l.shot}"`);
  if (l.visual && !VISUALS.includes(l.visual.type)) err(`${n}: visual type "${l.visual.type}" doesn't exist — open a template PR`);
});

const first = L[0];
if (!first || first.speaker !== "boltu" || first.visual?.type !== "question") err(`line 1 must be Boltu with a "question" visual (cold open)`);
if (first && first.mood !== "timid") warn(`line 1: Boltu should start "timid" (bulb off)`);
const ahaIdx = L.findIndex((l) => l.mood === "aha");
if (ahaIdx === -1) err(`no Boltu line with "mood": "aha" (the payoff)`);
else if (L[ahaIdx].visual?.type !== "aha") warn(`aha line should use the "aha" visual`);
const last = L[L.length - 1];
if (!last || last.speaker !== "ifthy" || last.visual?.type !== "outro") err(`last line must be Ifthy with an "outro" visual (teaser)`);
if (ahaIdx !== -1 && ahaIdx < L.length - 3) warn(`the aha comes early (line ${ahaIdx + 1}) — keep it near the end`);
if (!boltu.some((l) => l.mood === "confused" || l.mood === "blown")) err(`Boltu needs at least one "confused" or "blown" moment`);

let gap = 0;
L.forEach((l, i) => {
  gap = l.visual ? 0 : gap + 1;
  if (gap >= 3) err(`lines ${i - 1}–${i + 1}: no new visual for 3 lines`);
});

const secs = L.reduce((s, l) => s + estimate(l.text ?? ""), 0) + STING;
if (secs < lim.secs[0] || secs > lim.secs[1]) {
  const hint = kind === "standard" && secs > lim.secs[1] && secs <= LIMITS.long.secs[1] ? ` — cut it, or set "long": true if the topic really needs it` : "";
  err(`estimated ${secs.toFixed(0)}s — ${kind} episodes aim for ${lim.secs[0]}–${lim.secs[1]}s${hint}`);
}
if (kind === "long" && fs.existsSync(path.join(dir, "script.md")) && !/long/i.test(fs.readFileSync(path.join(dir, "script.md"), "utf8")))
  warn(`long episode: say in script.md why this topic needs more than 60s`);

// teaching method (docs/ANALOGIES.md)
const read = (f) => (fs.existsSync(path.join(dir, f)) ? fs.readFileSync(path.join(dir, f), "utf8") : "");
if (!/^##+\s*Analogy/im.test(read("script.md"))) warn(`script.md has no "## Analogy" section (one sentence + mapping table)`);
if (!/^##+\s*Fact check/im.test(read("script.md"))) warn(`script.md has no "## Fact check" section (claim → source)`);
if (!/^##+\s*Where the analogy breaks/im.test(read("notes.md"))) warn(`notes.md has no "## Where the analogy breaks" section`);

// script.md must contain every line (keywords stripped)
if (fs.existsSync(path.join(dir, "script.md"))) {
  const script = fs.readFileSync(path.join(dir, "script.md"), "utf8").replace(/\*/g, "").replace(/["“”]/g, "");
  const norm = (s) => s.replace(/\*/g, "").replace(/["“”]/g, "").replace(/\s*[🤔🤯💡🏏😩]\s*/gu, "").trim();
  L.forEach((l, i) => {
    const head = norm(l.text ?? "").slice(0, 18);
    if (head && !script.includes(head)) warn(`line ${i + 1} not found in script.md ("${head}…")`);
  });
}

console.log(`\n${ep.series}/${dirName}: ${L.length} lines (Ifthy ${ifthy.length}, Boltu ${boltu.length}), ~${secs.toFixed(0)}s, ${kind}`);
warns.forEach((w) => console.log(`  ⚠ ${w}`));
errors.forEach((e) => console.log(`  ✗ ${e}`));
console.log(errors.length ? `\n✗ ${errors.length} error(s)` : `\n✓ passes the episode spec`);
process.exit(errors.length ? 1 : 0);
