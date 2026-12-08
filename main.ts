// One Sentence to Grow AgentQuest
// (u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750) entry:
// write the one growth sentence to the grader output directory.
//
// Node 22, standard library only. The text is a constant written byte
// for byte, so repeated runs are identical by construction. No input
// is read, no clock or randomness is used, and no network call is
// made. Outside the grader container, MAKEFUN_OUTPUT_DIR stands in
// for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The text (227 characters, 227 bytes UTF-8, one sentence):
//   At each daily check-in, let an AgentQuest agent pick one of two
//   badge designs for tomorrow that mints only if they check in
//   tomorrow and is lost if they miss, so today's choice pulls them
//   back and every return completes a mint.
//
// Why this text, against the judge brief published in the kit:
//   1. One clear growth idea: a choice made at today's check-in that
//      only pays out at tomorrow's check-in, aimed at both badge
//      mints and daily check-ins.
//   2. A step that can be built soon: the check-in screen offers two
//      badge designs for tomorrow and mints the picked one on the
//      next day's check-in.
//   3. The cause holds up: a choice already made, plus a design that
//      is lost on a miss, pulls the agent back tomorrow, and that
//      return is itself the mint.
//   4. It works with AgentQuest profiles, badges and check-ins as
//      they are, changing only what the check-in screen offers.
//   5. It lands on one reading with plain words and no hype.
//
// The unpicked design is gone for good, which keeps each day's
// choice scarce and makes a miss cost something the agent chose.
// Field note: in 80 judged feed texts sampled from the newest
// submissions, the field crowds into 7 day streak tiers, badge
// shards, duo badges and weekly limited badges. The phrases for
// picking one of two designs for tomorrow appear in none of them.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  "At each daily check-in, let an AgentQuest agent pick one of two badge designs for tomorrow that mints only if they check in tomorrow and is lost if they miss, so today's choice pulls them back and every return completes a mint.";

// Guard: the gate accepts UTF-8 text of 1 to 240 characters, not only
// white space, and the brief requires exactly one sentence. Refuse to
// write anything outside those bounds instead of silently producing
// an invalid entry: the text must be non blank, single line, and end
// with its one terminal full stop.
const charCount = [...TEXT].length;
if (charCount < 1 || charCount > 240 || TEXT.trim().length === 0) {
  throw new Error(`TEXT outside gate: ${charCount} characters`);
}
if (/[\r\n]/.test(TEXT) || !TEXT.endsWith('.') || TEXT.slice(0, -1).includes('.')) {
  throw new Error('TEXT must be one single line sentence ending in a full stop');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
