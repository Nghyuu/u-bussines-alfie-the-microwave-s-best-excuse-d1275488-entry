// The Microwave's Best Excuse — entry program.
// Writes one line, the microwave's own excuse, to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// The excuse, in the microwave's own flat voice: it did the spinning,
// the soup stayed cold, and that is the soup's problem, not the microwave's.
const LINE =
  "I spun it for a full minute and the soup still came out cold, so that's on the soup.";

// Resolve our own location so nothing depends on the working directory.
const HERE = dirname(fileURLToPath(import.meta.url));
void HERE;

// The output directory comes only from the environment. There is no
// fallback: running without it is a mistake, not something to guess around.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Create the directory if needed. Never remove it, never chmod it.
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // The file is written either way; a chmod failure is not fatal here.
}
