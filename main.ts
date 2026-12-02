// Entry for make.fun's "Boost make.fun's newest posts on X" bounty.
//
// The real entry is the list of X posts in POSTS.json; this program's only
// job is to validate that file and copy it into the output directory so the
// grader can read it. It uses nothing but the Node 22 standard library,
// touches no network and no clock, and always produces the same bytes for
// the same input.
//
//   MAKEFUN_BOT_DIR    directory holding POSTS.json (default /bot)
//   MAKEFUN_OUTPUT_DIR directory to copy POSTS.json into (default /output)

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");

// Read and parse POSTS.json.
let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail(`cannot read ${sourcePath}`);
}

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail("POSTS.json is not valid JSON");
}

// It must be an object of the form {"posts": [...]}.
if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail('POSTS.json must be a JSON object of the form {"posts": [...]}');
}
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must carry a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must list between 1 and 4 posts, found ${posts.length}`);
}

// Every item must be an X status URL: a handle, "/status/", digits only.
function isStatusUrl(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^https:\/\/(x\.com|twitter\.com)\/[^/\s]+\/status\/\d+$/.test(value)
  );
}
for (const post of posts) {
  if (!isStatusUrl(post)) {
    fail(`not an X status URL: ${String(post)}`);
  }
}

// Valid: copy POSTS.json into the output directory, byte for byte.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
process.exit(0);
