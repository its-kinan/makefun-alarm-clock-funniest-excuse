// SPDX-License-Identifier: MIT
// The Alarm Clock's Funniest Excuse — program/v1 entry.
// Writes the clock's one-line excuse to /output/entry.txt.
// Deterministic: fixed text, no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I rang. You mumbled 'five more minutes' in your sleep, so I took it as a legal instruction.";

// The gate reads /output/entry.txt: 1 to 100 UTF-8 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 100 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-100 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
