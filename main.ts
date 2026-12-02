import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The microwave's excuse, in its own flat voice: it did exactly what it
// was asked to do — spin for three minutes — and simply assumed the cold
// part was the cook's plan all along.
const LINE =
  "You pressed start, I spun for three minutes, and honestly I thought the cold was intentional.";

// Resolve paths from this file's own location, never from process.cwd().
const HERE = dirname(fileURLToPath(import.meta.url));
void HERE;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate: one line of UTF-8 text, 1-280 chars, not only whitespace.
const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 280) {
  throw new Error("line must be 1-280 characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort; the file itself is already written.
}
