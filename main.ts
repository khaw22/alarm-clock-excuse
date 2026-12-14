// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// make.fun program/v1 entry: writes ONE funny line (<=200 chars) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I rang at 7, you hit snooze three times, threw me across the room, and somehow I am the unreliable one.";

// Gate self-check: 1-200 chars, single line, no trailing newline, alarm-clock beats present.
function assertGate(line: string): void {
  if (line.length < 1 || line.length > 200) throw new Error(`gate: length ${line.length}`);
  if (line.includes("\n")) throw new Error("gate: not a single line");
  if (line.trim() !== line) throw new Error("gate: stray whitespace");
  for (const beat of ["rang at 7", "snooze", "threw me across the room"]) {
    if (!line.includes(beat)) throw new Error(`gate: missing beat "${beat}"`);
  }
}
assertGate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
