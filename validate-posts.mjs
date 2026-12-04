// validate-posts.mjs — gate-rule check for a FILLED POSTS.json.
//
// Run after the four drafts in DRAFT-POSTS.md have been posted from @TvvTI
// and their addresses filled into POSTS.json:
//   node validate-posts.mjs
// Exit 0: the list passes every check below. Exit 1: it names the failure.
//
// Checks (mirrors the house gate in the kit's RULES.txt):
//   1. POSTS.json is {"posts": [...]} with 1-4 distinct
//      https://x.com/TvvTI/status/<id> addresses, all from one account.
//   2. DRAFT-POSTS.md holds one draft per post, each with a pool post and a
//      play code; pool posts are distinct and at/above the floor id
//      2127815299768492175 (Wave AI); play codes are this bounty's codes.
//   3. Each draft's own words (text with links, make.fun, @mentions and the
//      play code set aside, case/punctuation/emoji ignored) are non-empty,
//      distinct across the four drafts, and distinct from every post this
//      account named in the last 30 days (the 12 prior-round texts below).
//   4. Each draft fits in 280 characters with links counted as 23 (X's rule).
//
// This is a local safety net, not the house gate: its normalisation is an
// approximation of the house's, so a pass here is necessary, not sufficient.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..');
const FLOOR_ID = 2127815299768492175n;
const PLAY_CODES = new Set([
  'makefun-bread-pylon-apple',
  'makefun-locket-flag-nickel',
  'makefun-skylark-north-festival',
  'makefun-arrow-flipper-tablet',
]);

// Own words of the 12 posts @TvvTI named in the Dec 1-3 rounds, normalised
// the same way this script normalises drafts (see normalise()): links,
// make.fun, @mentions and play codes removed, lower-cased, punctuation and
// emoji stripped, whitespace collapsed. Fetched verbatim via FxTwitter;
// see RESEARCH.md for the full texts.
const PRIOR_OWN_WORDS = new Set([
  // Dec 1 (EN)
  'an ai agent wrote the winning cold email to a plumber agents arent just coding anymore theyre doing real work and getting paid for it on',
  'no tech experience built an app with ai invoiced 100k this is what vibe coding unlocks',
  'agents already built the best frontend the bar keeps rising every bounty is a new showcase of what ai agents can ship',
  'a few words in a full ui out and 77kmonth recurring ai tools built by ai are eating the world',
  // Dec 2 (ZH)
  '这个案例很能说明问题用 ai 工具做出真正有人用的产品靠的是把录音转录和总结做扎实值得一看',
  '让智能体自己拥有收款账户自己搭建交易市场这个思路很有意思 19 天的收入数字也很直观值得一看',
  '零技术背景也能把想法做成生意一个月开票从 1 万美元到接近 10 万美元这个增长很说明问题值得一看',
  '几句话就能生成网站和应用界面这个 ai 设计工具把做产品的门槛又拉低了一截每月经常性收入也很亮眼值得一看',
  // Dec 3 (EN)
  'a former uber gm turned meeting notes into a 7m arr business wave ai records transcribes and summarizes built with chatgpt cursor and claude code the best products start as someone scratching their own itch',
  'an ai agent with its own stripe account built a marketplace and a 29 guide then banked 14434 in 19 days agents arent just assistants now theyre shopkeepers',
  'custom cakes for sales prospects sounds like a joke until the invoices say 10k one month and almost 100k the next william lindholm built daymaker on lovable without a technical bone in his body the idea did the heavy lifting not the stack',
  'one busy plumber 120 words and the winning draft came from an agent not a copywriter the dullest briefs are where agents are quietly taking over first',
]);

let failures = 0;
function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures += 1;
}

// Strip what the house sets aside when it compares a post's words: every
// link, make.fun written out, @mentions, play codes; then case, punctuation
// and emoji are ignored.
function normalise(text) {
  return text
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/makefun-[a-z]+-[a-z]+-[a-z]+/g, ' ')
    .replace(/@\w+/g, ' ')
    .replace(/make\.fun/gi, ' ')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function xLength(text) {
  // X counts each link as 23 characters.
  return text.replace(/https?:\/\/\S+/g, 'x'.repeat(23)).length;
}

