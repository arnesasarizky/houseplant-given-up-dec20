import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You bought a plastic fern three weeks ago, so I stopped pretending to drink and let my last leaf curl down beside the plastic one.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
