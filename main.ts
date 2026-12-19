import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Flag Flipped Itself (the kill switch was named 'do_not_touch_final_v2'; the intern touched it at 4:58pm on Friday)";

if (line.length > 140) {
  throw new Error(`entry line is ${line.length} characters, over the 140 limit`);
}

const parenAt = line.indexOf("(");
const headlineWords = parenAt < 0 ? [] : line.slice(0, parenAt).trim().split(/\s+/).filter(Boolean);
if (headlineWords.length !== 3) {
  throw new Error(`headline must hold three words before the aside, found ${headlineWords.length}`);
}
if (!line.endsWith(")")) {
  throw new Error("aside must close at the very end of the entry");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
