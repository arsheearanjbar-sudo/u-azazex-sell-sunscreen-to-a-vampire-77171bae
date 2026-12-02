// Sell Sunscreen to a Vampire — entry program.
// Writes the one-line sales pitch to /output/entry.txt, byte for byte,
// every run. The line is a fixed string: no randomness, no clock, no
// network, so two runs write identical bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You have been a vampire for six hundred years and never once stood in the sun — one bottle of sunscreen, and tomorrow you can finally get a sunburn like the rest of us.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

if (LINE.length > 199) {
  throw new Error(`entry is ${LINE.length} characters, over the 199 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (!LINE.toLowerCase().includes("sunscreen")) {
  throw new Error("entry must sell sunscreen");
}
if (!LINE.toLowerCase().includes("vampire")) {
  throw new Error("entry must speak to a vampire");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${outPath} (${LINE.length} characters)`);
