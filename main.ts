// A nearly empty battery gets one sentence, so the program guards that
// sentence carefully before it writes anything: one line, real text,
// inside the character ceiling, and inside the word ceiling too.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The verdict itself: the flashlight detail could only come from the
// battery, and the closing word carries the exhaustion of repeat nights.
const ENTRY =
  "I'm at 3% because you used my flashlight to search for the charger in your other hand, again.";

// Competition harnesses may redirect output; otherwise use the fixed
// destination the brief names.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Count Unicode code points rather than UTF-16 units, so the length
// check matches how a reader counts characters.
function measure(text: string): { characters: number; words: number } {
  return {
    characters: [...text].length,
    words: text.trim().split(/\s+/).filter(Boolean).length,
  };
}

// Fail loudly before writing if any gate is broken; a silent bad file
// would score nothing, while an error here is fixable before submission.
function validate(text: string): { characters: number; words: number } {
  const size = measure(text);
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry surrounding whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (size.characters < 1 || size.characters > 200) {
    throw new Error(`entry is ${size.characters} characters; allowed 1-200`);
  }
  if (size.words > 25) {
    throw new Error(`entry is ${size.words} words; limit is 25`);
  }
  return size;
}

const { characters: characterCount, words: wordCount } = validate(ENTRY);

mkdirSync(outputDir, { recursive: true });

// Write the sentence exactly as authored, with no trailing newline,
// so the file content is the entry and nothing else.
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

console.log(`entry.txt written: ${characterCount} chars, ${wordCount} words`);
