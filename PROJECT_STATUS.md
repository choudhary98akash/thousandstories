# A Thousand Stories — Status

- Phase: Phase 1 — Daily Story Pipeline
- Milestone: Angular scaffold + deploy live; daily story pipeline defined (see `docs/daily-story-workflow.md`)
- Content: 32 stories in `src/assets/data/stories/` (ADR-004 per-story files, one `<slug>.json` each + lightweight `index.json` for cards/search) — Lincoln (1), Kalam (2), Jobs (3), Oprah (4), Satyarthi (5), Murad (6), Malala (7), Yunus (8), Keller (9), Mandela (10), Grandin (11), Muhammad Ali (12), Vandana Shiva (13), Sor Juana Inés de la Cruz (14), Tenzing Norgay (15), Savitribai Phule (16), Louis Braille (17), Michael Faraday (18), Dwarkanath Kotnis (19), Meghnad Saha (20), Madam C. J. Walker (21), Jadav Payeng (22), Pelé (23), Toyotomi Hideyoshi (24), Anandi Gopal Joshi (25), J. K. Rowling (26), Elijah McCoy (27), Charles Dickens (28), Bessie Coleman (29), Susan La Flesche Picotte (30), Hideyo Noguchi (31), Sir Douglas Nicholls (32). All follow the long-form narrative per `docs/daily-story-workflow.md`: reader-first "orator's plan" (assume zero prior knowledge; orient before conveying), 2,500–3,500 words, free-license images with credits, full sources. The legacy fixed-section fallback stays in the component for back-compat.
- Editorial format (ADR-002): `StoryChapter { heading, paragraphs[], media? }` — chapter media floats beside text (inline figure, alternating sides), Source Serif 4 reading font + drop caps, numbered chapters. No separate image gallery.
- Reader feedback channel: `mailto:choudhary98akash@gmail.com` in the footer (all pages) and on the About page.

## Latest sessions (condensed)

- Story 29 Bessie Coleman, "The Girl Who Crossed the Sea to Fly": truth-gated chronology (FAI licence 1921, Waxahachie segregated entrance, Jesse Binga funding) and a 5-source image set; committed.
- Story 30 Susan La Flesche Picotte, "The Doctor Who Came" — 2,584 words, 8 chapters, 4 images, 13 sources. Gate: "first American Indian woman to earn a medical degree" (Carlos Montezuma earned an MD in 1889 too). 1,200+ patients / ~400 sq mi; Walthill hospital opened January 1913. Post-write repetition pass done.
- Story 31 Hideyo Noguchi, "Too Small to See" — 3,300 words, 8 chapters, 5 images, 16 sources. Birth date given as 1876 (9 vs 24 November conflict recorded); marriage 1912; luetin experiment on 571 people without consent stated plainly; own untreated syphilis stated.
- Story 32 Sir Douglas Nicholls, "Equal Duties" — 2,923 words, 8 chapters, 6 images, 23 sources. First Aboriginal Governor of an Australian state (SA, 1976); knighted 1972; Oceania coverage cell closed.
- Build state: index regenerated to 32 summaries, sitemap 38 URLs, 32 story pages prerendered, production build green with the known 182-byte SCSS budget warning; `ng lint` still has no target.
- Coverage after 32 stories: US 9, India 8, Europe/UK 3, Medicine 3, Africa 1, South America 1, Canada 1, East Asia 2, Oceania 1.
- Full history (2026-09-07 → 2026-12-02): `docs/log/status-log-2026-09-to-12.md` — read only when a past session is specifically needed.

- Next steps:
  1. Next story: id 33 (33/1000) — fresh Step 0 needed. Read `memory/rejected-story-names.md` first: the seven unpicked names from the 2026-12-05 Oceania round are on cooldown, as are all written stories and the hard rejects. Blacklists and licences for older rounds live in `memory/session-2026-11-27.md`, `-26.md`, `-25.md`, `-21.md`, `-12-03.md` and `-12-05.md`.
  2. Coverage gaps still open (counted across 32 stories): Europe/UK 3/32, Medicine 3/32, Northeast India 1/32, Africa 1/32 as a subject (South Africa; Ghana is a setting), South America 1/32 (Brazil), Canada 1/32, East Asia 2/32 (Kotnis's China setting, Noguchi's Japan), Oceania 1/32 (Australia). The US is 9/32 and India 8/32; Native American history is covered once. Run a fresh Step 0 and confirm the next default region (the standing India preference has been overridden several times).
  3. Minor build-tooling nit: the prerendered `og:image:alt` is a hardcoded "Portrait of <Name>", so it misdescribes a bust (Braille) and a painting (Phule). The in-story `heroImageAlt`/`caption` are honest. Worth teaching `scripts/prerender-stories.mjs` to read the story's own alt text (ask first — build scripts are not in the "allowed" list)
  4. Optional later: @angular/ssr prerendering for strongest per-story indexability
  5. Visual QA on a real phone (header, footer grid, reader layout)
  6. Add `"ebook"` to `staticPaths` in `scripts/generate-sitemap.mjs` so `/ebook` is indexed — needs approval (scripts/ is not in the allowed list)
- Blockers: None
- Note: `ng lint` has no target configured (ESLint not installed). Definition of Done lint step skipped until we add angular-eslint (ask first before adding deps).
- Last updated: 2026-12-05
