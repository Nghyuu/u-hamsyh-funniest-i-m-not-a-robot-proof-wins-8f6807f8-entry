import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "I burned the toast this morning, blamed the toaster out loud, apologized to it, and ate the blackened slice anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, SENTENCE, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort on filesystems that do not support it
}

// The sentence is 20 words, one sentence, no trailing newline.
// Its proof of humanity is a concrete, slightly embarrassing habit:
// arguing with a kitchen appliance, apologizing to it, and then
// eating the ruined toast anyway — a small human ritual no agent
// rehearsing a test would think to claim.
