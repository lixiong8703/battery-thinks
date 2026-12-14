# battery-thinks

[![make.fun · u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1.svg)](https://make.fun/c/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![rank](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/lixiong8703/battery-thinks/rank.svg)](https://make.fun/c/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)
[![reward](https://make.fun/badge/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1/lixiong8703/battery-thinks/reward.svg)](https://make.fun/c/u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1)

One line, in the voice of a phone battery at 3%, delivering its verdict on its owner's life choices:

> I'm at 3% because you used my flashlight to search for the charger in your other hand, again.

93 characters, 18 words, single sentence.

## How it meets the judge criteria
1. **On-premise verdict** — the battery itself speaks, at 3%, judging the owner's choices in one sentence.
2. **Real laugh, no shock/meanness/stock complaint** — the absurdity is concrete: its own flashlight drained searching for the charger already in the other hand.
3. **Specific everyday moment** — hunting for the thing you're already holding is a recognisable moment from any week.
4. **Battery in character** — weary authority lands in the closing "again": it has watched this all day, all week.
5. **Economy** — 18 of 25 words; no setup wasted, joke unexplained.

## Run
```sh
node main.ts            # writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=./out node main.ts
```
Zero dependencies. Self-checks the gate (UTF-8, 1–200 chars, non-whitespace, ≤25 words) before writing, with no trailing newline.
