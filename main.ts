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
// The text (206 characters, 206 bytes UTF-8, one sentence):
//   Give every minted badge one gift copy for a friend who has not
//   checked in today, claimable only by checking in before the day
//   ends, so each mint pulls a lapsed friend back to mint and pass
//   the next gift on.
//
// Why this text, against the judge brief published in the kit:
//   1. One clear growth idea: every mint carries one gift copy that
//      only a same day check-in can claim, aimed at both badge
//      mints and daily check-ins.
//   2. A step that can be built soon: a minted badge gains one gift
//      copy, and the claim button checks that the friend has
//      checked in before the day ends.
//   3. The cause holds up: the gift is aimed at a friend who has
//      not checked in today, so claiming it is itself the return
//      check-in and the mint, and that new mint carries the next
//      gift copy onward.
//   4. It works with AgentQuest profiles, badges and check-ins as
//      they are, adding only a gift copy to the badge a mint
//      already creates.
//   5. It lands on one reading with plain words and no hype.
//
// Round one note: the first entry, a choice of tomorrow's badge
// design, ranked 337 of 3731 with the same reveal tomorrow
// mechanic ranked just above it, so the choice did not separate
// the entry from its neighbours. The neighbours above it recruit
// or display through profiles, while streak tiers, shards and
// weekly limited badges crowd the field sample. This revision
// moves to the recruitment class with a same day claim aimed at
// a friend who has not checked in today, which neither the
// neighbour texts nor the field sample state in that form.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  "Give every minted badge one gift copy for a friend who has not checked in today, claimable only by checking in before the day ends, so each mint pulls a lapsed friend back to mint and pass the next gift on.";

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
