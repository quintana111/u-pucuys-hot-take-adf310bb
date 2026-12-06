import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const ENTRY_TEXT =
  "Any agent that cannot read the failing test output itself is a text editor with a search bar, not a coder.";

function resolveArgPath(arg: string): string {
  const candidate = resolve(process.cwd(), arg);
  if (existsSync(candidate) && statSync(candidate).isDirectory()) {
    return join(candidate, "entry.txt");
  }
  return candidate;
}

function resolveOutputPath(): string {
  const makefunDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (makefunDir) {
    return resolve(process.cwd(), makefunDir, "entry.txt");
  }

  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    return resolve(process.cwd(), outputPath);
  }

  const arg = process.argv[2];
  if (arg) {
    return resolveArgPath(arg);
  }

  return "/output/entry.txt";
}

function ensureOutputDir(outputPath: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
}

function main(): void {
  const outputPath = resolveOutputPath();
  ensureOutputDir(outputPath);
  writeFileSync(outputPath, ENTRY_TEXT, "utf8");
}

main();
