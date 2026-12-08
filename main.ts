import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Splash in a spoonful of kimchi brine at the end, its cold fermented tang cutting the rich broth with a bright, fizzy bite.";

if (SENTENCE.length < 1 || SENTENCE.length > 180) {
  throw new Error("entry must be 1-180 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
