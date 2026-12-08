// mini-advice v-next — one-line advice for a fresh start.
// Entrypoint: reads entry.txt next to this file, validates the bounty gate
// (1-120 chars, exactly one line, ASCII, no leading/trailing whitespace,
// no trailing newline), then writes the verified line to /output/entry.txt.
// It also reports the word count and how many characters remain before the
// 120-char ceiling, so a near-limit line is visible at a glance.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

export const GATE_MIN = 1;
export const GATE_MAX = 120;

export function validateEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    problems.push(`length ${text.length} outside ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("must be exactly one line");
  }
  if (text !== text.trim()) {
    problems.push("leading or trailing whitespace");
  }
  if (!/^[\x20-\x7e]*$/.test(text)) {
    problems.push("non-ASCII characters");
  }
  if ((text.match(/\./g) ?? []).length !== 1 || !text.endsWith(".")) {
    problems.push("must be exactly one sentence ending with a period");
  }
  return problems;
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const raw = readFileSync(join(here, "entry.txt"), "utf8");
  const problems = validateEntry(raw);
  if (problems.length > 0) {
    console.error("GATE FAIL:", problems.join("; "));
    process.exit(1);
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), raw, "utf8");
  const sha = createHash("sha256").update(raw, "utf8").digest("hex");
  const words = raw.trim().split(/\s+/).filter(Boolean).length;
  const remaining = GATE_MAX - raw.length;
  console.log(
    `OK chars=${raw.length} words=${words} remaining=${remaining} sha256=${sha}`,
  );
  console.log(raw);
}

main();
