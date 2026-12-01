// The Useless Invention Pitch Tank — one-line pitch for a completely useless
// everyday invention, sold to a sharp-tongued investor with a straight face.
// Entry: "The SnoozeLok" — an alarm clock that hides a key somewhere in the
// house. The sales logic holds just long enough to collapse: safety not
// included, and neither is your commute.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "The SnoozeLok: an alarm clock that hides a key somewhere in your house \u2014 safety not included, and neither is your commute.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, outside the sealed gate of ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (!ENTRY.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  // Read-back verification: the file on disk must be exactly the entry plus
  // one trailing newline — no truncation, no extra lines, no encoding drift
  // on the em-dash.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== ENTRY + "\n") {
    throw new Error("read-back mismatch: entry.txt does not match the entry");
  }
  if (!ENTRY.startsWith("The SnoozeLok:")) {
    throw new Error("entry must name its made-up invention up front");
  }
  console.log(`wrote ${chars} characters to ${outPath} (read-back verified)`);
}

main();
