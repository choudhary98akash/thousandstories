# A Thousand Stories Rules

## Permissions
- Allowed: `src/`, `docs/`, story data JSON, components, services, models
- Ask first: `angular.json`, `package.json` deps, `.github/workflows/`, deployment config
- Never: `node_modules/`, `dist/`, `.angular/`, `.env`, secrets, lockfile auto-updates — build artifacts and secrets must never be committed

## Must
- Run `ng lint` and `ng build --configuration production` before finishing.
- Story data stays in `src/assets/data/` (static GitHub Pages hosting).
- Every static route listed in the sitemap (and every other top-level app route) must have a prerendered `index.html` shell, and router URLs must ignore trailing slashes; on GitHub Pages a missing shell returns 404/noindex and `/stories/` otherwise binds an empty `:slug`.
- Every story has sources — the project identity is truth-first.
- **Hard story-subject rule — "something out of nothing" (set 2027-01-01)**: every story must be about a person who became something out of nothing. Require a genuinely poor or deeply disadvantaged start, no family money, no elite education, no patron, and a self-made rise. Check the start before accepting any name: if the launch rested on family savings, family capital, a privileged upbringing or a secure elite career, reject the name even if the person later took real risks or became famous. Jeff Bezos was rejected on this rule (Princeton, a senior vice president job at D. E. Shaw, and $300,000 of his parents' retirement savings to start Amazon). Do not pitch or write anyone who fails this gate.
- **Story finish gate — human touch, flow and right emotion (strict, non-negotiable)**: this project is inspiration, not Wikipedia. Before ANY story is handed over or committed, read the introduction and every chapter in one pass and verify: (1) the intro opens on a human moment, never a birth record or career list; (2) every chapter turns on a real, sourced human beat — a choice, loss, risk, refusal or small act of dignity — not "In year X he did A, in year Y he did B"; (3) the emotion of each moment is right and sourced through recorded words or actions, never invented feelings; (4) one overall through-line runs from the intro to the last line with rising stakes, carried by explicit chapter handoffs from scene to scene, with no essay patches, moralizing or trophy counts. Write the chapter-by-chapter verdict (human turn + emotion + pass/fail) before finishing; rewrite any chapter that fails. Run `node scripts/check-story-craft.mjs <slug>` and clear every BLOCK. Full checklist: `docs/daily-story-workflow.md`.
- **Story flow — overall arc and scene-to-scene pull (strict, non-negotiable)**: flow matters as much as factual accuracy; a correct story that reads like a report fails. Two levels must both work: (1) **Overall flow** — the whole story has one through-line set up in the intro, carried forward with rising stakes from chapter to chapter, and paid off or echoed in the final lines, so the reader feels one continuous life from first sentence to last, not eight separate episodes; (2) **Chapter handoffs** — every chapter opens on a sourced human moment that picks up the previous chapter and ends on an image, quote or consequence that pulls the reader into the next, never on a statistic or achievement list. In the start-to-end read, check the whole arc (intro → ch1 → … → last line) AND every boundary (end of chapter N → start of chapter N+1): no unexplained time jump, no cold start, no drift into chronicle, no loss of the opening thread. When sources are thick in numbers and thin in scenes, put the human beat first and keep figures short and in its service; cut inventory lines. If a reader would skip a chapter, rewrite it before handover.
- **Plain novice-level English**: short sentences, everyday words, one idea per sentence; explain a special or old term at first mention. Simplifying words never changes a fact, scene or source.
- Read the finished story start to end before handover or commit; remove repeated facts, scenes, sentences and near-duplicate passages (the Rowling story shipped with repeats; a factually correct draft is not done until this read passes).
- Double fact-check easily confused names and relationships against two independent sources; state each relationship once with the correct name (Alice Newton was Nigel Newton's daughter, not Barry Cunningham's).
- Semantic HTML and ARIA attributes (accessibility is a core requirement).
- Alt text on all images.
- Mobile-first responsive design (stories are read on phones).
- In media queries, nest overrides under the same parent as the base selector (e.g. `.featured-story .featured-grid`); a lower-specificity mobile rule is silently ignored and leaves the desktop layout on phones.

## Must not
- AI-generated images of people. Real photos only, public-domain or freely licensed (GODL/CC BY(-SA)); credit author/source + license exactly as stored in `src/assets/data/*.json`.
- Fabricate or fictionalize stories — credibility is the product.
- Write a story about someone who started from comfort, family money or an elite career — every subject must have become something out of nothing.
- Hand over or commit a draft that only states facts or reads like a report, résumé or Wikipedia chronicle; a first-time reader must follow, relate, feel the right emotion and enjoy it.
- Write date-chain prose ("In 1899 he did X. In 1901 he did Y."), bare achievement lists, birth-record openings, or essay/moralizing patches in place of a sourced human scene.
- End a chapter on a statistic or start the next with an unexplained time jump or policy inventory; never bury the sourced human beat under figures.
- Add dependencies without asking — dependency bloat is the #1 drift source.
- Run deploy commands — CI only via GitHub Actions.
- Edit generated output in `dist/` — regenerate instead.

## Workflow
- **Commit and push only when the user explicitly asks.** Never commit or push on your own after a fix, a rule edit, a build, or a handover; leave changes in the working tree until asked.
- Ask before dependencies, migrations, workflow changes.
- Update `STRUCTURE.md` in the same PR if layout or module boundaries change.
- Story content must be factually grounded with sources — never invent details.
