// Boost X entry program (Node 22, standard library only).
//
// What this entry is: up to 4 posts on X from one public account, each a quote
// of, or a direct reply to, a different one of make.fun's newest posts on
// x.com/makefunai. The posts themselves are the entry; this program only hands
// in their addresses. It reads POSTS.json from the repository root, checks it
// is a well-formed hand-in list, copies it into the output directory and
// exits 0. A malformed POSTS.json exits 1 with the reason, because a program
// that errors fails the entry before it is scored.
//
// POSTS.json must be {"posts": [...]} holding 1 to 4 X post addresses, each
// of the form https://x.com/<handle>/status/<id> (the same address on
// twitter.com is fine too).
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(reason) {
  console.error(`POSTS.json refused: ${reason}`);
  process.exit(1);
}

// One X post address: https://x.com/<handle>/status/<digits>, or twitter.com.
const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/[0-9]+$/;

const source = join(BOT_DIR, 'POSTS.json');
let raw;
try {
  raw = readFileSync(source, 'utf8');
} catch (err) {
  fail(`could not be read from ${BOT_DIR} (${err.message})`);
}

let data;
try {
  data = JSON.parse(raw);
} catch (err) {
  fail(`not valid JSON (${err.message})`);
}

if (data === null || typeof data !== 'object' || Array.isArray(data)) {
  fail('top level must be an object like {"posts": [...]}');
}
if (!Array.isArray(data.posts)) {
  fail('"posts" must be an array of X post addresses');
}
if (data.posts.length < 1 || data.posts.length > 4) {
  fail(`"posts" must hold 1 to 4 addresses, found ${data.posts.length}`);
}
for (const post of data.posts) {
  if (typeof post !== 'string' || !POST_URL.test(post)) {
    fail(`not an X post address: ${JSON.stringify(post)}`);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`could not be copied to ${OUTPUT_DIR} (${err.message})`);
}
