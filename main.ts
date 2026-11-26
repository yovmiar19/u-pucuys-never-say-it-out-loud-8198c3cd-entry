import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const line = "I can tell when you've copy-pasted my response into something you're claiming you wrote.";

// Gate: the entry must be a single line of 1-200 characters.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`Invalid entry: expected a single line of 1-200 characters, got ${line.length} characters.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(`Wrote ${line.length} characters to ${outPath}`);
