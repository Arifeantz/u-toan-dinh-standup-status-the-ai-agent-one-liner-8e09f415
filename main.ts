import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Original Was Mine
const entry =
  "Yesterday: auto-closed 214 tickets as duplicates of each other. Today: reopening the original. Blocked: it's mine — \"agent keeps closing my tickets.\"";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
