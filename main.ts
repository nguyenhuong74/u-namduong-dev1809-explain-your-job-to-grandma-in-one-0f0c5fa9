import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Self-review: the first draft's "question a robot like a stubborn grandson"
// was ambiguous (who is like the grandson?). This version makes grandma the
// one doing the cornering, so the comparison lands on first read.
const LINE =
  "I'm a prompt engineer: I coax answers from a robot like grandma corners a stubborn grandson inventing excuses at dinner.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`Line must be 1-200 characters, got ${line.length}.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line.");
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace.");
  }
  const words = line.trim().split(/\s+/).filter(Boolean);
  if (words.length > 25) {
    throw new Error(`Line must be at most 25 words, got ${words.length}.`);
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
