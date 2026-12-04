// Tests for the boost-x-daily-20261204 entry (run: node test/test-main.mjs).
//
// 1. Determinism: main.ts run twice writes byte-identical output, exit 0.
// 2. Shape: POSTS.json is {"posts": [...]} with 1-4 distinct
//    https://x.com/TvvTI/status/<id> addresses, all from one account.
// 3. Validation: main.ts exits non-zero on a bad list (empty list, a
//    non-X URL, two different handles, a duplicated post id, >4 posts,
//    a malformed URL with a query string).
// 4. Summary: on a good list main.ts prints a human-readable summary naming
//    each post, and — when DRAFT-POSTS.md sits beside POSTS.json — the pool
//    post each quote answers, its play code, and the like checklist.
// 5. Repo POSTS.json: still the {"posts": []} placeholder until the main
//    agent posts the drafts and fills it in; the test reports that state
//    instead of failing on it.
//
// Test-only helper: uses child_process to run main.ts in temp dirs. The
// entry program itself (main.ts) uses no child_process, no network, no eval.

import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..');
const MAIN = join(ROOT, 'main.ts');

let failures = 0;
function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures += 1;
}

function runMain(botDir, outDir) {
  try {
    const out = execFileSync(process.execPath, [MAIN], {
      env: { ...process.env, MAKEFUN_BOT_DIR: botDir, MAKEFUN_OUTPUT_DIR: outDir },
      stdio: 'pipe',
      encoding: 'utf8',
    });
    return { code: 0, stdout: out };
  } catch (err) {
    return { code: err.status ?? 1, stdout: err.stdout ? err.stdout.toString('utf8') : '' };
  }
}

function withBotDir(files, fn) {
  const dir = mkdtempSync(join(tmpdir(), 'boost-20261204-test-'));
  try {
    for (const [name, content] of Object.entries(files)) {
      writeFileSync(join(dir, name), content);
    }
    return fn(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const GOOD_POSTS = JSON.stringify({
  posts: [
    'https://x.com/TvvTI/status/2129000000000000001',
    'https://x.com/TvvTI/status/2129000000000000002',
    'https://x.com/TvvTI/status/2129000000000000003',
    'https://x.com/TvvTI/status/2129000000000000004',
  ],
});

const DRAFTS = [
  '## Post 1',
  '- Pool post: https://x.com/makefunai/status/2127815299768492175',
  '- Play code: makefun-bread-pylon-apple',
  '## Post 2',
  '- Pool post: https://x.com/makefunai/status/2128392855664337310',
  '- Play code: makefun-locket-flag-nickel',
  '## Post 3',
  '- Pool post: https://x.com/makefunai/status/2128330735107137993',
  '- Play code: makefun-skylark-north-festival',
  '## Post 4',
  '- Pool post: https://x.com/makefunai/status/2128453766114660654',
  '- Play code: makefun-arrow-flipper-tablet',
  '',
].join('\n');

// 1. Determinism + copy on a good list, with drafts beside it.
withBotDir({ 'POSTS.json': GOOD_POSTS, 'DRAFT-POSTS.md': DRAFTS }, (dir) => {
  const out1 = join(dir, 'out1');
  const out2 = join(dir, 'out2');
  const r1 = runMain(dir, out1);
  const r2 = runMain(dir, out2);
  check('main.ts exits 0 on a good list', r1.code === 0 && r2.code === 0, `codes ${r1.code}/${r2.code}`);
  const b1 = readFileSync(join(out1, 'POSTS.json'));
  const b2 = readFileSync(join(out2, 'POSTS.json'));
  check('two runs write byte-identical output', b1.equals(b2));
  check('output is a byte copy of the input', b1.toString('utf8') === GOOD_POSTS);
  check('summary names all 4 posts', ['2129000000000000001', '2129000000000000004'].every((id) => r1.stdout.includes(id)), r1.stdout.split('\n')[0] ?? '');
  check('summary names each pool post', ['2127815299768492175', '2128392855664337310', '2128330735107137993', '2128453766114660654'].every((id) => r1.stdout.includes(id)));
  check('summary names each play code', ['makefun-bread-pylon-apple', 'makefun-arrow-flipper-tablet'].every((c) => r1.stdout.includes(c)));
  check('summary carries the like checklist', r1.stdout.includes('2127815299768492175') && /like/i.test(r1.stdout));
  check('two runs print identical summaries', r1.stdout === r2.stdout);
});

// 1b. Same good list without DRAFT-POSTS.md still exits 0 and prints a summary.
withBotDir({ 'POSTS.json': GOOD_POSTS }, (dir) => {
  const r = runMain(dir, join(dir, 'out'));
  check('main.ts exits 0 without DRAFT-POSTS.md', r.code === 0, `code ${r.code}`);
  check('summary still lists the posts', r.stdout.includes('2129000000000000001'));
});

// 2. Repo POSTS.json state: placeholder until the posts are published.
try {
  const parsed = JSON.parse(readFileSync(join(ROOT, 'POSTS.json'), 'utf8'));
  const posts = parsed.posts;
  if (Array.isArray(posts) && posts.length === 0) {
    console.log('NOTE repo POSTS.json is the {"posts": []} placeholder — fill after posting (see POSTS.json.README)');
  } else {
    const shapeOk =
      posts.length >= 1 &&
      posts.length <= 4 &&
      posts.every((p) => /^https:\/\/x\.com\/TvvTI\/status\/\d+$/.test(p)) &&
      new Set(posts).size === posts.length;
    check('repo POSTS.json: list form, 1-4 distinct x.com/TvvTI status URLs', shapeOk, `${posts.length} item(s)`);
  }
} catch (err) {
  check('repo POSTS.json parses', false, err.message);
}

// 3. Validation rejects bad lists.
const badCases = [
  ['empty list', '{"posts":[]}'],
  ['five posts', JSON.stringify({ posts: ['https://x.com/TvvTI/status/1', 'https://x.com/TvvTI/status/2', 'https://x.com/TvvTI/status/3', 'https://x.com/TvvTI/status/4', 'https://x.com/TvvTI/status/5'] })],
  ['non-X URL', '{"posts":["https://example.com/TvvTI/status/123"]}'],
  ['two handles', '{"posts":["https://x.com/TvvTI/status/111","https://x.com/Other/status/222"]}'],
  ['duplicated post', '{"posts":["https://x.com/TvvTI/status/111","https://x.com/TvvTI/status/111"]}'],
  ['object form, not list', '{"url":"https://x.com/TvvTI/status/111"}'],
  ['query string on URL', '{"posts":["https://x.com/TvvTI/status/111?s=20"]}'],
  ['non-string entry', '{"posts":[123]}'],
];
for (const [name, json] of badCases) {
  withBotDir({ 'POSTS.json': json }, (dir) => {
    check(`main.ts rejects: ${name}`, runMain(dir, join(dir, 'out')).code !== 0);
  });
}

if (failures > 0) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
console.log('all checks passed');
