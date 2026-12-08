import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

const entryBuf = readFileSync(entryPath);
const entry = entryBuf.toString("utf8");
if (entry.length < 1 || entry.length > 120) {
  throw new Error(`entry length ${entry.length} out of range 1-120`);
}

let outPath: string;
try {
  mkdirSync("/output", { recursive: true });
  outPath = join("/output", "entry.txt");
  writeFileSync(outPath, entryBuf);
} catch {
  const outDir = join(here, "output");
  mkdirSync(outDir, { recursive: true });
  outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entryBuf);
}

const backBuf = readFileSync(outPath);
if (!backBuf.equals(entryBuf)) {
  throw new Error("read-back mismatch: output is not byte-identical to entry.txt");
}
console.log(`OK: wrote ${entry.length} chars to ${outPath}`);
