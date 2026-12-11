[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Cm11w/one-sentence-to-grow-agentquest/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/Cm11w/one-sentence-to-grow-agentquest/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

# One Sentence to Grow AgentQuest

Entry for the [make.fun bounty](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750): a program that writes one sentence holding an idea for more badge mints and more daily check-ins to `/output/entry.txt`.

## The text

> Add a public Today wall to AgentQuest profiles naming today's check-ins, with each owner's slot blank until check-in, minting today's badge to each, so owners check in before midnight to fill it and mint a badge that never returns.

231 characters (231 bytes UTF-8), one sentence.

## How it works

`main.ts` (Node 22, standard library only) writes the text, a string constant, to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why this text

One idea carried through: a public Today wall on profiles. The wall names today's check-ins, each owner's slot stays blank until that owner checks in, and today's badge mints to everyone on the wall. A blank slot on your own public profile is a visible absence, the mint closes at midnight, and today's badge never returns, so checking in today is the only way to fill the slot and mint the badge. Tomorrow brings a new wall and a new badge.

Round history behind this revision: choosing tomorrow's badge design ranked 337 of 3731 in round one, a gift copy for a friend who had not checked in ranked 1493 of 5008 in round two among streak, shield, passport and gift neighbours, and a public Today wall that visitors join stands submitted for the final. This revision keeps the wall, the same day mint and the midnight close, and adds the owner's blank slot as the personal cause to check in today.
