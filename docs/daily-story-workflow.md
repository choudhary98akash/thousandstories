# Daily Story Workflow

One real story per day, added to the platform. Each story is a long-form,
archive-quality narrative. The reader must feel they have sat down with the
person's whole life.

Data layout (ADR-004): every story lives in its own
`src/assets/data/stories/<slug>.json`; `stories/index.json` holds the card
summaries the app lists everywhere. After writing a story file, regenerate the
index with `node scripts/build-story-index.mjs`.

## Format requirements (mandatory)

- **Intro — ~100 words.** A 100-word opening that hooks the reader and sets the
  scene before the detail begins. Lives in the `introduction` field and renders
  as the "The beginning" chapter.
- **Total length — 2,500 to 3,500 words.** Counted across `introduction` +
  all `chapters`.
- **Per-story flow.** Each story chooses its own `chapters` and headings; they
  are NOT fixed templates. Typical arc (adjust to the life):
  1. Early life & family (detailed, grounded in places and dates)
  2. Education / formative years, and the path that changed everything
  
  3. Hardships, failures, setbacks (rendered honestly, with facts)
  4. Major works / the defining achievement (substantial detail)
  5. Legacy & impact
  6. Lesson (short, earned, never preachy)
- Every chapter: 2–4 paragraphs, ~300–600 words each. Names, dates, places,
  numbers must be real and traceable.
- **Multiple pictures — 3 to 5 free-license images.** Each reflects a different
  part of the story (early life / work / achievement / legacy), attached to the
  chapter it illustrates via `chapter.media` and rendered beside the text as a
  floated figure with caption + credit. The portrait lives in `heroImage`.
- **Real sources.** `sources[]` must cover both facts AND image attribution.

## Reader-first — the orator's plan (mandatory)

The reader may have no clue who this person is, what era, or what place they
lived in. The story must first *familiarize*, then *convey* — the way a good
speaker warms a room before making the point.

- **Assume zero prior knowledge.** Never open inside the person's world without
  first locating the reader. Test every paragraph: would someone hearing this
  name for the first time follow without re-reading?
- **Open with coordinates.** The intro + first chapter must establish, plainly:
  time, place, who this person was, and why their life matters — before any
  detail or jargon.
- **Anchor every name, place and term at first mention.** Tag it in line so the
  reading never breaks — "Fort Sumter, the federal fortress in Charleston
  harbour"; "milk sickness, a poisoning from cows that grazed on a bitter weed";
  "the Whig Party, a rival of the Democrats".
