import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "BUG: App erased all 4,000 photos immediately after I pressed 'Erase all 4,000 photos' and typed YES to be sure.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
