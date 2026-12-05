// One Line Only: The Late-for-Work Excuse Contest
// Writes the single funniest late-for-work excuse to /output/entry.txt.
// Node 22, no dependencies, no network access.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — the fire alarm test started at 8:02, I evacuated with three people who already quit and one who hadn't.";

// The gate counts characters, not bytes: the em-dash above is 1 character
// (3 bytes in UTF-8), so the line is exactly 120 characters / 122 bytes.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`LINE must be 1-120 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be only whitespace");
}

// The gate counts the raw file: this line is exactly 120 characters, so
// NO trailing newline — writing LINE + "\n" would make 121 characters
// and fail the gate (same lesson as the one-letter micros, gate 1–1).
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
