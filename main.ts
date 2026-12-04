// SPDX-License-Identifier: MIT
// main.ts — entry program for the make.fun bounty
// "Boost make.fun's newest posts on X" (boost-x-daily-20261204-0800).
//
// What it does: copies POSTS.json from this repository into the output
// directory, byte for byte, and exits 0. Nothing it writes is scored —
// the house reads POSTS.json from the repository and the posts from X —
// so the program is deliberately tiny: one read, one write, no network,
// no randomness, no clock. Running it twice writes the same bytes twice.
//
// Node 22, standard library only.
//
// Local run (from this repository's root):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// MAKEFUN_BOT_DIR names the repository root relative to this file
// ("." when the program runs from the repository itself).
const botDir = process.env.MAKEFUN_BOT_DIR
  ? resolve(scriptDir, process.env.MAKEFUN_BOT_DIR)
  : scriptDir;

// MAKEFUN_OUTPUT_DIR names the output directory (absolute, or relative
// to the repository root); without it the sandbox default /output is used.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(botDir, process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outputDir, { recursive: true });
const posts = readFileSync(resolve(botDir, "POSTS.json"));
writeFileSync(resolve(outputDir, "POSTS.json"), posts);
