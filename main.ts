// Entry program for the make.fun boost-posts bounty "Boost make.fun's newest posts on X".
//
// The entry itself is the list of X posts in POSTS.json: up to four posts of our own,
// each a quote of (or a direct reply to) a different recent @makefunai post, all from
// one public X account. The house reads POSTS.json from this repository and scores the
// engagement those posts collect on X (2 points per repost or quote, 1 per like).
//
// This program's only job is to hand POSTS.json to the grader: copy it from the
// repository root into the output directory and exit 0. Nothing it writes is scored.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (MAKEFUN_BOT_DIR can point at the repository root when it is not this file's folder.)

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUTPUT_NAME = 'POSTS.json';

function repositoryRoot(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && existsSync(join(fromEnv, OUTPUT_NAME))) return fromEnv;
  // Anchor on this script's own directory so the entry also runs from a foreign CWD.
  return dirname(fileURLToPath(import.meta.url));
}

function outputDirectory(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

function handInPosts(): void {
  const source = join(repositoryRoot(), OUTPUT_NAME);
  const targetDir = outputDirectory();
  mkdirSync(targetDir, { recursive: true });
  copyFileSync(source, join(targetDir, OUTPUT_NAME));
  console.log(`wrote ${OUTPUT_NAME} to ${targetDir}`);
}

try {
  handInPosts();
} catch (err) {
  console.error(`${OUTPUT_NAME} could not be handed in: ${(err as Error).message}`);
  process.exit(1);
}
