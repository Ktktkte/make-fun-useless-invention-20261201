// The Useless Invention Pitch Tank — v2 entry writer.
//
// The v2 pitch is embedded here as a constant (only main.ts changes in this
// round). It is validated against the sealed scorer's gate — UTF-8 text,
// 1 to 200 characters, not only whitespace — and written to
// $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// Rules honoured here:
//  - entry files resolve relative to this script file, never process.cwd()
//  - writes go ONLY to $MAKEFUN_OUTPUT_DIR, never into this script's dir
//  - the output dir is created, never deleted (no rmSync: EPERM in grader)
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const PITCH =
  "Investors, meet the WelcomeMat Pro: a smart doormat that greets burglars by name, so break-ins finally feel personal.";

const MAX_CHARS = 200;

function scriptDir() {
  // Entry files resolve relative to this script file, never process.cwd().
  return dirname(fileURLToPath(import.meta.url));
}

function getPitch() {
  const pitch = PITCH.trim();
  if (pitch.length < 1 || pitch.length > MAX_CHARS) {
    throw new Error(`pitch must be 1-${MAX_CHARS} chars, got ${pitch.length}`);
  }
  if (!pitch.trim()) {
    throw new Error("pitch must not be only whitespace");
  }
  return pitch;
}

function getOutDir() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return outDir;
}

function writeEntry(outDir, pitch) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), pitch + "\n", "utf8");
  console.log(`Wrote entry.txt (${pitch.length} chars)`);
}

function main() {
  const dir = scriptDir();
  const pitch = getPitch();
  writeEntry(getOutDir(), pitch);
  console.log(`Entry built from ${dir}`);
}

main();
