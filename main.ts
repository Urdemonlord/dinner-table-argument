import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Dinner Table Argument Line (u-hamsyh-the-dinner-table-argument-line-7ea9b9b1).
// One sentence, at most 180 characters, stating an unpopular food opinion
// that could start an argument at a dinner table. Judge weighs, in order:
// a real unpopular food opinion that could start a dinner-table argument;
// wit, a sharp turn of phrase that lands out loud; originality, a fresh
// take rather than a reheated one; relatability, everyone at the table has
// a stake in the dish, habit or rule attacked; brevity, fewest words.
//
// The line carries all five: salting before tasting is a real, universal
// dinner-table flashpoint (the cook is right there, and everyone saw it);
// the accusation turns sharp at the end ("out loud, in front of everyone")
// so the joke lands as a public charge, not a flat complaint; the framing
// is fresh, it is not a reheated meme take like pineapple on pizza; every
// guest has a stake, the cook's pride against the guest's palate; at 114
// characters and 21 words it is short, with the punch ("in front of
// everyone") as the last thing the reader reads.
const ENTRY =
  "Salting your food before tasting it is just telling the cook you don't trust them, out loud, in front of everyone.";

const length = [...ENTRY].length;
if (length < 1 || length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${length} characters, outside the 1-180 gate`);
}
const words = ENTRY.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry is ${words} words, over the about-25-words ask`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
const terminators = (ENTRY.match(/[.!?]/g) ?? []).length;
if (terminators !== 1) {
  throw new Error(`entry has ${terminators} sentence terminators, must be one sentence`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
if (readFileSync(outPath, "utf8") !== ENTRY) {
  // A partial write or encoding drift would hand the judge a different line
  // than the gated one, so fail loudly instead of reporting success.
  throw new Error("entry.txt does not round-trip to the gated entry text");
}
console.log(`wrote ${outPath} (${length} characters)`);
