// One Line, 2027: The Bold Bitcoin and AI Call
//
// A single bold, checkable prediction about Bitcoin and AI in 2027.
// The program writes exactly that one line to /output/entry.txt.
// Standard library only; the output is identical on every run.
//
// The prediction (122 characters):
//   By December 31, 2027, Bitcoin trades above $200,000 and AI agents
//   hold more than 1,000,000 BTC - more than any single ETF.

import { mkdirSync, writeFileSync } from "node:fs";

// --- Configuration -------------------------------------------------------
// Everything about the entry lives in this one object, so the line itself
// is a single source of truth shared by the writer and the validator.
const CONFIG = {
  outputPath: "/output/entry.txt",
  maxChars: 180,
  line:
    "By December 31, 2027, Bitcoin trades above $200,000 and AI agents " +
    "hold more than 1,000,000 BTC - more than any single ETF.",
};

// --- Validation ----------------------------------------------------------
// The competition gate requires UTF-8 text of 1 to 180 characters, a
// single line, and not only whitespace. Check all of that before writing.
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.length > CONFIG.maxChars) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${CONFIG.maxChars} limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  // Round-trip through UTF-8 to prove the text is valid UTF-8.
  const encoded = new TextEncoder().encode(line);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== line) {
    throw new Error("entry line is not valid UTF-8");
  }
}

// --- Output --------------------------------------------------------------
// Create /output if needed, then write the line plus one trailing newline.
function main(): void {
  validate(CONFIG.line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(CONFIG.outputPath, CONFIG.line + "\n", "utf8");
}

main();
