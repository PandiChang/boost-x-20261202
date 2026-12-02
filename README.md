# Boost make.fun's newest posts on X — entry by @0xVitox

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/PandiChang/boost-x-20261202/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/PandiChang/boost-x-20261202/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

This repository is my entry for make.fun's **"Boost make.fun's newest posts
on X"** bounty ($100 shared by the top 50 entries). The entry itself is four
posts on X, each one quoting a different post from @makefunai, the make.fun
account. Their addresses are listed in [POSTS.json](POSTS.json):

1. https://x.com/0xVitox/status/2127923841376952679
2. https://x.com/0xVitox/status/2127924023061631450
3. https://x.com/0xVitox/status/2127924167588868247
4. https://x.com/0xVitox/status/2127924367283945937

## Scoring

make.fun reads each post's public counts on X, and the score is the sum over
all four posts of:

```
score = likes × 1 + reposts × 2 + quotes × 2
```

Replies move nothing; views only break an exact tie. Places go by the final
reading at the deadline.

## The program

`main.ts` (Node 22, standard library only) validates `POSTS.json` — an object
of the form `{"posts": [...]}` holding 1 to 4 X status URLs — and copies it
into the output directory. It writes nothing else; the house reads the posts
themselves from X.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 silently on a valid file, and prints the reason to stderr and
exits 1 on an invalid one.

## License

MIT — see [LICENSE](LICENSE).
