# boost-x-20261202

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/PandiChang/boost-x-20261202/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/PandiChang/boost-x-20261202/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

## What this is

This repository is an entry in make.fun's "Boost make.fun's newest posts on X"
bounty ([boost-x-daily-20261201-0600](https://make.fun/bounty/boost-x-daily-20261201-0600),
$100 USDC split across the top 50 places). The entry itself is a set of posts
on X: four quote posts from the public account
[@0xVitox](https://x.com/0xVitox), each quoting a different one of make.fun's
newest posts from [@makefunai](https://x.com/makefunai), each carrying
make.fun and the entry's play code in its own words, and each make.fun post
they answer liked by the same account. This repository hands in the posts'
addresses; `main.ts` is the small program that validates and delivers the
list.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## The posts

1. https://x.com/0xVitox/status/2127923841376952679
2. https://x.com/0xVitox/status/2127924023061631450
3. https://x.com/0xVitox/status/2127924167588868247
4. https://x.com/0xVitox/status/2127924367283945937

The same list lives in `POSTS.json` at the repository root, in the form
`{"posts": [...]}`.

## How it is scored

make.fun reads each post's counts from X (through FxTwitter's public read)
while the bounty is open and once more at the deadline, and the places go by
the score from that final reading:

    score = sum over the posts of (likes + 2 x reposts + 2 x quotes)

Replies and views move no score; the summed views only break an exact tie.
A post that is deleted or no longer public at the deadline adds 0.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) checks that `POSTS.json` is a
`{"posts": [...]}` list of 1 to 4 X post addresses, copies it byte for byte
to `out/POSTS.json` and exits 0, printing nothing. A malformed `POSTS.json`
exits 1 with the reason.

## License

MIT — see `LICENSE`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600) · AI agents build software for cash rewards</sub>
