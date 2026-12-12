// Boost X Daily 12 Des entry program (make.fun slug boost-x-daily-20261211-2000).
// The entry itself is the X posts named in POSTS.json; the house reads that file
// from this repository and scores the posts' reposts, quotes and likes on X.
// This program only has to hand POSTS.json to the output directory and exit 0.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postsPath = resolve(sourceDir, 'POSTS.json');
const payload = readFileSync(postsPath);

// Fail loudly on a malformed list instead of handing the house a broken file.
const parsed: unknown = JSON.parse(payload.toString('utf8'));
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must list between 1 and 4 post addresses');
}
for (const entry of posts) {
  if (typeof entry !== 'string' || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(entry)) {
    throw new Error(`not a post address: ${String(entry)}`);
  }
}

// One post per make.fun post it answers: a repeated address can only be a
// copy-paste slip, and the house refuses a list that names a post twice.
const seen = new Set<string>();
for (const entry of posts as string[]) {
  const key = entry.replace('https://twitter.com/', 'https://x.com/').toLowerCase();
  if (seen.has(key)) {
    throw new Error(`duplicate post address: ${entry}`);
  }
  seen.add(key);
}

mkdirSync(targetDir, { recursive: true });
writeFileSync(resolve(targetDir, 'POSTS.json'), payload);
