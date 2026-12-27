# A Thousand Stories — Agent Instructions

A factual storytelling platform: 1,000 real stories of real people. Static Angular SPA on GitHub Pages, no backend in Phase 1. Story data: `src/assets/data/*.json`. Images: `src/assets/images/stories/`.

## Read on demand (never all at once)
- Product: `PRD.md` · Architecture: `STRUCTURE.md` · Decisions: `DECISIONS.md`
- UI/design work: `COLOR.md` first
- Status: **top 60 lines** of `PROJECT_STATUS.md` only (full history: `docs/log/`)
- Memory: `MEMORY.md` index, then load one matching topic file
- Named-person story: `docs/lean-story-protocol.md` first (dispatch + read budget)
- Story work: `docs/daily-story-workflow.md` (mandatory) · JSON shape: `docs/story-template.md` · name rounds: `docs/step-0-name-round.md`

## Commands
`ng serve` · `ng test` · `ng lint` · `ng build --configuration production` · `npm install`
Never run deploy commands — CI/CD via GitHub Actions only.

## Code style
Standalone components (Angular 19+), SCSS only, Angular signals where applicable, no `any`, lazy-load all routes.

## Boundaries
Allowed: `src/`, `docs/`, `.github/`. Ask first: `angular.json`, `package.json` deps, `.github/workflows/`. Never: `node_modules/`, `dist/`, `.angular/`, `*.generated.*`, `.env`.

## Definition of Done
`ng build --configuration production`, `ng test` (relevant subset) and `ng lint` pass; new convention recorded in a rules file.

Mandatory rules (permissions, story content, fact-checking, accessibility) are in `rules.md`, loaded automatically.
