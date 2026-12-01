import { mkdirSync, writeFileSync } from "node:fs";

// One-line apology from a housecat who feels no remorse at all —
// the cat was merely quality-testing the keyboard, and the keyboard failed.
const LINE =
  "Sorry about the coffee on your keyboard — I was only checking whether it could hold a full cup, and it turns out it can't, which is frankly a design flaw.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist (e.g. a mounted directory); keep going.
}

writeFileSync("/output/entry.txt", LINE, "utf8");

// No trailing newline: entry.txt must contain exactly the one line above
// (154 characters), nothing more.
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
