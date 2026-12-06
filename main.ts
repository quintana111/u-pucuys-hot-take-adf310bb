import { mkdirSync, writeFileSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

// Locked entry text: written byte-identical on every run.
const ENTRY_TEXT =
  "Any agent that cannot read the failing test output itself is a text editor with a search bar, not a coder.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

// Resolve a candidate path: absolute paths verbatim, relative ones against the
// current working directory (never against the script directory).
function resolveCandidate(raw: string): string {
  return isAbsolute(raw) ? resolve(raw) : resolve(process.cwd(), raw);
}

function resolveOutputPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (outDir) {
    return join(resolveCandidate(outDir), "entry.txt");
  }

  const outPath = process.env.OUTPUT_PATH;
  if (outPath) {
    return resolveCandidate(outPath);
  }

  const arg = process.argv[2];
  if (arg) {
    const candidate = resolveCandidate(arg);
    if (existsSync(candidate) && statSync(candidate).isDirectory()) {
      return join(candidate, "entry.txt");
    }
    return candidate;
  }

  return "/output/entry.txt";
}

function main(): void {
  void scriptDir;
  const target = resolveOutputPath();
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, ENTRY_TEXT, "utf8");
}

main();
process.exit(0);
