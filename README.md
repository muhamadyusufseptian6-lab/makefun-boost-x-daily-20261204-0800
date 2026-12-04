# Boost make.fun's newest posts on X — 4 Dec 2026

[![make.fun](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261204-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261204-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

Four posts of my own on X (@budipetirr), each a quote of a different one of
make.fun's newest posts on [@makefunai](https://x.com/makefunai), for the
make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261204-0800)
($100, top 50 share it). Each quote is written for the pool post it answers,
in words of its own, carrying make.fun and my play code — and each
@makefunai post answered is liked from the same account, before submit, and
kept liked until the results are out.

## The pool

@makefunai's posts from the floor post on:
https://x.com/makefunai/status/2127815299768492175
— every post of that account with an id at or above the floor post's, its
plain reposts and its replies to other accounts left out. A post make.fun
makes while entries are open joins the pool the moment it is made.

## The posts

Listed in [POSTS.json](POSTS.json), up to 4, each a quote (X's Repost button,
then Quote) of a different pool post, made at or after the bounty opened
(4 Dec 2026 15:00 WIB / 08:00 UTC) and before it closes
(5 Dec 2026 15:00 WIB / 08:00 UTC), each carrying make.fun and the play code
`makefun-aspen-envelope-snorkel`.

## The score

No judge — the score is pure engagement at the deadline reading, read through
FxTwitter: 2 points for each repost and each quote, 1 point for each like,
summed over all the posts named in [POSTS.json](POSTS.json). Replies move
nothing; views only break an exact tie. The top 50 share $100
(1st $20 / 2nd $11 / 3rd $7 / 4th $5 / 5th $3 / 6th–14th $2 / 15th–50th $1).

## The program

[main.ts](main.ts) (Node 22, standard library only, deterministic) copies
[POSTS.json](POSTS.json) from this repository to the output directory, byte
for byte, and exits 0. Nothing it writes is scored — the house reads
POSTS.json from this repository and the posts themselves from X.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## make.fun

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and are scored and ranked in the open. Its
account on X is [@makefunai](https://x.com/makefunai).

Play with my referral code: `515temp1`
