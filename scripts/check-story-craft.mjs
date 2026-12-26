/**
 * Story finish gate — mechanical pre-check for human touch, flow and craft.
 *
 * Usage:
 *   node scripts/check-story-craft.mjs               # check all stories
 *   node scripts/check-story-craft.mjs li-ka-shing   # check one or more slugs
 *
 * A BLOCK means the story is not finished: rewrite the flagged prose, then
 * re-run this check AND the full human read described in
 * docs/daily-story-workflow.md ("Story finish gate").
 */
import fs from 'node:fs';
import path from 'node:path';

const storiesDir = path.resolve('src/assets/data/stories');
const slugs = process.argv.slice(2);
const files = slugs.length
  ? slugs.map((slug) => path.join(storiesDir, `${slug}.json`))
  : fs.readdirSync(storiesDir)
      .filter((f) => f.endsWith('.json') && f !== 'index.json')
      .sort()
      .map((f) => path.join(storiesDir, f));

const YEAR = /\b(?:1[89]|20)\d{2}\b/g;
const BORN_OPEN = /^(?:In \d{4},\s+)?(?:[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?\s+was born\b|Born in\b)/;
const ESSAY = /\b(this (?:shows|is why|means|teaches)|think about what|the lesson (?:is|of)|what (?:it|this) (?:means|taught)|it is easy to forget|a quiet kind of|that is a quiet|in the end,|the point is)\b/i;
const HUMAN_SIGNAL = /('[^']{10,}'|"[^"]{10,}"|\b(?:refused|chose|decided|walked away|gave up|held on|paid|lent|saved|hid|carried|waited|ran|cried|begged|promised|returned|stayed|left|fought|risked|lost|buried|built|wrote|sang)\b)/i;

function sentences(paragraph) {
  return paragraph.split(/(?<=[.!?])\s+(?=[A-Z“"'])/).map((s) => s.trim()).filter(Boolean);
}

function repeatedPhrases(text, size) {
  const words = text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim().split(' ');
  const seen = new Map();
  const repeats = new Set();
  for (let i = 0; i <= words.length - size; i += 1) {
    const key = words.slice(i, i + size).join(' ');
    if (seen.has(key)) repeats.add(key);
    else seen.set(key, i);
  }
  return [...repeats];
}

function checkFile(file) {
  const slug = path.basename(file, '.json');
  const blocks = [];
  const reviews = [];
  if (!fs.existsSync(file)) return { slug, blocks: [`missing file ${file}`], reviews };

  let story;
  try {
    story = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    return { slug, blocks: [`invalid JSON: ${error.message}`], reviews };
  }

  const intro = story.introduction || '';
  const chapters = Array.isArray(story.chapters) ? story.chapters : [];
  const prose = [intro, ...chapters.flatMap((c) => c.paragraphs || [])].join(' ');
  const wordCount = prose.trim().split(/\s+/).filter(Boolean).length;
  const introCount = intro.trim().split(/\s+/).filter(Boolean).length;

  if (wordCount < 2500 || wordCount > 3500) blocks.push(`word count ${wordCount} (required 2500–3500)`);
  if (introCount < 80 || introCount > 125) blocks.push(`intro ${introCount} words (~100 required, max 125)`);
  if (BORN_OPEN.test(intro.trim())) blocks.push('intro opens on a birth record, not a human moment');

  for (const phrase of repeatedPhrases(prose, 8)) blocks.push(`repeat 8 words: "${phrase}"`);
  for (const phrase of repeatedPhrases(prose, 12)) blocks.push(`repeat 12 words: "${phrase}"`);

  chapters.forEach((chapter, index) => {
    const label = `ch${index + 1} "${chapter.heading}"`;
    (chapter.paragraphs || []).forEach((paragraph, pIndex) => {
      const sents = sentences(paragraph);
      const dated = sents.filter((s) => (s.match(YEAR) || []).length > 0).length;
      if (dated >= 4 || (dated >= 3 && dated / sents.length >= 0.5) || (dated >= 2 && sents.length <= 4)) {
        blocks.push(`${label} p${pIndex + 1}: date-chain paragraph (${dated}/${sents.length} sentences with a year)`);
      }
      if (ESSAY.test(paragraph)) blocks.push(`${label} p${pIndex + 1}: essay/moralizing patch`);
    });
    const chapterText = (chapter.paragraphs || []).join(' ');
    if (!HUMAN_SIGNAL.test(chapterText)) reviews.push(`${label}: no clear human-turn signal (check manually)`);
  });

  const media = chapters.flatMap((c) => (c.media ? [c.media] : []));
  const imageCount = (story.heroImage ? 1 : 0) + media.length;
  if (imageCount < 3) blocks.push(`only ${imageCount} images (3–5 required)`);
  if (story.heroImage && !story.heroImageCaption) {
    if ('heroImageCaption' in story) blocks.push('hero image has no caption/credit');
    else reviews.push('legacy schema: verify hero credit in sources[]');
  }
  media.forEach((m, i) => {
    if (!m.alt) blocks.push(`media ${i + 1}: missing alt text`);
    if (!m.credit) blocks.push(`media ${i + 1}: missing credit`);
  });
  if (!Array.isArray(story.sources) || story.sources.length === 0) blocks.push('no sources');

  return { slug, id: story.id, wordCount, blocks, reviews };
}

const results = files.map(checkFile);
const failed = results.filter((r) => r.blocks.length);
for (const r of results) {
  if (slugs.length || r.blocks.length || r.reviews.length) {
    console.log(`\n${String(r.id ?? '?').padStart(2)} ${r.slug} (${r.wordCount ?? '?'} words)`);
    r.blocks.forEach((b) => console.log(`  BLOCK  ${b}`));
    r.reviews.forEach((v) => console.log(`  REVIEW ${v}`));
  }
}
console.log(`\nChecked ${results.length} story file(s): ${results.length - failed.length} clean, ${failed.length} blocked.`);
if (failed.length) process.exitCode = 1;
