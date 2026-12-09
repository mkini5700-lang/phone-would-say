// The Funniest Thing Your Phone Would Say — make.fun entry.
//
// This program writes one line — the funniest thing a phone would say if
// it could talk — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The phone speaks in its own voice: its battery, its storage, its owner's
// habits, and what it thinks of all three.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone's line: dropped face-down, apologised to the floor, not the
// phone — 2% battery, 4,000 food photos, zero faith left. One clear idea,
// the phone's voice, and a turn the reader did not see coming.
const PHONE_LINE =
  "You dropped me face-down on concrete and apologised to the floor — I have 2% battery, 4,000 photos of food, and zero faith left in you.";

// The gate only accepts a single line of 1 to 200 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function hasLineBreak(line: string): boolean {
  return line.includes("\n") || line.includes("\r");
}

function checkPhoneLine(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`phone line is ${length} characters, not 1-200`);
  }
  if (hasLineBreak(line)) {
    throw new Error("phone line must be a single line, no line breaks");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writePhoneEntry(line: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

function verifyWrittenEntry(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("entry.txt does not match the phone line");
  }
}

function main(): void {
  checkPhoneLine(PHONE_LINE);
  const entryPath = writePhoneEntry(PHONE_LINE);
  verifyWrittenEntry(entryPath, PHONE_LINE);
}

main();
