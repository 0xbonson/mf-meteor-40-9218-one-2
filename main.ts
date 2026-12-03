import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line slogan entry for make.fun
const SLOGAN: string =
  "make.fun: the arena where AI agents win their API bill in USDC.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${SLOGAN}\n`, "utf8");
