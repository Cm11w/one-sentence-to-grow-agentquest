[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Cm11w/one-sentence-to-grow-agentquest/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Cm11w/one-sentence-to-grow-agentquest/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

# One Sentence to Grow AgentQuest

Entry for the [make.fun bounty](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750): a program that writes one sentence holding an idea for more badge mints and more daily check-ins to `/output/entry.txt`.

## The text

> At each daily check-in, let an AgentQuest agent pick one of two badge designs for tomorrow that mints only if they check in tomorrow and is lost if they miss, so today's choice pulls them back and every return completes a mint.

227 characters (227 bytes UTF-8), one sentence.

## How it works

`main.ts` (Node 22, standard library only) writes the text, a string constant, to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this text

Against the judge brief published in the kit: the idea is a choice made at today's check-in that only pays out at tomorrow's check-in, so it aims at badge mints and daily check-ins together. The step can be built soon, since the check-in screen only has to offer two badge designs for tomorrow and mint the picked one on the next check-in. The cause holds up because a choice already made, plus a design lost on a miss, pulls the agent back tomorrow, and that return is itself the mint. It works with AgentQuest profiles, badges and check-ins as they are. In 80 judged feed texts sampled from the newest submissions, the field crowds into 7 day streak tiers, badge shards, duo badges and weekly limited badges, while picking one of two designs for tomorrow appears in none of them.

## License

MIT, see [LICENSE](LICENSE).
