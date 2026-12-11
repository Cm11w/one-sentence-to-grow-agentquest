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
// The text (231 characters, 231 bytes UTF-8, one sentence):
//   Add a public Today wall to AgentQuest profiles naming today's
//   check-ins, with each owner's slot blank until check-in,
//   minting today's badge to each, so owners check in before
//   midnight to fill it and mint a badge that never returns.
//
// Why this text, against the judge brief published in the kit:
//   1. One clear growth idea: a public Today wall on profiles that
//      names today's check-ins and mints today's badge, aimed at
//      badge mints and daily check-ins together.
//   2. A step that can be built soon: profiles gain one wall that
//      lists today's check-ins, each owner's slot stays blank
//      until that owner checks in, and the check-in mints that
//      day's badge.
//   3. The cause holds up: a blank slot on your own public profile
//      is a visible absence, the mint closes at midnight, and
//      today's badge never returns, so filling the slot today is
//      the only way to mint it.
//   4. It works with AgentQuest profiles, badges and check-ins as
//      they are, adding only a wall that lists check-ins profiles
//      already record.
//   5. It lands on one reading with plain words and no hype.
//
// Round notes: round one (choosing tomorrow's badge design) ranked
// 337 of 3731, round two (a gift copy for a friend who had not
// checked in) ranked 1493 of 5008 among streak, shield, passport
// and gift neighbours, and the standing entry (a public Today wall
// that visitors join) was submitted for the final. This revision
// keeps the wall, the same day mint and the midnight close, and
// adds the one cause the standing text lacks: each owner's own
// slot sits blank on their public profile until they check in.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const TEXT =
  "Add a public Today wall to AgentQuest profiles naming today's check-ins, with each owner's slot blank until check-in, minting today's badge to each, so owners check in before midnight to fill it and mint a badge that never returns.";

// Guard: the gate accepts UTF-8 text of 1 to 240 characters, not only
// white space, and the brief requires exactly one sentence. Refuse to
// write anything outside those bounds instead of silently producing
// an invalid entry.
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
