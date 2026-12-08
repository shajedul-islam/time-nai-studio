# time nAI — instructions for AI agents (and humans)

This repo (**time-nai-studio**) produces **time nAI** — Banglish explainer Shorts/Reels for YouTube + Facebook,
presented by **Ifthy bhaiya** (real person, 1st-year CS student) and **Boltu** (cartoon bulb-head kid).
Tagline: **"টাইম নাই? আসো সহজে শেখাই!"**

Content is organised in **series** (categories): `series/<id>/` with its own `series.json`, `curriculum.yaml`
and `episodes/NNN-slug/`. The first series is `cs` (Computer Science). New categories = new series folders;
the look, Boltu and the pipeline are shared by all series.

Claude Code reads this file automatically. Agents running in GitHub Actions read it too.
**Read these before doing anything:**

| File | What it defines |
|---|---|
| `docs/STYLE.md` | Visual + editorial style (paper lab look, captions, shots, sound) |
| `docs/BOLTU.md` | Boltu's character bible — look, personality, voice, running gags |
| `docs/CONVERSATION.md` | How Ifthy and Boltu talk: natural, fully explained dialogue, with before/after examples |
| `docs/ANALOGIES.md` | How we teach (question → everyday analogy → real term) + the analogy bank (restaurant etc.) |
| `docs/EPISODE_SPEC.md` | The exact episode format and `scene.json` rules |
| `docs/ROADMAP.md` | Status, decisions, risks, and the agentic-system plan — **update it as work progresses** |
| `docs/LESSONS.md` | Corrections humans made to past episodes — **never repeat these mistakes** |
| `series/cs/episodes/001-binary-bulbs/` | The gold-standard example episode |
| `series/<id>/series.json` | Series settings (name, episode count, hashtags) |
| `series/<id>/curriculum.yaml` | Topic order and status for that series |

## Golden rules
1. **Never change the look by accident.** Style lives in `src/` (Remotion). Content lives in `series/<id>/episodes/NNN-slug/`.
   An episode agent edits only its own episode folder. Template changes go in their own commit (`template: …`), separate from content.
2. **Every episode must pass `npm run validate -- <series> NNN`** before it is committed.
3. **Humans approve, agents propose.** Nothing is committed until the owner has approved it, and nothing is published without the owner's go-ahead.
   **Solo mode (current):** only the owner works on the repo, so no PRs: after the owner approves in chat, the agent commits
   directly to `master` (template and content as separate commits) and pushes. Switch back to PRs (agents open them, never merge,
   never publish without the `approved` label) once Ifthy or the GitHub Actions agents start contributing.
4. **Accuracy beats cleverness.** Technical facts must be correct for a CS student audience. Research every claim against
   reliable sources (see "Fact-checking" in `docs/EPISODE_SPEC.md`), never take a premise on trust — not even the owner's —
   and say clearly when an idea is inaccurate. If unsure, say so (in your reply, or in the PR once PRs are back).
5. **Original content only.** CS50 inspires the topic order — never copy its slides, footage or wording. No copyrighted characters.
6. When a human corrects an episode (in chat, a PR review comment, or an edit), add a one-line rule to `docs/LESSONS.md`.

## Workflow state (for later: GitHub labels on the session PR / issue once PRs resume — in solo mode the curriculum `status` tracks it)
`planned` → `scripted` (agent opened PR) → `script-approved` (human) → `recorded` (recordings uploaded)
→ `rendered` (preview attached) → `approved` (human) → `published` (links written back)

## Commands
- `npm run validate -- cs 001` — check an episode against the spec (series defaults to `cs`)
- `npm run render -- cs 001` — render (uses recordings if present) → `out/cs-001-….mp4`
- `npm run studio` — live preview / visual debugging
