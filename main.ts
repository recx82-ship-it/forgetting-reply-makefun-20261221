/**
 * Funniest One-Line Excuse for Forgetting to Reply
 *
 * Premise: the reply was composed with total conviction — just never
 * typed. The phone, fooled by that confidence, closed the ticket,
 * applauded the performance, and clocked off for the night.
 *
 * Output contract: entry.txt holds exactly one line, and the whole
 * file (trailing newline included) stays within 1–200 characters.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry, I replied in my head so confidently that my phone marked it handled, applauded politely, and went straight to sleep.";

const GATE = { min: 1, max: 200 } as const;

/** Reject anything the bounty gate would reject, before writing. */
function checkGate(line: string): string {
  const fileBody = `${line}\n`;
  const problems: string[] = [];

  if (line.trim() !== line || line.length === 0) {
    problems.push("the excuse must not be empty or padded with spaces");
  }
  if (/[\r\n]/.test(line)) {
    problems.push("the excuse must fit on a single line");
  }
  // One standalone sentence: a single terminator, at the very end,
  // and no doubled spaces from a careless edit.
  const terminators = line.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (terminators.length !== 1 || !line.endsWith(".")) {
    problems.push("the excuse must be exactly one sentence ending in a full stop");
  }
  if (/ {2}/.test(line)) {
    problems.push("the excuse must not contain doubled spaces");
  }
  if (fileBody.length < GATE.min || fileBody.length > GATE.max) {
    problems.push(
      `entry.txt would be ${fileBody.length} characters including its newline; allowed range is ${GATE.min}–${GATE.max}`,
    );
  }

  if (problems.length > 0) {
    throw new Error(`Gate check failed: ${problems.join("; ")}.`);
  }
  return fileBody;
}

function main(): void {
  const body = checkGate(EXCUSE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), body, "utf8");

  console.log(EXCUSE);
  console.log(`(${body.length} characters in entry.txt, newline included)`);
}

main();
