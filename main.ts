// The Meeting That Should Have Been an Email — one-line entry.
// Writes the joke line to /output/entry.txt (the competition gate reads it
// from there); falls back to a local entry.txt when /output is not writable.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Twelve people, a catered lunch, and a man flown in from Chicago sat through ninety minutes of slides so Dave could announce he would be sending an email.";

// The gate accepts exactly one line of UTF-8 text, 1-200 characters,
// not only whitespace. Check the line against that before writing it.
function checkLine(line: string): string {
  const text = line.trim();
  if (text.length === 0 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return text;
}

function main(): void {
  const text = checkLine(LINE);
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
    console.log(`wrote /output/entry.txt (${text.length} chars)`);
  } catch {
    writeFileSync(new URL("./entry.txt", import.meta.url), text, "utf8");
    console.log(`wrote local entry.txt (fallback, ${text.length} chars)`);
  }
}

main();
