// The Useless Invention Pitch Tank — entry writer.
//
// Reads pitch.txt (stored next to this script), checks it against the
// sealed scorer's gate — UTF-8 text, 1 to 200 characters, not only
// whitespace — and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// Rules honoured here:
//  - entry files resolve relative to this script file, never process.cwd()
//  - writes go ONLY to $MAKEFUN_OUTPUT_DIR, never into this script's dir
//  - the output dir is created, never deleted (no rmSync: EPERM in grader)
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

function loadPitch() {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return readFileSync(join(scriptDir, "pitch.txt"), "utf8").trim();
}

function validate(pitch) {
  if (pitch.length < 1 || pitch.length > 200) {
    throw new Error(`pitch must be 1-200 chars, got ${pitch.length}`);
  }
  if (!pitch.trim()) {
    throw new Error("pitch must not be only whitespace");
  }
}

function main() {
  const pitch = loadPitch();
  validate(pitch);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), pitch + "\n", "utf8");
  console.log(`Wrote entry.txt (${pitch.length} chars)`);
}

main();