- **Orient before diving deep.** Open each chapter with a linking sentence that
  re-anchors time and place ("By the winter of 1864…", "Meanwhile, a thousand
  miles away…") so the reader always knows where the story stands.
- **Clarity over ornament.** Short sentences, plain words, active verbs, one
  idea per paragraph, concrete numbers with familiar comparisons. Cut anything
  that makes a reader re-read. The point must carry — never hide it behind
  flourish.
- **Orator's test.** Read the chapter aloud. If a sentence stumbles, rewrite it.

## Narrative flow — feel it, don't dump it (mandatory)

Facts are the material, not the delivery. A verified fact must arrive inside a
scene, a choice or a consequence — never as a standalone inventory item. The
reader should feel they have followed one life, not read a file.

- **No information dumping.** Never run a string of bare facts in sequence
  ("He did X. He did Y. He did Z."). Group them around a single human beat —
  a decision, a loss, a risk, a small detail that carries meaning — and let the
  facts support that beat.
- **Give the person interiority.** What did they want, fear, choose, refuse,
  regret? When a letter, speech or memoir records a feeling, use it. When it
  does not, show the feeling through what the person *did* — never invent a
  thought or emotion.
- **Scenes, then meaning.** Open a moment in a real place with concrete detail,
  then draw the reflection from it. Do not state the theme first and illustrate
  it afterwards.
- **Vary the rhythm.** Short sentences for impact, longer ones for reflection.
  Break up lists. Read aloud: if a paragraph sounds like a résumé or a report,
  rewrite it.
- **Keep the source ledger out of the story.** Source conflicts, hedges and
  myth-debunking belong in the research notes and `sources[]` notes, not in the
  reader-facing prose. State only what is established, and state it warmly.
- **Flow test.** For each chapter, ask: does this read like a life unfolding, or
  like facts being delivered? If it is the latter, find the human thread and
  lead with that.

### Story finish gate — human touch, flow and right emotion (strict user rule, 2026-12-25)

**This is inspiration, not Wikipedia.** The user found that stories 55–84
(after Harland Sanders) drifted into date-led fact chains despite earlier
notes. A factually correct, well-sourced story that reads like a chronicle is
**failed work**. This gate runs **when the story finishes**, before handover
and before commit. It is not optional and cannot be skipped on a long batch.

Run `node scripts/check-story-craft.mjs <slug>` (or no argument for all
stories) and clear every `BLOCK`, then do the full human read below.

**Hard blocks (mechanical):**
- Intro opens on a birth record, resume summary or career inventory instead of
  a human moment with time and place.
- Date-chain paragraph: 3+ year-stamped sentences in one paragraph, or 2+ in
  a short (≤4 sentence) paragraph. Example of the failure: "In August 1899 he
  started a company. The company closed in January 1901. In November 1901 the
  backers formed a new firm. In 1902 he walked out."
- Essay or moralizing patch used instead of a scene ("This shows that…",
  "Think about what that meant…", "The lesson is…").
- Repeated 8- or 12-word passages, missing alt text or image credit, fewer
  than 3 images, or prose outside 2,500–3,500 words.

**Human gate (read the whole story, introduction to last line, in one pass):**
1. **Opening hook.** ~100 words. Opens on a person in a real moment — a choice,
   a loss, a risk, a question, a small act of dignity — and orients a reader
   who has never heard the name. Then bring in the date and number.
2. **One human turn in every chapter.** Each chapter turns on a sourced choice,
   refusal, risk, loss or act of dignity. If a chapter can be summarised as
   "she did X, then Y, then Z", or as a list of titles, products or awards,
   rewrite it around the human turn. Facts support the beat; they never replace
   it.
3. **Right emotion, sourced only.** Ask what the moment calls for — fear,
   grief, stubbornness, relief, shame, wonder, quiet pride — and make sure the
   prose carries that feeling. Use recorded words or visible actions. Never
   invent a thought or feeling, and never write an emotion the scene has not
   earned. Show it through what the person said or did.
4. **Overall flow and scene-to-scene pull.** Check two levels in the
   start-to-end read:
   - **Whole-story arc**: one through-line set up in the intro, developing with
     rising stakes across chapters, and paid off or echoed in the final lines,
     so the reader feels one continuous life from first sentence to last — not
     eight separate episodes. Never lose the opening thread.
   - **Chapter handoffs**: each chapter opens on a sourced human moment that
     picks up the previous chapter and re-anchors time and place, and ends on
     an image, quote or consequence that pulls the reader into the next —
     never a statistic or an inventory line. Check every boundary (end of
     chapter N → start of chapter N+1) for an unexplained time jump or a cold
     start; bridge it in the prose.
   When sources are thick in numbers and thin in scenes, lead with the human
   beat and keep figures short and in its service. No essay transitions, no
   trophy counts, no source-conflict hedging in the prose.
5. **Relatability before information.** A reader who knows nothing about the
   person must care about what happens next. Read a chapter aloud: if they want
   to skip, rewrite it.
6. **Plain novice English, zero repeats, double fact-check** (rules below).

**Worked example — chronicle vs lived story (Henry Ford, 1899–1903):**

- FAIL (Wikipedia chronicle): "In August 1899, with money from Detroit lumber
  merchant William H. Murphy, he started the Detroit Automobile Company. The
  cars cost too much and did not work well enough. The company closed in
  January 1901. In November 1901 the backers formed the Henry Ford Company. In
  1902 they brought in Henry M. Leland. Ford walked out."
- PASS (same facts, human turn + right emotion): Murphy and his backers had
  paid for the cars that failed, so Ford answered with a racer built with C.
  Harold Wills and won in October 1901. When the backers brought in Leland to
  run the firm that carried Ford's own name, he refused to work under another
  man's control and walked out — losing the right to use his name for a time.
  Years later he proved the cars were real by driving one across frozen Lake
  St. Clair at about 91 miles an hour. The dates and names are all still there;
  the reader now feels the stubbornness and the cost of it.

**Written verdict before handover or commit.** State it in the handover and in
`PROJECT_STATUS.md`, chapter by chapter: the human turn, the emotion it
carries, and pass/fail — e.g. `Intro: 2013 grandson question / wonder; ch1
schoolroom + father's death / loss; … ; craft check 0 BLOCK; full read clean`.
Any failing chapter is rewritten before the story is finished.

### Novice-level language — non-negotiable user rule (2026-11-27)

The user asked for story language "like a novice person could understand". Apply
this to the introduction, the `shortDescription` and every chapter paragraph
before a story is handed over — not only when the user asks again.

- **Short sentences, everyday words.** One idea per sentence. If a sentence
  needs a second read, rewrite it. Prefer a verb to an abstract noun.
- **Explain hard terms at first mention.** Say what a title, old word or
  technical term means in the same sentence: "ashigaru, a poor farmer paid to
  fight", "kampaku, the regent who ran the court for the emperor". Do not leave
  a reader guessing.
- **Simplify words, never facts.** The scenes, dates, numbers, sources and
  truth-gate blacklist stay exactly as researched. Plainer language must not
  add, drop or soften a fact.
- **No showy wording.** Cut grand phrases and ornament. Read a chapter aloud:
  if it sounds like a book written for experts, make it simpler.
- **Check before handover.** Run this pass on every new story, and on any story
  that is rewritten. A factually correct but hard-to-read draft is not done.

### Post-write read and double fact-check — non-negotiable user rule (2026-11-30)

The user found repeated passages and a wrong parent in the J. K. Rowling story
after it had already been committed. This pass is mandatory for every story,
before handover and before commit, not only when the user asks again.

- Read the whole story from the introduction to the last paragraph in one pass.
  Compare chapters against each other, not just inside each chapter.
- Remove near-duplicate beats: the same event told twice (two versions of a
  publisher handing a manuscript to a child, two versions of an American book
  deal), the same detail repeated across paragraphs (a suitcase of chapters,
  a sleeping baby), and closing paragraphs that restate the previous one.
- Check every family or working relationship against at least two independent
  sources when names are similar or roles overlap. State the relationship once,
  with the correct name, so the reader never sees two competing versions.
- Add the source that settles the confusion to `sources[]`.
- If a story is revised later, repeat the whole pass before committing again.

## Daily input format
```
HOOK (~100 words): <the opening hook to be refined, or a seed for it>
PERSON: <full name>
EXTRA (optional): <anything specifically worth covering>
```

## Step 0 — choosing the person

Only needed when the user asks for a name round (not when a name is given).
Full rules — four gates (archetype, coverage, image pre-check, truth pre-check), the rejected-names rule and the standing India/rags-to-riches default: `docs/step-0-name-round.md`.

## Pipeline (runs each day, per story)
1. Read the hook and confirm the person. If the user asked for a name round
   instead of giving a name, run Step 0 first and wait for the pick.
2. Research: dates, places, family, education, hardships, works, legacy — web
   search + archives. Never invent.
3. Write the story into `src/assets/data/stories/<slug>.json` (one file per
   story — mirror of `src/assets/images/stories/<slug>/`) with the
   `Story` schema (ADR-004). Use `docs/story-template.md` for the JSON shape —
   do not open an existing story file just to copy the format. Include the
   canonical fields where available:
   `slugKey: "stories/<slug>"`, `person: { name, bornLabel }`, `verifiedAt`: 
   - `id`: next free id (current max + 1)
   - `shortDescription`: short card teaser (1–2 lines)
   - `introduction`: ~100-word hook that also sets time, place, person, stakes
   - `chapters: [{ heading, paragraphs[], media? }]` with the story's own flow;
     `media` = the image (src/alt/caption/credit) for that chapter
   - `country/state/city`, `category` + `tags` (themes)
   - `heroImage` (portrait) + `chapter.media` images with captions and credits
   - `sources[]`: verifiable references incl. image credits
   3.5. Regenerate the list index (keeps the app's always-loaded payload in
   sync): `node scripts/build-story-index.mjs` — it validates slug/filename,
   required fields and source count, then rewrites `stories/index.json`.
   3.5. Familiarity check (reader-first): scan for names/places/terms introduced
   without context; confirm coordinates (time/place/who/why) are set in the
   opening and each chapter re-anchors the reader.
   3.6. **Story finish gate (mandatory)**: run
   `node scripts/check-story-craft.mjs <slug>` and clear every `BLOCK`, then
   read the full draft in one go for human touch, flow, right emotion, repeated
   beats and sentences, and novice English; verify any easily confused name or
   relationship against two sources and add the settling source to `sources[]`.
   Record the chapter-by-chapter verdict. Do not hand over or commit until this
   passes.
4. Add free-license images (≥3):
   - source from Wikimedia Commons / government archives / open-footage sites
   - download to `src/assets/images/stories/<slug>/` (one folder per story)
   - record author + license per image in `sources[]`
5. Word-count check: total 2,500–3,500 (intro ~100). Adjust until in range.
6. Verify: `ng build --configuration production` passes; `node scripts/build-story-index.mjs` clean; sitemap + prerender scripts still succeed (lint target not
   configured yet). Run `npm run prerender` **after** the production build: the build cleans `dist/`, so prerendering before it leaves no story shells in the final output.

## Hard rules
- Never fabricate facts, figures, or quotes. Research first, then write.
- Every claim about a named person is traceable to a source.
- Images must carry an open/free license; record author + license.
- Keep the reader's trust: when facts are uncertain, say so — never invent
  drama.
- One story per day — the length is the point, so quality over quantity.