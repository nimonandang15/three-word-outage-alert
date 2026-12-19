import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Flag Flipped Itself (the kill switch was named 'do_not_touch_final_v2'; the intern touched it at 4:58pm on Friday)";

if (line.length > 140) {
  throw new Error(`entry line is ${line.length} characters, over the 140 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
