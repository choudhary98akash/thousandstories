# Token diet — change record (2026-12-06)

Everything done to cut per-request and per-session context cost, written so it can be
undone in one minute if it does not help.

- Base commit before changes: `002620738687d271f40a4d7d65ebbbd84ea774bc`
- Backup of every edited file: `.revtokens-backup/` (gitignored)
- Measure again with the same method used below (see "How this was measured").

## Why

Measured from the local session database (`~/.local/share/opencode/opencode.db`):

- Every request paid **~12,500 tokens before doing any work** (measured first
  request of a fresh session: `input 10,603 + cache read 1,920`).
- This project had **92 sessions**, `43.9M` input + `566.8M` cache-read tokens.
- `32.5 MB` of tool output (~8.1M tokens) went into context, of which:
  - `websearch` 12.3 MB (each search dumped ~26 KB)
  - `webfetch` 9.4 MB (each page capped at ~50 KB)
  - file reads 6.4 MB
- `PROJECT_STATUS.md` was read **23 times** for **752 KB** — it had grown to
  72 KB of append-only history and was often read twice in one session.
- `docs/daily-story-workflow.md`: 32 reads, 346 KB, although Step 0 is only
  needed on name rounds.
- Only 2 skills were ever used in this project (`firecrawl`, `opencode`), yet 38
  skill descriptions were advertised on every request.

## Changes

### 1. `opencode.json` — 83 → 673 bytes (config, no content)

```json
{
  "automations": false,                                  // removes 1,328-token automation tool schema
  "experimental": { "image_generate": false, "video_generate": false },  // ~337 tokens
  "tool_output": { "max_bytes": 30000 },                 // was 51,200; caps huge tool results
  "permissions": [ ... deny flutter-*, supabase*, design, design-system, editor-v1 ]
}
```

- Removes the `automation`, `generate_image`, `generate_video` tool namespaces:
  **−1,665 tokens per request**. (Verified live: the catalog update notice fired
  immediately after saving.)
- Hides 12 unused skills: **−1,481 tokens per request**. Loaded skills are still
  available by ID if a deny rule is removed.
- Kept: `brag`, `hyperframes*`, `media-use` (used for promo videos),
  `firecrawl*`, `opencode`, `report`, `find-skills`.
- `tool_output.max_bytes` 51,200 → 30,000: halves the 50 KB page reads/fetches.
  Full output is still written to the managed tool-output file, so `grep` on it
  still works.
- **Config is live.** Save/remove a field and it applies without restart.

### 2. `PROJECT_STATUS.md` — 72,235 → 4,811 bytes

Live facts, a condensed summary of the last four sessions, then the existing
Next steps / Blockers / Note verbatim. All old "Done today" blocks — including
the detailed 2026-12-05 entries — moved **verbatim** to
`docs/log/status-log-2026-09-to-12.md` (69,114 bytes, 2026-09-07 → 2026-12-05).

Effect: a "get context" read drops from ~12,300 tokens to ~1,200, and the
history is still on disk when a past session is specifically needed.

### 3. `MEMORY.md` — 8,162 → 4,124 bytes

Same 33 pointers, one short line each, grouped into: hard user rules, story
dossiers, sessions, features. No pointer was dropped.

### 4. `AGENTS.md` — 1,964 → 1,450 bytes, `rules.md` — 3,557 → 2,594 bytes

Removed duplication between the two files (boundaries/DoD repeated) and
compressed the wording. **Every rule and every reason is still present** —
permissions, human-touch flow, novice language, post-write read, double
fact-check, accessibility, responsive specificity, images, no fabrication.

Read order now says: "top 60 lines of `PROJECT_STATUS.md`", not the whole file.

### 5. `docs/daily-story-workflow.md` — 14,275 → 11,835 bytes

- Step 0 section (2,852 bytes, only needed on name rounds) moved verbatim to
  `docs/step-0-name-round.md`; the workflow keeps a 3-line pointer.
- Pipeline step 3 now says: use `docs/story-template.md` for the JSON shape,
  do not open an existing story file to copy the format.

