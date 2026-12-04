# WIN CRITERIA — boost-x-daily-20261204-0800

Bounty: "Boost make.fun's newest posts on X", $100 / 50 paid places (1st $20).
Opens 2026-12-04T08:00:00Z, closes 2026-12-05T08:00:00Z. Score = sum over the
entry's posts of (2 x reposts + 2 x quotes + 1 x like). Views break exact ties,
then earlier receipt. Floor post: https://x.com/makefunai/status/2127815299768492175
(Wave AI, Dec 1). Pool = @makefunai posts with id >= floor. Research:
RESEARCH.md (pool enumerated via the Dec 3 leaderboard API + FxTwitter reads).

## Win criteria

1. QUOTE, never plain repost: each of the 4 posts uses Repost -> Quote on a
   DIFFERENT pool post above the floor; one post of ours per pool post.
   Picks, in pool-traffic order: Wave AI (floor, 39k views) > FULL SEND
   (18.1k) > Fly Pieter (16.8k) > RizzGPT (12.1k). Trading dashboard (2.8k)
   is the swap candidate only. NEVER quote Daymaker, Nat/Felix, plumber,
   Tyler Yin or the frontend post — all below this round's floor.
2. All 4 from the single public account @TvvTI, posted after the opening
   (2026-12-04T08:00:00Z) and before the deadline (2026-12-05T08:00:00Z).
3. Each post's own text carries make.fun (written out) AND @makefunai, plus
   exactly one of this bounty's play codes (a different code per post):
   makefun-bread-pylon-apple, makefun-locket-flag-nickel,
   makefun-skylark-north-festival, makefun-arrow-flipper-tablet.
4. Each post's words are original and written for its pool post: fresh
   English, distinct from each other, from all 12 prior-round texts
   (Dec 1 EN x4, Dec 2 ZH x4, Dec 3 EN x4 — see RESEARCH.md) and from the
   Dec 3 winners' wordings on the same pool posts. No reused sentence, no
   template with only the noun swapped. Dec 3's lesson: quote the NEWEST
   pool posts with a fresh hook each — the winners' quotes drew 900–1,900
   likes apiece from the pool posts' own traffic.
5. LIKE each answered @makefunai post from @TvvTI (the pool post itself, not
   a reply) before submitting; keep the like and the posts up, account public,
   until results are out (due 2026-12-16).
6. Post early: the build started 5 minutes after opening; the receipt is
   early in the score-0 tie, and every hour of accumulation counts. If a
   newer @makefunai pool post appears before posting, it may replace the
   RizzGPT slot only — with NEW words written for it, a play code,
   make.fun/@makefunai in its own text, and a like on it.
7. POSTS.json: list form {"posts": [...]}, exactly 4 distinct
   https://x.com/TvvTI/status/<id> URLs, in the order posted.
8. main.ts: Node 22, stdlib only, exit 0, run twice -> byte-identical output.
   No network, no eval, no child_process, no secrets, no env-driven code.
   It validates POSTS.json (1–4 distinct x.com status URLs, one account)
   and prints a human-readable summary of the 4 posts.
9. Repo: created after the opening under TvvT0712-nb, MIT LICENSE,
   .makefun/owner.json with wallet 9eL3TdDYvDGrxPqwn7vPt1MQhDGoGXpFmy6sPrL1KoPS,
   README with the 3 badge lines for this slug.
10. No bought/botted/self-made engagement, no duplicate posting, no
    re-posting the same words after a delete. If a post is gate-refused for
    its text, re-post with NEW words and re-submit the whole list.
