# Roadmap & handoff

_Context carried over from the planning chat (claude.ai, Nov 2026). Keep this file current — it's the project's long-term memory._

## Goal
Portfolio first for Ifthy (GitHub notes repo + video channel), monetization second. Long term: an agentic,
mostly hands-off production system where humans only approve — possibly reusable for other creators later
(keep channel-specific things in config: `series/<id>/series.json`, docs, Boltu).

## Decided
- Channel **time nAI** ("টাইম নাই" + AI), tagline "টাইম নাই? আসো সহজে শেখাই!". Banglish. 3–4 videos/week.
- Platforms: YouTube Shorts + Facebook Page Reels + Ifthy's GitHub notes repo (`100-days-of-computer-science`).
- Presenters: Ifthy (real, on camera) + Boltu (code-drawn mascot, see `docs/BOLTU.md`). Ifthy voices Boltu; pipeline pitch-shifts.
- Format: cold open (Boltu asks) → 1.8s sting → Q&A → aha + ting → teaser. Dynamic camera shots per line.
- Rendering: Remotion template (no AI video/avatar tools — Higgsfield and Lemo-Opuscar were evaluated and rejected: cost, authenticity, tokens).
- Content organised in series (`series/cs` first).
- Teaching method (2026-12-01): question → one everyday analogy → real term, as a question ladder. Shared analogies (restaurant for systems topics) live in `docs/ANALOGIES.md`.
- Length (2026-12-01, revised 2026-12-07): standard 45–60 s; **long up to 2:40** so explanations can be natural and complete (`"long": true`, reason in script.md/PR). YouTube Shorts allow 3 min; Facebook Reels API may refuse > 90 s — test, fallback is a regular Page video. Enforced by `npm run validate`; `npm run render` warns past 2:40.

## Status
- [x] Template: paper-lab style, captions, SFX, shots, Boltu, sting
- [x] Voice pipeline (`scripts/render.mjs`): splits `face.mp4` + `boltu.m4a` at pauses, pitch-shifts Boltu, per-line timing — tested with synthetic audio only
- [x] Episode cs/001 (binary) — passes `npm run validate -- cs 001`
- [x] cs/001 rewritten (2026-12-07) around the switchboard analogy (fan, light, mosquito machine; why 1-2-4; voltage). Long episode, ~85s. Needs Ifthy's script review.
- [x] Style memory: `CLAUDE.md`, `docs/*`, validator, project skill `.claude/skills/time-nai-episode-writer`
- [x] First real render on the laptop (2026-11-30): `npm run render -- cs 001` → `out/cs-001-binary-bulbs.mp4` (1080×1920, ~58s, silent preview with placeholder faces — no recordings yet). Remotion 4.0.547, no warnings.
- [ ] Real recordings for cs/001 (Ifthy) + sting voice `public/sting/tagline.wav`
- [x] Episode cs/002 (bits-bytes) scripted 2026-12-01 with the episode-writer skill. It passes validate (~61s) and needs human script review.
- [ ] Episode cs/003 (ascii)
- [x] cs/001 teaser re-worded to point to bits-bytes (was "letter (ASCII)") so it matches the curriculum order.
- [ ] Template idea: a `units` ladder visual (bit → byte → KB → MB → GB). Also, `bulbs` overflows at 8 bulbs (size 110 + gap 30 > 1080px), so a byte can't be shown as 8 bulbs yet. 002 uses `text` beats for now.

## Known risks / check on first real render
- ~~`OffthreadVideo` `startFrom` deprecated (renamed `trimBefore`)~~ — **fixed** in `src/components/FaceCam.tsx` (2026-11-30).
- `@remotion/*` packages must all be the same version (`npx remotion versions`) — checked 2026-11-30: all 4.0.547.
- Silence-based line splitting needs clear ~1s pauses; tune `silencedetect` noise if counts mismatch.
- YouTube API uploads from unaudited projects may be locked private (conflicting 2026 info) — test.
- Facebook Reels API: own Page only; check dev-mode vs live-mode visibility.
- Platform policies: keep Ifthy's real face/voice and human edits — avoid "mass-produced" looking output.

## Agentic system plan (GitHub = control plane, humans approve)
Agents run via Claude Code GitHub Actions (`anthropics/claude-code-action`, reads CLAUDE.md; `@claude` in PRs/issues).
1. **Planner** (weekly) — picks next topics from `series/<id>/curriculum.yaml`, opens issues
2. **Writer** (issue labelled `planned`) — writes the episode, runs `npm run validate`, self-fixes, opens PR
3. **Reviewer** (PR opened) — checks accuracy, Banglish, spec; comments
4. **Fixer** (`@claude …` comments from Ifthy/owner) — applies requested edits
5. **Renderer** (deterministic, not LLM) — on recordings uploaded → render preview, attach to PR
6. **Publisher** (label `approved`) — upload YT/FB, write links back, update curriculum
7. **Analyst** (weekly) — stats + comment digest, suggests topics, proposes `docs/LESSONS.md` rules
8. **Template engineer** (later) — builds new visual types as separate `template` PRs with preview stills
Human gates: script approval, video approval. Ifthy is a repo collaborator.

### Phases
1. Style memory + validator — **done**
2. Writer agent — run locally in Claude Code first ("write cs episode 002"), then as a GitHub Action
3. Reviewer + `@claude` fixes on PRs
4. Renderer in Actions + recording intake
5. Publisher + Analyst
6. Template engineer

### Open decisions (owner)
- GitHub home: org `time-nai` (recommended) vs personal account
- Anthropic API key for Actions, with a monthly spend limit
- Recording upload: Google Drive folder (recommended) vs directly to GitHub
