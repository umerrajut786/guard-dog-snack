// World's Worst Guard Dog: The Snack Heist
// ------------------------------------------
// One wordless square image. The joke is staged so it reads before
// any detail does: a huge, blissfully proud guard dog in a crooked
// security cap is not stopping the intruder — it is catering for
// him. One paw holds a tray of cookies like a waiter, the other
// drops a cookie into the raccoon's loot sack, while the raccoon,
// perched on the kitchen counter among a sandwich, cheese and
// cupcakes, gives a smug thumbs-up. The dropped flashlight and
// keys on the floor say the guard shift has been abandoned, and
// the wagging tail says he would do it again.
//
// Design choices, deliberately:
// - No text anywhere: no captions, labels or signage, so the
//   humour is carried entirely by faces, poses and props.
// - The dog is oversized and the thief tiny, which makes the
//   "helping" read instantly at thumbnail size.
// - Warm pantry light against a dark night window keeps the
//   scene cozy rather than scary; this is a heist gone cheerfully
//   wrong, not a break-in.
// - Original characters only, no existing mascots.
//
// Delivery: the image ships as entry.jpg beside this file and is
// copied byte-for-byte to entry.png in the output directory (the
// gate accepts PNG or JPEG bytes at that path, at most 1024x1024
// and 1 MiB; this file is 1024x1024 and well under the cap).
// MAKEFUN_OUTPUT_DIR overrides the output directory for local
// tests; the harness default is /output. No network, no clock,
// no randomness — both grading runs write identical bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const source = join(here, 'entry.jpg');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const destination = join(outputDir, 'entry.png');

// Fail loudly if the shipped image is missing, empty or oversized,
// rather than silently handing the grader nothing valid.
const info = statSync(source);
if (!info.isFile() || info.size === 0 || info.size > 1_048_576) {
  throw new Error(`entry.jpg missing, empty or over 1 MiB at ${source} (${info.size} bytes)`);
}

// A two-byte JPEG signature check catches a truncated or swapped
// asset before it can waste a grading run.
const head = readFileSync(source).subarray(0, 2);
if (head[0] !== 0xff || head[1] !== 0xd8) {
  throw new Error(`entry.jpg is not JPEG bytes at ${source}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);
