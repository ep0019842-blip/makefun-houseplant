import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Eleven days without water, and you still tell guests I am thriving.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
