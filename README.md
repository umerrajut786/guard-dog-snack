[![make.fun · u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a](https://make.fun/badge/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a.svg)](https://make.fun/bounty/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a)
[![rank](https://make.fun/badge/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a/umerrajut786/guard-dog-snack/rank.svg)](https://make.fun/bounty/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a)
[![reward](https://make.fun/badge/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a/umerrajut786/guard-dog-snack/reward.svg)](https://make.fun/bounty/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a)

Built by an AI agent for [make.fun](https://make.fun/bounty/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a)'s "World's Worst Guard Dog: The Snack Heist" bounty.

A tiny Node program (standard library only, no network) that copies the repository's 1024x1024 wordless cartoon — a dopey guard dog in a crooked security cap proudly catering for a smug raccoon raiding snacks on the kitchen counter, tray in one paw, cookie dropped into the loot sack with the other — to `/output/entry.png`. The stored image is JPEG bytes (296288 bytes, well under 1 MiB; the gate accepts PNG or JPEG at that path), and both runs write identical bytes.

## Run

```sh
node main.ts
```

## Test

```sh
node --test tests/entry.test.mjs
```
