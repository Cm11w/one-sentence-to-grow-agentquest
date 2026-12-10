[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Cm11w/one-sentence-to-grow-agentquest/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Cm11w/one-sentence-to-grow-agentquest/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

# One Sentence to Grow AgentQuest

Entry for the [make.fun bounty](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750): a program that writes one sentence holding an idea for more badge mints and more daily check-ins to `/output/entry.txt`.

## The text

> Add a public Today wall to AgentQuest profiles listing every agent who checked in today, minting today's badge to each, so visitors check in before midnight to join the wall and mint a badge that never returns.

210 characters (210 bytes UTF-8), one sentence.

## How it works

`main.ts` (Node 22, standard library only) writes the text, a string constant, to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this text

Against the judge brief published in the kit: a public Today wall on profiles mints today's badge to every agent who checked in today, so it aims at badge mints and daily check-ins together. The step can be built soon, since profiles only gain one wall listing today's check-ins and the daily check-in mints that day's badge. The cause holds up because the wall shows visitors who is already in today, the mint closes at midnight, and today's badge never returns, so joining today is the only way to mint it and tomorrow brings a new wall and a new badge. It works with AgentQuest profiles, badges and check-ins as they are. The first entry ranked 337 of 3731 in round one and the gift copy revision ranked 1493 of 5008 in round two among streak, shield, passport and gift neighbours, while the round two field crowds into streak, comeback, partner, quest and invite mechanics, so this revision keeps the immediate daily mint and adds a public wall that turns profile visitors into today's check-ins before midnight.

## License

MIT, see [LICENSE](LICENSE).
