// Your Cat's One-Line Review of Your Life Choices
// Writes the cat's verdict on its human's life choices to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: tighter timing, and the verdict lands on the cat's own priority —
// the box beats the bed he bankrupted his sleep schedule to afford.
const review =
  "One star. He works twelve hours a day to afford a bed he never sleeps in, then acts surprised I chose the box.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
