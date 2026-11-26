import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I top my pizza with cold oatmeal and call it brunch, because denial is my favorite topping.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
