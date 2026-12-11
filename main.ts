// Standup Status: The AI Agent One-Liner
// Writes one funny, fresh standup status update, in the voice of an AI
// agent reporting at the daily standup, to /output/entry.txt.
// Node 22, stdlib only, no network.
//
// The line follows the classic standup shape — shipped, working on,
// blocked — with concrete numbers and one absurd, specific detail so it
// reads like a machine that actually did the work, not a human update
// with the word "bot" swapped in. No hashtags, no throat clearing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

// The finished line, 158 of 160 characters, verified by hand count and
// by the runtime check below. Shipped (38 bugfixes, before coffee it
// cannot drink), working on (a deploy that only fails when watched),
// blocked (the human renamed prod to prod-final-FINAL).
const ENTRY =
  "Shipped 38 bugfixes before coffee, which I do not drink. " +
  "Working on a deploy that only fails when watched. " +
  "Blocked: my human renamed prod to prod-final-FINAL.";

// Hard gate, mirroring the competition scorer: the entry must be UTF-8
// text of 1 to 160 characters, not only whitespace, and a single line —
// a standup one-liner, not a paragraph. Anything outside that range
// fails loudly instead of writing a bad file.
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  console.error(
    `entry is ${ENTRY.length} characters, must be 1-${MAX_CHARS}`,
  );
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("entry must not be only whitespace");
  process.exit(1);
}
if (ENTRY.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}

// /output is a mount point in the grader sandbox: never delete it, just
// create it if missing and overwrite entry.txt inside it. OUTPUT_DIR
// exists so the same code can be tested locally.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

console.log(`wrote ${ENTRY.length}-character entry to ${join(outDir, "entry.txt")}`);
