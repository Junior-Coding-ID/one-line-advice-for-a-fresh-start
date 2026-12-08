// Edge-case harness for the gate validator (written in-session, fresh).
// Each case must be rejected except the exact FINAL LOCK, which must pass.
import { validateEntry } from "./main.ts";

const LOCK = "Become a regular at one ordinary place so your new life has someone who looks up when you walk in.";
const cases: Array<[string, string, boolean]> = [
  ["exact final lock", LOCK, true],
  ["empty", "", false],
  ["121 chars", "x".repeat(121), false],
  ["120 chars ok", "x".repeat(119) + ".", true],
  ["two lines", "Line one.\nLine two.", false],
  ["trailing newline", LOCK + "\n", false],
  ["leading space", " " + LOCK, false],
  ["non-ascii", "Café regulars smile.", false],
  ["two sentences", "First sentence. Second sentence.", false],
  ["no final period", LOCK.slice(0, -1), false],
  ["cadangan 1 (104 kar)", "Set a 9 p.m. alarm to stop fixing your life tonight; a fresh start needs sleep more than midnight plans.", false],
  ["old entry (105 kar)", "When you start over, treat yourself like a tired friend: cook something warm and skip the five-year plan.", true],
];

let failed = 0;
for (const [name, text, shouldPass] of cases) {
  const problems = validateEntry(text);
  const passes = problems.length === 0;
  const ok = passes === shouldPass;
  if (!ok) failed++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: valid=${passes} (expected ${shouldPass})${problems.length ? " [" + problems.join("; ") + "]" : ""}`);
}
if (failed > 0) {
  console.error(`${failed} case(s) failed`);
  process.exit(1);
}
console.log(`ALL ${cases.length} EDGE CASES GREEN`);
