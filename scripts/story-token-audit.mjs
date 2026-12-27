#!/usr/bin/env node
// Read-only token and re-read audit of local OpenCode sessions.
// Usage: node scripts/story-token-audit.mjs [session-id | --recent N]
import { DatabaseSync } from 'node:sqlite';
import { join } from 'node:path';
import { homedir } from 'node:os';

const home = process.env.HOME || homedir();
const dbPath = join(home, '.local', 'share', 'opencode', 'opencode.db');
const db = new DatabaseSync(dbPath, { readOnly: true });

const arg = process.argv[2] || '--recent';
const cols = `id, title, tokens_input, tokens_cache_read, tokens_output,
  tokens_cache_write, cost, time_updated`;
let sessions;
if (arg === '--recent') {
  const n = Math.min(Math.max(Number(process.argv[3]) || 5, 1), 50);
  sessions = db.prepare(
    `select ${cols} from session_v2 where directory like '%thousandstories%'
     order by time_updated desc limit ?`
  ).all(n);
} else {
  sessions = db.prepare(`select ${cols} from session_v2 where id = ?`).all(arg);
}
if (!sessions.length) {
  console.log('No matching sessions found.');
  process.exit(0);
}

const parts = db.prepare(
  `select data from session_part where session_id = ? and type = 'tool'`
);
const fmt = (n) => Number(n || 0).toLocaleString('en-US');

for (const s of sessions) {
  const reads = new Map();
  const toolCounts = new Map();
  let outputChars = 0;
  for (const row of parts.all(s.id)) {
    let d;
    try { d = JSON.parse(row.data); } catch { continue; }
    const st = d.state;
    if (!st || !st.input) continue;
    const name = d.name || 'unknown';
    toolCounts.set(name, (toolCounts.get(name) || 0) + 1);
    if (Array.isArray(st.content)) {
      for (const c of st.content) {
        if (typeof c.text === 'string') outputChars += c.text.length;
      }
    }
    if (name === 'read' && typeof st.input.path === 'string') {
      const p = st.input.path.replace(/\\/g, '/');
      const prev = reads.get(p) || { calls: 0, full: 0 };
      prev.calls += 1;
      if (st.input.offset === undefined && st.input.limit === undefined) {
        prev.full += 1;
      }
      reads.set(p, prev);
    }
  }
  const repeats = [...reads.entries()].filter(([, v]) => v.calls > 1);
  const total = s.tokens_input + s.tokens_cache_read +
    s.tokens_output + s.tokens_cache_write;
  console.log(`\n${s.id}  ${s.title || '(untitled)'}`);
  console.log(
    `  tokens: input ${fmt(s.tokens_input)} | cache read ${fmt(s.tokens_cache_read)}` +
    ` | output ${fmt(s.tokens_output)} | cache write ${fmt(s.tokens_cache_write)}` +
    ` | TOTAL ${fmt(total)} | cost $${Number(s.cost || 0).toFixed(3)}`
  );
  const tools = [...toolCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `${k}=${v}`)
    .join(', ');
  console.log(
    `  tools: ${tools || 'none'} | tool output ${fmt(outputChars)} chars`
  );
  const readCalls = [...reads.values()].reduce((a, v) => a + v.calls, 0);
  const fullReads = [...reads.values()].reduce((a, v) => a + v.full, 0);
  console.log(
    `  reads: ${reads.size} distinct paths, ${readCalls} calls,` +
    ` ${fullReads} full-file reads, ${repeats.length} repeated paths`
  );
  for (const [p, v] of repeats) {
    console.log(`    REPEAT ${p} (${v.calls}x, full ${v.full}x)`);
  }
}
