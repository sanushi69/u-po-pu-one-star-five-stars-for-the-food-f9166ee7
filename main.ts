// One Star, Five Stars for the Food — entry 1.
// Writes the chosen one-sentence alien tourist review to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: 70% of this planet is water you cannot drink and the rest charges rent, but the fried chicken is so good I am considering a mortgage.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Gate self-check: the sealed scorer only accepts 1-200 UTF-8 chars,
// non-blank, one sentence. Fail loudly here rather than shipping a dud.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry failed the gate: ${LINE.length} chars`);
}
console.log(LINE);
