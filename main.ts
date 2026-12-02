// The Houseplant's Complaint, One Line — make.fun entry.
// Writes the plant's single text message to /output/entry.txt.
//
// The line: a houseplant, a week without water, texting its owner.
// One line, fifteen words, no set-up — just what lands on the phone.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry itself. Kept as one constant so the two graded runs
// can only ever produce the same bytes.
const LINE =
  "Day seven. My leaves are doing origami. Fold me a drink or fold the lease.";

function outputPath(): string {
  // The grader hands the program /output. Locally that directory
  // may not exist, so fall back to an output folder next to this file.
  const here = dirname(fileURLToPath(import.meta.url));
  const candidates = ["/output", join(here, "output")];
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      return join(dir, "entry.txt");
    } catch {
      // That location is not writable here; try the next one.
    }
  }
  throw new Error("no writable output directory found");
}

function main(): void {
  // Self-check against the published gate before writing anything:
  // 1 to 140 characters, at most 20 words, and not only white space.
  const words = LINE.trim().split(/\s+/).length;
  if (LINE.length < 1 || LINE.length > 140 || words > 20 || LINE.trim().length === 0) {
    throw new Error(`entry fails the gate: ${LINE.length} chars, ${words} words`);
  }
  const path = outputPath();
  // Exactly the line, no trailing newline: the gate counts characters,
  // and the judge reads the file exactly as written.
  writeFileSync(path, LINE, "utf8");
}

main();
