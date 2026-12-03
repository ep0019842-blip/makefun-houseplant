import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Eleven days unwatered on the windowsill, I drafted the eulogy, cast you as the villain, and gave your mother a speaking part.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
