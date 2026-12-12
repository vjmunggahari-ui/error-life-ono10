import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const text =
  "Error 410 Gone: the leftovers you labelled with your name have been treated as a public donation.";

const charCount = [...text].length;
if (charCount < 1 || charCount > 180 || text.trim().length === 0) {
  throw new Error(
    `entry.txt must be 1-180 non-whitespace characters; got ${charCount} chars`,
  );
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}

writeFileSync("/output/entry.txt", text, "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== text) {
  throw new Error(
    `read-back mismatch: /output/entry.txt does not exactly equal the entry text (expected ${charCount} chars, got ${[...readBack].length} chars)`,
  );
}
