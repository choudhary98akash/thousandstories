# Step 0 — choosing the person

Split out of `docs/daily-story-workflow.md` on 2026-12-06 (token diet, see `revtokens.md`). Read this file only when the user asks for a name round.

**Before pitching, read `memory/rejected-story-names.md`.** It lists every name
the user has rejected, every story already written, and every name recently
pitched but not chosen. Never show a listed name again unless the user
explicitly asks for it. When the user rejects a new name, add it to that file in
the same session.

## Batch process (user rule, 2026-12-17)

When the user asks for the next batch:
1. **First pitch (no other gates).** Give 6–8 famous personalities with a clear rags-to-riches / self-made rise. Do not block this pitch on coverage, image, or truth pre-checks. For each name, write a ~250-word summary that tells the rise plainly (where they started, what they lacked, what they did, and what they reached).
2. **After the user picks or reacts.** Run the remaining gates before research or writing: coverage check (report gaps, do not silently substitute), image pre-check (≥3 verified PD/CC BY/CC BY-SA files with author/licence), and truth pre-check (no claim that fails verification). Report any gate failure plainly, then offer the nearest clean alternative.

Pitch 6–8 names at once, never one at a time.

**1. Archetype gate — HARD RULE (2027-01-01): the person must have become something out of nothing.** This is not a preference. Reject anyone whose start was comfortable, whose launch used family savings or family capital, or who came from an elite school or a secure elite career — no matter how famous they became or how real their later risks were (Jeff Bezos was rejected on this gate). Check the start first, before pitching or researching.

Prioritise
people who started with nothing and reached a national or global peak on their
own work:
- **Rags to riches** — a materially poor start, self-made, no family capital,
  no elite education, no patron. This is the default preference.
- **The overlooked striver** — first, only, or among the very first from their
  group, region, caste, community, or generation to do it.
- **The person the record skipped** — credited only to a partner, an employer,
  an institution, or a patron; or dropped from the official account entirely.

The one question a candidate must be able to answer in a single line: *how did
someone with nothing end up with everything?* A pitch without that is not ready.

**Standing user preference (set 2026-09-26). the rags-to-riches archetype unless the user says otherwise.
Where the archetype and the coverage filter disagree, say so in one line and
let the user choose — do not silently substitute a different region.

**2. Coverage filter — close the zero cells.** Read the coverage gaps in
PROJECT_STATUS.md and weight the round toward empty categories and regions (as
of 2026-09-26: Europe 0/15, Medicine 0/15, Environment 0/15, East Asia 0/15,
Africa 2/15, Technology 1/15). The archetype never overrides a zero cell — a
candidate that is both self-made *and* from an uncovered region goes first.
Aims and near-misses from the user are recorded; if a suggestion round is
declined twice, re-pitch it later rather than dropping it. This is not much that of an issue though it could be used kind of 50,50.

**3. Image pre-check — never pitch an unlicensable name.** For each candidate
before offering it: list Commons files (`list=search srnamespace=6`, or
`list=categorymembers cmtype=file` for a full sweep), then batch-verify licence
+ author in ONE call (`prop=imageinfo&iiprop=extmetadata`). Reject the name if
it does not have ≥3 individually verified PD / CC BY / CC BY-SA files. Put the
licence and author per file in the pitch so the check is never repeated during
writing.

**4. Truth pre-check.** Reject the name if the famous version contains a claim
that fails verification (misattributed firsts, invented quotes, fabricated
episodes, disputes presented as settled). Log every rejected fact in the session
memory file so it is never resurrected.

**5. World-known or forgotten-but-worthy (user rule, 2026-12-17).** Prefer
people the world already knows and appreciates — the Lincoln, A. P. J. Abdul
Kalam, Oprah Winfrey, Colonel Harland Sanders kind — or people who were once
famous but slipped from memory. The reader should either recognise the name
with warmth or feel "why didn't I know this person?" A name with no recognition
path and no extraordinary hook does not belong in the round.
