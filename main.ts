// Grandpa's one-liner: uphill both ways meets another app download.
// Single line to /output/entry.txt; gate allows at most 200 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The classic uphill-both-ways setup earns the refusal, and keeping
// the app unnamed makes it universal. Revised after GPT review: its
// lunch-photo and dog-filter specifics narrowed a joke that works
// for every grandpa, so the original draft stays.
const line =
  "I walked uphill both ways to school, so no, I will not be downloading another app to talk to my own grandson.";

const limit = 200;
if (line.length < 1 || line.length > limit) {
  throw new Error(`grandpa line is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("grandpa says it in one breath, one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not grandpa's line");
}
console.log(`grandpa one-liner verified: ${line.length}/${limit} chars`);
