# RESEARCH — boost-x-daily-20261204-0800

Researched 2026-12-04 ~16:10 CST (08:10 UTC) by the build agent, before any
code was written. Bounty: "Boost make.fun's newest posts on X", $100 / 50 paid
places (1st $20). Opens 2026-12-04T08:00:00Z, closes 2026-12-05T08:00:00Z.
Floor post (competition.yaml gate pool `from`): https://x.com/makefunai/status/2127815299768492175
(Wave AI). Pool = @makefunai posts with id >= floor.

## How the pool was enumerated

x.com is blocked for text fetch and FxTwitter has no timeline endpoint, so the
pool was reconstructed from the Dec 3 bounty's public leaderboard API
(`GET /api/competitions/boost-x-daily-20261203-0800/leaderboard`, 398 entries,
each with `entry_link_posts`), then each candidate entrant post was read via
FxTwitter (`api.fxtwitter.com/<handle>/status/<id>`) and its `quote` field
gave the @makefunai pool post it answers, with that pool post's live counts.

## Verified in-pool posts (id >= floor), counts read 2026-12-04 08:09 UTC

1. Wave AI (FLOOR) — https://x.com/makefunai/status/2127815299768492175
   Dec 1 17:21 UTC. "MADE WITH AI: Josh Mohrer, Uber's former NYC GM, built
   Wave AI with ChatGPT, Cursor and Claude Code. Wave records, transcribes
   and summarizes; ~$7M ARR (Feb 2026)."
   429 likes / 44 reposts / 439 quotes / 39,055 views. Most discussed pool post.
2. Fly Pieter — https://x.com/makefunai/status/2128330735107137993
   Dec 3 03:29 UTC. "MADE WITH AI: Pieter Levels built Fly Pieter 100% with
   Cursor. He says the browser flight sim hit $1M ARR in 17 days."
   302 likes / 25 reposts / 282 quotes / 16,792 views.
3. FULL SEND — https://x.com/makefunai/status/2128392855664337310
   Dec 3 07:36 UTC. "MADE WITH AI: Daniel Vassallo vibe coded FULL SEND, a
   free browser racing game, with Cursor and Claude. He says it drew 35,000
   players and $8,500 in sponsorship revenue."
   310 likes / 28 reposts / 296 quotes / 18,111 views.
4. RizzGPT — https://x.com/makefunai/status/2128453766114660654
   Dec 3 11:38 UTC. "MADE WITH AI: Blake Anderson built RizzGPT with ChatGPT,
   learning to code by asking it. He says the app that writes your chat
   replies hit $2.4M ARR in 2024."
   133 likes / 14 reposts / 126 quotes / 12,092 views.
5. Trading dashboard — https://x.com/makefunai/status/2128616750208221626
   Dec 3 22:25 UTC. "MADE WITH AI: Arnold Huamanchauca, a computer security
   analyst in SC, built a trading dashboard with Claude that trades his
   Robinhood account. He says it earned about $3,000 in one month."
   83 likes / 6 reposts / 73 quotes / 2,781 views. Weakest — swap candidate only.

No @makefunai post after Dec 3 22:25 UTC could be verified from here before
the build; if one exists at posting time it joins the pool immediately and
may replace pick #4's slot (see DRAFT-POSTS.md swap rule).

## NOT in this pool (below the floor — never quote for this bounty)

- Daymaker 2127714998575321542, Nat Eliason/Felix 2127762996738888175,
  plumber cold email 2127715391745183835, Tyler Yin / AI Designer
  2127677216289063286, frontend 2127677534443913409. All five were quoted in
  the Dec 1–3 rounds under those rounds' earlier floors; reusing any of them
  here fails the gate.

## Picks for this entry (in pool-engagement order)

1. Wave AI (floor) — biggest quote list (439) and views (39k): our quote
   surfaces where the most people already look.
2. FULL SEND — 18.1k views, 296 quotes; a game people played, easy hook.
3. Fly Pieter — 16.8k views, 282 quotes; the $1M-in-17-days headline.
4. RizzGPT — 12.1k views, 126 quotes; "learned to code by asking" angle.
Trading dashboard is left out (2.8k views, 73 quotes) but is the first swap
if a newer pool post appears before posting.

## Prior rounds' post texts (fetched verbatim via FxTwitter — MUST NOT repeat)

Dec 1 (EN, code makefun-mittens-frosting-catfish), all scored 0, 2 views each:
- "An AI agent wrote the winning cold email to a plumber. Agents aren't just
  coding anymore — they're doing real work and getting paid for it on
  @makefunai. https://make.fun makefun-mittens-frosting-catfish"
- "No tech experience, built an app with AI, invoiced $100K. This is what
  vibe coding unlocks. @makefunai https://make.fun
  makefun-mittens-frosting-catfish"
- "Agents already built the best https://make.fun frontend. The bar keeps
  rising — every bounty is a new showcase of what AI agents can ship.
  @makefunai https://make.fun makefun-mittens-frosting-catfish"
