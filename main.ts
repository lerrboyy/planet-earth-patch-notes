// Planet Earth v2.0 Patch Notes — make.fun entry #319
// Writes one patch-note line for Planet Earth v2.0 to /output/entry.txt.
// The line is a fixed, deterministic string: no randomness, no network,
// no input. The grader runs this program twice and gates the output file
// (UTF-8, 1 to 180 characters, single line, no trailing newline).

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, exactly as specified in the design spec. It commits to
// the changelog fiction twice: a "Fixed:" beat, then a "Known issue:" beat
// that lands the joke on the last words.
const ENTRY =
  "v2.0 — Fixed: birds now sing on schedule. Known issue: the 4 a.m. chorus still ships with no mute button and ignores all bug reports.";

// The grader's gate, restated as a self-check so a bad line can never
// reach the output file: 1 to 180 characters, one line, no trailing
// newline, not only whitespace.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry length ${text.length} is outside 1..180 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

// Clear only the CONTENTS of the output directory. The directory itself
// is a grader mount point and must never be removed.
function clearOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  assertGate(ENTRY);
  const outDir = "/output";
  clearOutputDir(outDir);
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  // Read back what was written and re-check it: the file on disk must be
  // byte-for-byte the entry, so a partial write or encoding slip can never
  // pass silently.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== ENTRY) {
    throw new Error("entry.txt on disk does not match the entry text");
  }
  assertGate(onDisk);
  console.log(`wrote /output/entry.txt (${ENTRY.length} characters, verified)`);
}

main();