### 6. New: `docs/story-template.md` (2,861 bytes)

Complete `Story` JSON skeleton + required fields + length/shape rules. Replaces
reading a ~30 KB story file (~7,500 tokens) every time a story is written.

### 7. `.gitignore` — added `.revtokens-backup/`
### 8. `STRUCTURE.md` — docs/ tree lists the three new docs files (layout note)

## Added files

- `docs/story-template.md`
- `docs/step-0-name-round.md`
- `docs/log/status-log-2026-09-to-12.md` (moved history, verbatim)
- `revtokens.md` (this file)
- `.revtokens-backup/` (originals; gitignored)

## Expected saving

- Per request: ~12,500 → ~8,800 tokens (**−30%**), from config + rules only.
- "Get context" session: previously ~800k–1 MB input; now reads ~5 KB status +
  ~4 KB memory index, and the history file only on request.
- Story session: ~7,500 fewer tokens (template instead of a full story file)
  plus ~700 fewer per workflow read.
- Tool output: big reads/fetches capped at 30 KB instead of 50 KB.

## How to revert

### Option A — copy the backups back (works even after a commit)

```bash
cp .revtokens-backup/AGENTS.md AGENTS.md
cp .revtokens-backup/rules.md rules.md
cp .revtokens-backup/MEMORY.md MEMORY.md
cp .revtokens-backup/PROJECT_STATUS.md PROJECT_STATUS.md
cp .revtokens-backup/opencode.json opencode.json
cp .revtokens-backup/docs/daily-story-workflow.md docs/daily-story-workflow.md
cp .revtokens-backup/STRUCTURE.md STRUCTURE.md
rm -rf docs/log docs/story-template.md docs/step-0-name-round.md
```

(`MEMORY.md` and `memory/` are gitignored, so the backup is the only copy of the
old index — do not delete `.revtokens-backup/` until you are happy.)

### Option B — git, while the changes are still uncommitted

```bash
git restore .gitignore AGENTS.md PROJECT_STATUS.md opencode.json rules.md docs/daily-story-workflow.md STRUCTURE.md
rm -rf docs/log docs/story-template.md docs/step-0-name-round.md
```

### Partial revert (most likely)

- Want a skill back (e.g. `design` for UI work)? Delete its deny line in
  `opencode.json` → it returns immediately.
- Want automations / image / video tools back? Delete that field in
  `opencode.json`.
- Want the full status history visible again? `cat docs/log/status-log-2026-09-to-12.md >> PROJECT_STATUS.md`.
- Want Step 0 inline again? Paste `docs/step-0-name-round.md` (without its first
  3 lines) over the pointer section in the workflow.
- Too much truncation? Raise `tool_output.max_bytes` back to `51200`.

## Verification done

- `opencode.json` parses; the live catalog dropped `automation`,
  `generate_image`, `generate_video` and 12 skill IDs.
- `node scripts/build-story-index.mjs` → `32 story summary (ies)`, no change to
  `stories/index.json`.
- `npx ng build --configuration production` → **green** in 41.2 s, initial
  290.34 kB, only the known 182-byte `story-detail.scss` budget warning.
- `ng lint` still has no target (pre-existing, unchanged).
- No application code was touched, so `ng test` was not re-run.

## How this was measured

Read-only queries against `~/.local/share/opencode/opencode.db` with
`node:sqlite`, e.g.:

```bash
node -e "const {DatabaseSync}=require('node:sqlite');const db=new DatabaseSync(process.env.HOME+'/.local/share/opencode/opencode.db',{readOnly:true});console.log(db.prepare(\"select tokens_input,tokens_cache_read from session_v2 where directory like '%thousandstories%' order by time_updated desc limit 5\").all())"
```

To check the new baseline, start a fresh session, ask a trivial question, then
read the first assistant message's `tokens.input + tokens.cache.read`.

Automatic per-session report (tokens + repeated file reads), added 2026-12-27:

```bash
node scripts/story-token-audit.mjs --recent 5
node scripts/story-token-audit.mjs <session-id>
```
