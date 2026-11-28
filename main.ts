// The Printer Finally Answers — entry program.
// Writes one printer comeback line (1 to 240 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "PC LOAD LETTER: I only jam on urgent documents — it's called job security.";

// Self-check against the sealed gate before writing: UTF-8 text of
// 1 to 240 characters, not only white space. Count by code points so
// multi-byte characters (like the em dash) count the way the gate
// counts them, not by UTF-16 units or bytes.
const charCount = [...line].length;
if (charCount < 1 || charCount > 240) {
  throw new Error(`printer line must be 1-240 characters, got ${charCount}`);
}
if (line.trim() === "") {
  throw new Error("printer line must not be only white space");
}
// The task asks for a single line: reject any embedded line break so the
// entry can never be read as more than one line.
if (/[\r\n]/.test(line)) {
  throw new Error("printer line must be a single line, no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read the file back and confirm it round-trips byte for byte, so a
// truncated or re-encoded write is caught here instead of at the gate.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("written entry.txt does not match the printer line");
}
console.log(`Wrote ${charCount} characters to /output/entry.txt`);
