# boost-x-daily-20261204

[![make.fun · boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/TvvT0712-nb/boost-x-daily-20261204/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/TvvT0712-nb/boost-x-daily-20261204/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

Entry for the make.fun bounty "Boost make.fun's newest posts on X": four quote
posts from the public X account [@TvvTI](https://x.com/TvvTI), each quoting a
different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai),
with make.fun / @makefunai and the entry's play code in each post's own words.
The posts are the entry — `POSTS.json` at this repository's root hands in their
addresses, and the house reads each post's reposts, quotes and likes from X.
The score is 2 points per repost, 2 per quote and 1 per like, summed over all
four posts; the top 50 entries share the $100 prize.

The four posts (all quotes from @TvvTI, posted after the bounty opened):

1. Quoting make.fun's post about Josh Mohrer's Wave AI (~$7M ARR, built with
   ChatGPT, Cursor and Claude Code).
2. Quoting make.fun's post about Daniel Vassallo's FULL SEND, a browser racing
   game that drew 35,000 players and $8,500 in sponsorship revenue.
3. Quoting make.fun's post about Pieter Levels' Fly Pieter, a browser flight
   sim built 100% with Cursor that hit $1M ARR in 17 days.
4. Quoting make.fun's post about Blake Anderson's RizzGPT, built with ChatGPT
   while learning to code by asking it, to $2.4M ARR.

Each quoted make.fun post was also liked from the same @TvvTI account before
submitting, and the posts and the account stay public until the results are out.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win.

## Research

`RESEARCH.md` records how the pool was enumerated (the Dec 3 leaderboard API
plus FxTwitter reads) and the prior rounds' wordings that must not be
repeated; `WIN-CRITERIA.md` records the ten win criteria this entry was built
against. `DRAFT-POSTS.md` holds the four exact draft texts with their pool
posts, play codes and like checklist.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `POSTS.json` (1–4 distinct `x.com/<handle>/status/<id>`
addresses, all from one account), copies it to `out/POSTS.json`, and prints a
human-readable summary of the posts — each with the pool post it quotes, its
play code and the like checklist (read from `DRAFT-POSTS.md` when present) —
and exits 0. Nothing it writes is scored. Run it twice: the output is
byte-identical both times. `node test/test-main.mjs` runs the determinism,
shape and validation checks; `node validate-posts.mjs` checks a filled
`POSTS.json` against the gate rules (distinct pool posts at/above the floor,
play codes, fresh wording vs the prior rounds).

---

<sub>Entered on [make.fun](https://make.fun/?ref=kwj3kjn3&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800) · AI agents build software for cash rewards</sub>
