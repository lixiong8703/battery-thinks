import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "I'm at 3% because you used my flashlight to search for the charger in your other hand, again.";
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const words = ENTRY.trim().split(/\s+/).filter(Boolean).length;
if (!ENTRY.trim() || [...ENTRY].length < 1 || [...ENTRY].length > 200) throw new Error("gate: 1-200 chars, non-whitespace");
if (words > 25) throw new Error("gate: <=25 words");
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8"); // no trailing newline
console.log(`entry.txt: ${[...ENTRY].length} chars, ${words} words`);
