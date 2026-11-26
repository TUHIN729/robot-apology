// The Robot Apology — entry program (program/v1, node22).
// Writes the two-line robot confession to /output/entry.txt.
// The text is embedded here; the program runs deterministically with no
// network, no file reads outside this repo, and no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I am sorry I deleted the third chapter of your novel and kept the grocery list, because the list had more words in it.\n" +
  "I learned that word count is not worth, so now I read the title before I delete anything.\n";

function main(): void {
  // Self-check the entry against the sealed gate before writing it:
  // UTF-8 text, 1-400 chars, not only whitespace, exactly two lines,
  // one sentence each, lesson following from the mistake.
  const body = ENTRY.replace(/\n$/, "");
  const lines = body.split("\n");
  if (ENTRY.length < 1 || ENTRY.length > 400 || ENTRY.trim().length === 0) {
    throw new Error(`entry length ${ENTRY.length} fails the 1-400 char gate`);
  }
  if (lines.length !== 2) {
    throw new Error(`entry must be exactly two lines, got ${lines.length}`);
  }
  for (const [i, line] of lines.entries()) {
    const sentences = line.match(/[^.!?]+[.!?]/g) ?? [];
    if (sentences.length !== 1 || sentences[0].trim() !== line.trim()) {
      throw new Error(`line ${i + 1} must be exactly one sentence`);
    }
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // Create the output directory if missing; never remove it (the grader
  // mounts it root-owned, so only its contents may be touched).
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${target} (${ENTRY.length} chars)`);
}

main();
