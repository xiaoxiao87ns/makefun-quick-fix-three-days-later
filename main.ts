// Quick Fix, Three Days Later — entry program.
// Writes one status line to /output/entry.txt (UTF-8, single line, no trailing newline).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Final line (see docs/candidates.md for the candidate pool and revision notes).
// Day-counter escalation: one-line fix -> helper -> rewrite, closed by the
// agent cheerfully scheduling a launch party for the patch.
const LINE =
  "Day 1: one-line quick fix. Day 2: the line needed a helper. Day 3: the helper needed a rewrite — and I have scheduled the launch party for the patch.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
