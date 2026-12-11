// Write the Letter a Friend Needs After Their First Crypto Mistake.
// A single warm, plain-spoken letter: one honest lesson, real encouragement.
// Deterministic: the same letter every run, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LETTER = `Hey,

I know that sick feeling. I did the same thing my first time: I bought at the top because everyone in the group chat was buying, then watched it fall, checking the price like that would help.

Here is the one thing I wish someone had told me: never buy because everyone else is buying. Before you tap buy, name the price you could hold if it got cut in half — and only put in money you can leave alone for a year. If you cannot name it, do not buy yet.

You did not lose your judgment. You paid for a lesson, and it stays cheap if you keep it. It stings now, but it does not get to decide anything about you.

Breathe. We will take the next step together.
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LETTER, "utf8");
console.log(`wrote ${outPath} (${[...LETTER].length} characters)`);
