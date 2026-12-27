# Lean story protocol — "work on `<name>`"

Load this file first when the user names a person. Goal: read only what is needed,
never twice, and obey every rule in `rules.md` and `docs/daily-story-workflow.md`.
We cut reads, never rules.

## 1. Boot reads (hard cap: 4 file reads + 1 grep)
Already auto-loaded — DO NOT READ: `rules.md`, `AGENTS.md`.
1. `grep` the exact name in `PROJECT_STATUS.md` and `memory/rejected-story-names.md`
   (one call, case-insensitive) → cooldown/held status and prior coverage.
2. `read PROJECT_STATUS.md` lines 1–60 → next story id and live state.
3. `read docs/daily-story-workflow.md` slices only: 12–33 (format), 87–191
   (finish gate, novice English, post-write read), 204–248 (pipeline).
4. `read docs/story-template.md` → JSON shape. Never open a past story JSON to
   copy the format.
5. `read MEMORY.md` (index only); open at most ONE matching dossier if a pointer
   names this person. Skip if no match.

Skip always: `COLOR.md`, `PRD.md`, `STRUCTURE.md`, `DECISIONS.md`, `bp.md`,
`revtokens.md`, `docs/log/*`, `docs/step-0-name-round.md` (name rounds only),
full `PROJECT_STATUS.md`, full `docs/daily-story-workflow.md`.
If the user asks for a name round instead of naming someone, load
`docs/step-0-name-round.md` and stop here.

## 2. Budgets (escalate only on a failed gate)
- File reads before drafting: ≤ 6. `grep` to locate, then `read` with
  `offset`/`limit`. No full-file reads for large docs.
- Re-reads: 0. The only allowed repeat is the mandatory end-to-end read of the
  finished story after the last edit.
- Research: one parallel wave of ≤ 4 focused queries, then ≤ 5 page fetches.
  Batch independent calls in one parallel block or one `execute` script.
  No crawling, no skill loading, no broad site downloads.
  Prefer narrowing to specific sections or API extracts: a full Wikipedia HTML
  fetch dumps ~400 KB of navigation. For Commons images, use
  `list=categorymembers` or the article's `prop=images` plus one batched
  `imageinfo` call; Commons `srsearch` often returns `cirrussearch-too-busy-error`.
- Images: one batched Wikimedia Commons API call to verify 3–5 photos' author
  and licence together; real free-license photos only, no AI images.
- Facts: keep a compact `[F#] fact → source URL` ledger in chat. Check the
  ledger instead of re-searching; add one independent source only to settle a
  name/relationship conflict.
- Writing: one `write` to `src/assets/data/stories/<slug>.json`, then targeted
  `edit`s only. No full rewrites.

## 3. Finish gate (unchanged, mandatory)
1. Chapter-by-chapter verdict in chat: sourced human turn + emotion + pass/fail.
2. One full read of the finished story for human touch, flow, right emotion,
   repeated beats/sentences and novice English; double-check confused names
   against two sources and add the settling source to `sources[]`.
3. `node scripts/check-story-craft.mjs <slug>` — clear every BLOCK in one pass.
4. `node scripts/build-story-index.mjs`, `ng build --configuration production`,
   then `npm run prerender` (the build cleans `dist/`). Run `ng lint` if a
   target exists; skip `ng test` for JSON-only work.

## 4. Live read ledger (chat, one short line per read)
`path:lines | why | repeat?`
If a planned read repeats a line already in the ledger, stop and use the ledger.

## 5. Handover line
`Read budget: N file reads, M lines, 0 unnecessary re-reads | research: Q queries / P pages | audit: node scripts/story-token-audit.mjs <session-id>`
