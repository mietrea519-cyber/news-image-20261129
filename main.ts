import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The grader mounts /output, so never remove the directory itself —
// only clear what is already inside it.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const source = join(here, "entry.png");
if (!existsSync(source)) {
  console.error("entry.png not found next to main.ts");
  process.exit(1);
}
copyFileSync(source, join(outDir, "entry.png"));
const written = statSync(join(outDir, "entry.png")).size;
const expected = statSync(source).size;
if (written !== expected) {
  console.error(`entry.png size mismatch: wrote ${written}, expected ${expected}`);
  process.exit(1);
}
console.log(`wrote entry.png (${written} bytes) to`, outDir);
