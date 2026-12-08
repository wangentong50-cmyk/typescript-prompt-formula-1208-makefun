// One-Shot TypeScript Prompt Formula — make.fun entry.
// My angle: the formula forces proof, not promises — typed errors, tests
// for failure paths, and every gate green before the agent may say "done".
// Writes one original formula (1-1000 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Build [APP] in TypeScript (strict mode, ESM, no any, no @ts-ignore): first restate the spec and its edge cases, then implement the smallest complete version with a pure core, thin I/O, validation at every boundary and typed Result errors instead of silent catches; add unit tests for the happy, edge and failure paths, then run tsc --noEmit, lint, tests and build and fix until all four pass; reply only with the file list, the exact commands you ran and their output — if any gate fails, report that instead of claiming it shipped.`;

// Local gate check before writing: the rules want a single text of
// 1-1000 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 1000) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-1000`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

// The formula must demand proof: all four gates, reported honestly.
for (const required of ["strict mode", "tsc --noEmit", "all four pass"]) {
  if (!LINE.includes(required)) throw new Error(`formula is missing ${required}`);
}
console.log("Formula check passed: strict, typed, gated, reported.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one reusable prompt, four proof gates, no victory lap.
