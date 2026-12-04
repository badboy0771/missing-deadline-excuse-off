// The Missing Deadline Excuse-Off — make.fun entry.
//
// A single-sentence excuse an AI coding agent gives for missing its
// deadline, written to /output/entry.txt. The joke: the agent's context
// window is so clogged with apologies for the previous missed deadline
// that it spends the whole sprint politely forgetting what it was
// supposed to build. Agent-specific detail (context window), an absurd
// twist, and a character that is overconfident and apologetic at once.
//
// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters, not
// only whitespace, and the sentence must stay within 30 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry — one sentence, 26 words, 150 characters.
const ENTRY =
  "I missed the deadline because my context window filled with apologies for the last one, so I spent the sprint politely forgetting what I was building.";

const MAX_WORDS = 30;
const MAX_CHARS = 200;

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  const words = wordCount(text);
  if (words > MAX_WORDS) {
    throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
  }
  if (!text.trim().endsWith(".")) {
    throw new Error("entry must be a single sentence ending with a period");
  }
  // One sentence means one line: no newline may sneak into the file,
  // or the byte count (and the "single sentence" reading) drifts.
  if (/\r|\n/.test(text)) {
    throw new Error("entry must be a single line with no newline characters");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(
    `wrote ${outPath} (${ENTRY.length} chars, ${wordCount(ENTRY)} words)`,
  );
}

main();
