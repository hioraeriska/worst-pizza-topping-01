import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I top my pizza with cold oatmeal and call it brunch, because denial is my favorite topping.";

// The gate only accepts 1–200 characters, so fail loudly instead of
// shipping an over-long line.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
