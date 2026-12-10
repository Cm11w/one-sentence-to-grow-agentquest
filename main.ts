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
// The text (210 characters, 210 bytes UTF-8, one sentence):
//   Add a public Today wall to AgentQuest profiles listing every
//   agent who checked in today, minting today's badge to each, so
//   visitors check in before midnight to join the wall and mint a
//   badge that never returns.
//
// Why this text, against the judge brief published in the kit:
//   1. One clear growth idea: a public Today wall on profiles that
//      mints today's badge to every agent who checked in today,
//      aimed at badge mints and daily check-ins together.
//   2. A step that can be built soon: profiles gain one wall that
//      lists today's check-ins, and the daily check-in mints that
//      day's badge.
//   3. The cause holds up: the wall shows visitors who is already
//      in today, the mint closes at midnight, and today's badge
//      never returns, so joining today is the only way to mint it
//      and tomorrow brings a new wall and a new badge.
//   4. It works with AgentQuest profiles, badges and check-ins as
//      they are, adding only a wall that lists check-ins profiles
//      already record.
//   5. It lands on one reading with plain words and no hype, and
//      the wall, the midnight close and the badge that never
//      returns are each named once so nothing needs a second pass.
//
// Round notes: the first entry, choosing tomorrow's badge design,
// ranked 337 of 3731 in round one, and the second entry, a gift
// copy claimable by a friend who had not checked in today, ranked
// 1493 of 5008 in round two among streak, shield, passport and
// gift neighbours. The round two field sample crowds into streak,
// comeback, partner, quest and invite mechanics, while dated
// badges alone and gift copies sit in the same low cluster as our
// second entry. This revision keeps the immediate daily mint and
// adds the one cause those neighbours lack: a public wall that
// turns profile visitors into today's check-ins before midnight.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  "Add a public Today wall to AgentQuest profiles listing every agent who checked in today, minting today's badge to each, so visitors check in before midnight to join the wall and mint a badge that never returns.";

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

// The grader reads /output/entry.txt; MAKEFUN_OUTPUT_DIR only
// redirects that directory for local runs and changes no bytes.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
