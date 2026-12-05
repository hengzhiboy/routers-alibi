// The Router's Alibi — one funny line, spoken by a WiFi router that dropped
// the connection at the worst possible moment: mid-interview.
// Node 22+, standard library only, no network, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const ENTRY =
  "I didn’t drop you mid-interview — when they asked ‘tell me about yourself’ I panicked on your behalf and fainted.";

// Count characters as code points, not UTF-16 units, so the cap matches
// the gate's 1–140 character check even for text beyond the BMP.
const charCount = [...ENTRY].length;

// The gate allows 1–140 characters and rejects whitespace-only text.
if (charCount === 0 || charCount > MAX_CHARS) {
  throw new Error(
    `entry must be 1–${MAX_CHARS} characters, got ${charCount}`,
  );
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