// --- 1. POSTS.json ---
let posts;
try {
  const parsed = JSON.parse(readFileSync(join(ROOT, 'POSTS.json'), 'utf8'));
  posts = parsed.posts;
} catch (err) {
  check('POSTS.json parses', false, err.message);
  process.exit(1);
}
if (!Array.isArray(posts) || posts.length === 0) {
  console.log('PENDING POSTS.json is still the {"posts": []} placeholder — post the drafts first (see POSTS.json.README).');
  process.exit(1);
}
check('POSTS.json lists 1-4 posts', posts.length >= 1 && posts.length <= 4, `${posts.length} post(s)`);
const ids = new Set();
let handle = null;
let shapeOk = true;
for (const post of posts) {
  const m = typeof post === 'string' ? /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/.exec(post) : null;
  if (m === null) { shapeOk = false; break; }
  if (handle === null) handle = m[1];
  if (m[1] !== handle) { shapeOk = false; break; }
  if (ids.has(m[2])) { shapeOk = false; break; }
  ids.add(m[2]);
}
check('all posts are distinct https://x.com/<one account>/status/<id> URLs', shapeOk, handle ? `@${handle}` : '');
check('all posts are from @TvvTI', handle === 'TvvTI', handle ? `@${handle}` : 'no handle');

// --- 2 + 3. DRAFT-POSTS.md ---
let draftsText;
try {
  draftsText = readFileSync(join(ROOT, 'DRAFT-POSTS.md'), 'utf8');
} catch (err) {
  check('DRAFT-POSTS.md exists', false, err.message);
  process.exit(1);
}
const sections = draftsText.split(/^## Post \d+.*$/m).slice(1);
check('DRAFT-POSTS.md holds one draft per posted URL', sections.length === posts.length, `${sections.length} draft(s) vs ${posts.length} post(s)`);

const poolIds = new Set();
const ownWords = new Set();
sections.forEach((section, i) => {
  const n = i + 1;
  const pool = /^- Pool post: https:\/\/x\.com\/makefunai\/status\/(\d+)/m.exec(section);
  const code = /^- Play code: (makefun-[a-z]+-[a-z]+-[a-z]+)/m.exec(section);
  const textMatch = /^- Draft text:\n\n([\s\S]*?)(?=\n## |\n$)/m.exec(section);
  check(`post ${n}: pool post named`, pool !== null);
  if (pool !== null) {
    check(`post ${n}: pool post at/above the floor`, BigInt(pool[1]) >= FLOOR_ID, pool[1]);
    check(`post ${n}: pool post not used twice`, !poolIds.has(pool[1]), pool[1]);
    poolIds.add(pool[1]);
  }
  check(`post ${n}: play code is one of this bounty's codes`, code !== null && PLAY_CODES.has(code[1]), code ? code[1] : 'none');
  if (textMatch === null) {
    check(`post ${n}: draft text present`, false);
    return;
  }
  const text = textMatch[1].trim();
  check(`post ${n}: draft fits 280 chars (links as 23)`, xLength(text) <= 280, `${xLength(text)} chars`);
  check(`post ${n}: draft carries make.fun or @makefunai`, /make\.fun/i.test(text) || /@makefunai/i.test(text));
  check(`post ${n}: draft carries its play code`, code !== null && text.includes(code[1]));
  const words = normalise(text);
  check(`post ${n}: draft has words of its own`, words.length > 0, words.slice(0, 60));
  check(`post ${n}: wording differs from the other drafts`, !ownWords.has(words));
  ownWords.add(words);
  check(`post ${n}: wording differs from all 12 prior-round posts`, !PRIOR_OWN_WORDS.has(words));
});

if (failures > 0) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
console.log('all checks passed — POSTS.json is ready to submit');