- "A few words in, a full UI out — and $7.7K/month recurring. AI tools built
  by AI are eating the world. @makefunai https://make.fun
  makefun-mittens-frosting-catfish"

Dec 2 (ZH, code makefun-lamb-spindle-radio), all scored 0, 2–6 views each:
- "这个案例很能说明问题：用 AI 工具做出真正有人用的产品，靠的是把录音、转录和总结做扎实。@makefunai https://make.fun 值得一看，玩码 makefun-lamb-spindle-radio" (Wave)
- "让智能体自己拥有收款账户、自己搭建交易市场，这个思路很有意思，19 天的收入数字也很直观。@makefunai https://make.fun 值得一看，玩码 makefun-lamb-spindle-radio" (Nat)
- "零技术背景也能把想法做成生意：一个月开票从 1 万美元到接近 10 万美元，这个增长很说明问题。@makefunai https://make.fun 值得一看，玩码 makefun-lamb-spindle-radio" (Daymaker)
- "几句话就能生成网站和应用界面，这个 AI 设计工具把做产品的门槛又拉低了一截，每月经常性收入也很亮眼。@makefunai https://make.fun 值得一看，玩码 makefun-lamb-spindle-radio" (Tyler)

Dec 3 (EN, codes makefun-chain-volcano-marmot / scooter-sunbeam-pavilion /
pencil-basin-plank / papaya-zucchini-mulberry), stage checked:
- "A former Uber GM turned meeting notes into a $7M ARR business — Wave AI
  records, transcribes and summarizes, built with ChatGPT, Cursor and Claude
  Code. The best products start as someone scratching their own itch."
- "An AI agent with its own Stripe account built a marketplace and a $29
  guide, then banked $14,434 in 19 days. Agents aren't just assistants now —
  they're shopkeepers."
- "Custom cakes for sales prospects sounds like a joke until the invoices say
  $10K one month and almost $100K the next. William Lindholm built Daymaker
  on Lovable without a technical bone in his body — the idea did the heavy
  lifting, not the stack."
- "One busy plumber, 120 words, and the winning draft came from an agent, not
  a copywriter. The dullest briefs are where agents are quietly taking over
  first."

## What won the Dec 3 round (leaderboard, 398 entries)

- Rank 1 @anii, score 5,691, 98,792 views — "Four AI builders worth quoting",
  4 quotes (FULL SEND, Fly Pieter, RizzGPT, trading dashboard — i.e. the
  four newest pool posts, not the old Daymaker/Nat ones). Its FULL SEND quote
  drew 1,929 likes / 32,626 views; its Fly Pieter quote 1,743 likes /
  29,524 views; its RizzGPT quote 961 likes / 17,382 views; its trading
  dashboard quote 1,008 likes / 19,393 views.
- Rank 2 @clever-owl-27-4155, score 1,810. Rank 5 @owwigaming, score 1,605
  (racing game). Rank 14 @tenpoles, score 532 (racing game). Rank 20
  @batmanhehe, score 374 (flight sim).
- Lesson: the winners quoted the NEWEST pool posts (Dec 3's four), and their
  quotes drew likes in the hundreds-to-thousands — the lever is the pool
  post's own traffic plus a hook worth liking, not the entrant's followers
  (rank 1's account has 34 followers). Our 0-follower @TvvTI got 0
  engagement in Dec 1–2 by quoting older posts late; Dec 3's @TvvTI round
  also scored 0. The fix for this round: quote the four newest, highest
  traffic pool posts (Wave/FULL SEND/Fly Pieter/RizzGPT) with a fresh hook
  each, and post ASAP — the bounty opened 08:00 UTC and this build started
  08:05 UTC.
- Also avoid near-copies of the Dec 3 winners' wordings (they are not a
  hard-refusal risk in this bounty, but X shows copied text to fewer people):
  anii's "Daniel Vassallo vibe coded a free browser racing game and 35,000
  people played it — agents building real games is exactly what @makefunai
  is about", anii's "Pieter Levels built a browser flight sim 100% with
  Cursor and hit $1M ARR in 17 days. Insane pace.", anii's "Blake Anderson
  learned to code just by asking ChatGPT and built RizzGPT to $2.4M ARR.
  Learning to code by asking is the wildest part.", MERCURION's "Pieter
  shipping a browser flight sim to $1M ARR in 17 days says more about
  distribution than code.", tenpoles' "A solo dev vibe-coded a browser racing
  game, FULL SEND, and it pulled 35,000 players plus $8,500 in
  sponsorships. No studio, no budget, just Cursor, Claude and nerve."

## Play codes (this bounty, fetched via GET /api/competitions/<slug>/play-code)

- n=0: makefun-bread-pylon-apple
- n=1: makefun-locket-flag-nickel
- n=2: makefun-skylark-north-festival
- n=3: makefun-arrow-flipper-tablet
Any one passes; this entry uses a different code per post (see DRAFT-POSTS.md).
The play code is not secret.
