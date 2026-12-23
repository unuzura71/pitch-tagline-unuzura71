// One-line pitch for an AI agent that builds and wins coding bounties
// on make.fun. The gate wants UTF-8 text of 1 to 140 characters in
// /output/entry.txt, not only white space, so the line is checked
// against that limit before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAGLINE =
  "You sleep. It builds the entry, wins the bounty, and banks make.fun's prize before your coffee cools.";

// Count Unicode code points, not UTF-16 units, so the guard matches
// how the gate counts characters.
const charCount = [...TAGLINE].length;
// It is a one-line pitch, so an embedded newline fails too, even
// though the gate itself would still pass it.
if (
  charCount < 1 ||
  charCount > 140 ||
  TAGLINE.trim().length === 0 ||
  TAGLINE.includes("\n")
) {
  throw new Error(`tagline fails the gate: ${charCount} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TAGLINE + "\n", "utf8");
