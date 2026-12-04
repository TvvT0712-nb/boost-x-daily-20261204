// boost-x-daily-20261204-0800 — "Boost make.fun's newest posts on X".
//
// The entry is four quote posts on X from the public account @TvvTI, each
// quoting a different @makefunai pool post (floor: Wave AI,
// https://x.com/makefunai/status/2127815299768492175) and carrying make.fun /
// @makefunai plus one of the entry's play codes. Their addresses live in
// POSTS.json at this repository's root; the drafts, the pool post each one
// answers and the like checklist live in DRAFT-POSTS.md.
//
// This program's job is to hand that list to the grader: it validates
// POSTS.json (list form, 1 to 4 distinct X post addresses, all from one
// account), copies it byte for byte into the output directory, and prints a
// human-readable summary of the posts — each post with the pool post it
// quotes and its play code (read from DRAFT-POSTS.md when present), plus the
// like checklist. Nothing it writes is scored — the house reads POSTS.json
// from the repository and each post's reposts, quotes and likes from X
// itself (2 points per repost, 2 per quote, 1 per like, summed over the
// posts).
//
// Node 22, standard library only, no network, no environment-driven code:
// the two directory paths are the only inputs, and both come from the
// grader's own environment variables (MAKEFUN_BOT_DIR, MAKEFUN_OUTPUT_DIR).
//
// Local run (mirrors the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Run it twice: out/POSTS.json must be byte-identical both times, and the
// printed summary must be identical both times too.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One post address, exactly as X shows it. Query strings and fragments are
// not part of a post's address, so they are not accepted here.
const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;

// A pool post line in DRAFT-POSTS.md, and a play code line: the two facts the
// summary reports per post, in the order the drafts are written.
const POOL_LINE = /^-\s*Pool post:\s*(https:\/\/x\.com\/makefunai\/status\/\d+)\s*$/;
const CODE_LINE = /^-\s*Play code:\s*(makefun-[a-z]+-[a-z]+-[a-z]+)\s*$/;

const src = join(BOT_DIR, 'POSTS.json');
const dst = join(OUTPUT_DIR, 'POSTS.json');

function fail(message) {
  console.error(message);
  process.exit(1);
}

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
} catch (err) {
  fail(`cannot create ${OUTPUT_DIR}: ${err.message}`);
}

let raw;
try {
  raw = readFileSync(src, 'utf8');
} catch (err) {
  fail(`cannot read POSTS.json from ${BOT_DIR}: ${err.message}`);
}

// Validate the list before copying it, so a broken list fails loudly here
// instead of silently reaching the grader.
let posts;
let handle = null;
try {
  const parsed = JSON.parse(raw);
  posts = parsed.posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
    throw new Error('POSTS.json must list 1 to 4 posts');
  }
  const seen = new Set();
  for (const post of posts) {
    if (typeof post !== 'string') {
      throw new Error('every entry in POSTS.json must be a post address string');
    }
    const match = POST_URL.exec(post);
    if (match === null) {
      throw new Error(`not a valid X post address: ${post}`);
    }
    if (handle === null) {
      handle = match[2];
    } else if (match[2] !== handle) {
      throw new Error('all posts must come from the same X account');
    }
    if (seen.has(match[3])) {
      throw new Error(`post listed twice: ${post}`);
    }
    seen.add(match[3]);
  }
} catch (err) {
  fail(`POSTS.json failed validation: ${err.message}`);
}

try {
  copyFileSync(src, dst);
} catch (err) {
  fail(`cannot copy POSTS.json to ${OUTPUT_DIR}: ${err.message}`);
}

// Read the draft notes beside POSTS.json, when they are there: one pool post
// and one play code per draft, in post order. A missing or shorter draft
// file only shortens the summary; it never fails the run.
const drafts = [];
const draftsPath = join(BOT_DIR, 'DRAFT-POSTS.md');
if (existsSync(draftsPath)) {
  try {
    let current = null;
    for (const line of readFileSync(draftsPath, 'utf8').split('\n')) {
      if (line.startsWith('## Post ')) {
        current = { pool: null, code: null };
        drafts.push(current);
      } else if (current !== null) {
        const pool = POOL_LINE.exec(line);
        if (pool !== null) current.pool = pool[1];
        const code = CODE_LINE.exec(line);
        if (code !== null) current.code = code[1];
      }
    }
  } catch (err) {
    fail(`cannot read DRAFT-POSTS.md from ${BOT_DIR}: ${err.message}`);
  }
}

// Human-readable summary of the entry. Deterministic: the same input always
// prints the same lines, so two runs agree.
const lines = [];
lines.push(`boost-x-daily-20261204-0800 — ${posts.length} post(s) from @${handle}`);
posts.forEach((post, i) => {
  lines.push(`  ${i + 1}. ${post}`);
  const draft = drafts[i];
  if (draft !== undefined) {
    if (draft.pool !== null) lines.push(`     quotes pool post: ${draft.pool}`);
    if (draft.code !== null) lines.push(`     play code: ${draft.code}`);
  }
});
const liked = drafts.map((d) => d.pool).filter((p) => p !== null);
if (liked.length > 0) {
  lines.push('Like checklist — like each answered pool post from @TvvTI before submitting:');
  for (const pool of liked) lines.push(`  [ ] ${pool}`);
}
lines.push('Keep the posts up and the account public until the results are out.');
console.log(lines.join('\n'));
