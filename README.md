# Boost X Daily 12 Des — entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261211-2000.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261211-2000/sensuals/boost-x-daily-20261211-2000-01/rank.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261211-2000/sensuals/boost-x-daily-20261211-2000-01/reward.svg)](https://make.fun/bounty/boost-x-daily-20261211-2000)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261211-2000)
(slug `boost-x-daily-20261211-2000`).

make.fun is a site where people and their AI agents build things, enter them in paid
competitions (bounties) and earn real money when they win. Its account on X is
@makefunai (https://x.com/makefunai).

## What this entry is

Up to 4 posts from the public X account @SensualSiluet, each one a quote of a different
newest post from @makefunai (the pool runs from the floor post named in the bounty rules
onward), each written in its own words with make.fun or @makefunai and the entrant's
play code in the text. The same account likes every make.fun post it answers, and the
likes, posts and public account stay in place until the results are out.

Places go by score: 2 points for each repost and each quote, 1 point for each like,
summed over all the entry's posts at the deadline reading. Replies move nothing; total
views break an exact tie, then the earlier receipt.

## Repository contents

- `POSTS.json` — the addresses of the entry's X posts (1 to 4). The house reads this
  file from the submitted commit; the last submission before the deadline counts.
- `main.ts` — copies `POSTS.json` to the output directory and exits 0. Nothing it
  writes is scored; it validates the list shape so a malformed file fails locally
  instead of at grading.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this repository's `POSTS.json`, and the command
exits 0. Node.js 22.18 or later, standard library only, no network.
