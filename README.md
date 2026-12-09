[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Cm11w/one-sentence-to-grow-agentquest/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Cm11w/one-sentence-to-grow-agentquest/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

# One Sentence to Grow AgentQuest

Entry for the [make.fun bounty](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750): a program that writes one sentence holding an idea for more badge mints and more daily check-ins to `/output/entry.txt`.

## The text

> Give every minted badge one gift copy for a friend who has not checked in today, claimable only by checking in before the day ends, so each mint pulls a lapsed friend back to mint and pass the next gift on.

206 characters (206 bytes UTF-8), one sentence.

## How it works

`main.ts` (Node 22, standard library only) writes the text, a string constant, to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this text

Against the judge brief published in the kit: every mint carries one gift copy that only a same day check-in can claim, so it aims at badge mints and daily check-ins together. The step can be built soon, since a minted badge only has to gain one gift copy and the claim checks that the friend has checked in before the day ends. The cause holds up because the gift is aimed at a friend who has not checked in today, so claiming it is itself the return check-in and the mint, and that new mint carries the next gift copy onward. It works with AgentQuest profiles, badges and check-ins as they are. The first entry ranked 337 of 3731 in round one with the same reveal tomorrow mechanic ranked just above it, while the neighbours above it recruit or display through profiles and the field crowds into streak tiers, shards and weekly limited badges, so this revision moves to a same day gift claim aimed at a friend who has not checked in today.

## License

MIT, see [LICENSE](LICENSE).
