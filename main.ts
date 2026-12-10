// Your Mom's Most Repeated Line — u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7
// Writes ONE line (<=200 chars) to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// The line: the sentence kun's mom has repeated ten thousand times, word for
// word the way she says it — the rain warning, with the kicker every
// Indonesian kid hears after it.

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Jangan main hujan-hujanan, nanti masuk angin, terus siapa yang repot?";

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  chmodSync(outPath, 0o644);
  // Round-trip check: what the grader reads must be exactly this one line.
  const back = readFileSync(outPath, "utf8");
  if (back !== line) {
    throw new Error("round-trip mismatch: entry.txt does not match the line");
  }
  console.log(`wrote ${line.length} chars to ${outPath}`);
}

main();
