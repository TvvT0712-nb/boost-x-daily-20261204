# DRAFT POSTS — boost-x-daily-20261204-0800 (TO BE POSTED, NOT YET POSTED)

Status: DRAFTED 2026-12-04 ~16:15 CST by the build agent. No posts have been
made. The build agent has no live-browser access, so it did NOT post these.
The parent (or user, in the logged-in Chrome window for @TvvTI) posts them.

Research: RESEARCH.md. Win criteria: WIN-CRITERIA.md. Floor post for this
bounty is the Wave AI post (2127815299768492175) — never quote a post below
it (Daymaker, Nat/Felix, plumber, Tyler Yin, frontend are all out).

## How to post (each of the 4)

1. Open the pool post URL, click Repost -> Quote.
2. Paste the draft text EXACTLY (do not reword — the wording was checked
   against all 12 prior-round texts and the Dec 3 winners' wordings).
3. Post. Copy the new post's URL from Share -> Copy link.
4. LIKE the pool post itself from @TvvTI (heart on the pool post, not on
   your own post, not on a reply).
5. Keep all 4 posts up and @TvvTI public until results are out (due 2026-12-16).

## Post 1 — quotes Wave AI (floor post, most discussed pool post)

- Pool post: https://x.com/makefunai/status/2127815299768492175
- Play code: makefun-bread-pylon-apple
- Draft text:

Josh Mohrer ran meetings for Uber's NYC operation and hated writing up what was said — so he built Wave AI to do it, and it now does about $7M a year. Pain you feel yourself is the best product spec. @makefunai https://make.fun makefun-bread-pylon-apple

## Post 2 — quotes FULL SEND (Daniel Vassallo's racing game)

- Pool post: https://x.com/makefunai/status/2128392855664337310
- Play code: makefun-locket-flag-nickel
- Draft text:

FULL SEND started as one prompt and ended with 35,000 racers and $8,500 of sponsors queuing up. No studio, no funding round — just a solo dev, Cursor and Claude, and a game people kept coming back to. @makefunai https://make.fun makefun-locket-flag-nickel

## Post 3 — quotes Fly Pieter (Pieter Levels' flight sim)

- Pool post: https://x.com/makefunai/status/2128330735107137993
- Play code: makefun-skylark-north-festival
- Draft text:

Three hours with Cursor, and Pieter Levels had a flight sim. Seventeen days later it was doing $1M ARR. The code was the easy part — everyone wanted to fly where everyone else was flying. @makefunai https://make.fun makefun-skylark-north-festival

## Post 4 — quotes RizzGPT (Blake Anderson)

- Pool post: https://x.com/makefunai/status/2128453766114660654
- Play code: makefun-arrow-flipper-tablet
- Draft text:

He never took a coding class. Blake Anderson interrogated ChatGPT until it taught him to build — and RizzGPT, an app that drafts your replies, reached $2.4M ARR. Asking good questions is a skill now. @makefunai https://make.fun makefun-arrow-flipper-tablet

## Like list (like each from @TvvTI before submitting)

- [ ] https://x.com/makefunai/status/2127815299768492175 (Wave AI)
- [ ] https://x.com/makefunai/status/2128392855664337310 (FULL SEND)
- [ ] https://x.com/makefunai/status/2128330735107137993 (Fly Pieter)
- [ ] https://x.com/makefunai/status/2128453766114660654 (RizzGPT)

## After posting

Fill POSTS.json with the 4 new post URLs in post order:
{"posts": ["https://x.com/TvvTI/status/<id1>", ...]}
Then run: node validate-posts.mjs (must pass), node test/test-main.mjs
(must pass), and
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts (twice,
byte-identical). Then commit, push, and bundle/submit via the parent.

## Swap rule

If a newer @makefunai pool post (id > 2128616750208221626, the trading
dashboard post) exists at posting time, post 4 may quote it instead — but
only with NEW words written for it, a play code, make.fun/@makefunai in its
own text, and a like on it. Never quote a post below the floor id
2127815299768492175, and never quote the same pool post twice in the list.
The trading dashboard post (https://x.com/makefunai/status/2128616750208221626)
is the fallback swap target if no newer post exists but RizzGPT cannot be
quoted for any reason; use these NEW words for it (not the Dec 3 entrant
wording "A security analyst built a trading dashboard with Claude that
trades his Robinhood account and made $3,000 in a month"):

A security analyst pointed Claude at his own Robinhood account and let a dashboard do the trading — about $3,000 in a month. The job description did not change; the tools did. @makefunai https://make.fun makefun-arrow-flipper-tablet
