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
- **Human touch flow**: scene-led and relatable; facts arrive through a person's choices, losses and small acts of dignity. A lived story, never a fact sheet (user rule, repeated).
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
- Hand over a draft that only states facts or reads like a report or résumé; a first-time reader must follow, relate and enjoy it.
- Add dependencies without asking — dependency bloat is the #1 drift source.
- Run deploy commands — CI only via GitHub Actions.
- Edit generated output in `dist/` — regenerate instead.

## Workflow
- Ask before dependencies, migrations, workflow changes.
- Update `STRUCTURE.md` in the same PR if layout or module boundaries change.
- Story content must be factually grounded with sources — never invent details.
