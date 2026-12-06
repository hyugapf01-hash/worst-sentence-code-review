// The Worst Sentence in a Code Review — make.fun entry.
// Writes exactly one sentence — the single most painful thing a person
// could hear in a code review — to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt). Node 22, standard library only.
// Deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, at most 280 characters. A reviewer reads the
// PR description ("minor refactor"), opens the diff, and finds 43 files
// changed — so the review stops being a review and becomes a ransom note.
//
// Why this line: it is the sentence itself, spoken by the reviewer, with
// no setup around it. It names the concrete artefacts of real review work
// (the PR description, the diff, the file count), it is funny through
// recognition rather than a pun, and the angle is fresh — nobody calls a
// diff a ransom note, yet every reviewer has felt exactly that.
const LINE =
  "Your PR description says 'minor refactor', but the diff touches 43 files, so I'm reading it like a ransom note.";

const MAX_CHARS = 280;

function main(): void {
  const line = LINE.trim();

  // Guard: exactly one line, 1-280 characters, not only whitespace.
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `Line must be 1-${MAX_CHARS} characters, got ${line.length}.`,
    );
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Line must be a single line (no newline characters).");
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("Line must be exactly one sentence (end with . ! or ?).");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
  console.log(`Wrote ${line.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
