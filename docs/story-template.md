# Story file template

Use this instead of reading an existing story JSON to copy the format. That is the whole point: one 2 KB template, not a 30 KB story.

**File:** `src/assets/data/stories/<slug>.json` — the filename must equal `slug`.
**Images:** `src/assets/images/stories/<slug>/` — paths in the JSON are `assets/images/stories/<slug>/<file>`.
**After writing:** `node scripts/build-story-index.mjs` (validates id/slug/title/shortDescription/country/category/heroImage/sources), then `ng build --configuration production`.

```json
{
  "id": 33,
  "slug": "person-slug",
  "slugKey": "stories/person-slug",
  "title": "Short evocative title",
  "personName": "Full Name",
  "person": { "name": "Full Name", "gender": "female", "bornLabel": "1876–1928" },
  "shortDescription": "1–2 line card teaser in plain English.",
  "country": "Japan",
  "state": "Optional state/region",
  "city": "Optional town",
  "category": ["Medicine", "Science"],
  "birthYear": 1876,
  "deathYear": 1928,
  "storyDate": "1876–1928",
  "heroImage": "assets/images/stories/person-slug/portrait.jpg",
  "heroImageCaption": "Who is in the photo and when · Author, license, source",
  "introduction": "~100-word hook that sets time, place, person and stakes.",
  "chapters": [
    {
      "heading": "Chapter heading in plain words",
      "paragraphs": ["Paragraph 1.", "Paragraph 2.", "Paragraph 3."],
      "media": {
        "src": "assets/images/stories/person-slug/photo.jpg",
        "alt": "What the image shows (required, honest).",
        "caption": "Reader-facing caption.",
        "credit": "Author · License · via Wikimedia Commons"
      }
    }
  ],
  "sources": [
    {
      "title": "Page or book title",
      "publisher": "Publisher or site",
      "url": "https://…",
      "publishedDate": "2024",
      "note": "Optional: what this source settles or conflicts."
    }
  ],
  "tags": ["theme", "place", "event"],
  "verified": true,
  "verifiedAt": "2026-12-06"
}
```

## Required by the index build
`id`, `slug` (== filename), `personName`, `title`, `shortDescription`, `country`, `category` (array), `heroImage`, `sources` (non-empty).

## Length and shape (ADR-002/004)
- Intro ~100 words; total 2,500–3,500 words across intro + all chapters.
- 5–8 chapters, 2–4 paragraphs and ~300–600 words each; headings follow the life, not a fixed template.
- 3–5 free-license images: one portrait in `heroImage`, the rest as `chapters[].media`.
- Every image credit: author, license, source. Public domain or CC BY / CC BY-SA / CC0 / GODL only.
- `sources[]` covers facts **and** image attribution; add the source that settles any name/date conflict.
- Last chapter earns a short lesson; never preach and never dump facts.

Writing rules (human touch, novice language, post-write repetition pass) live in `docs/daily-story-workflow.md`.
