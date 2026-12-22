// One-line excuse for forgetting to reply, written for the thread itself.
// The joke: the answer existed, was rehearsed out loud, and was then
// archived by the brain as if it had already been delivered.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry — I read it in the shower, rehearsed the perfect reply to the shampoo bottle, and my brain filed the whole chat under 'sent'.";

const MAX_CHARS = 200;
if (excuse.length >= MAX_CHARS) {
  throw new Error(`Excuse must stay under ${MAX_CHARS} characters, got ${excuse.length}.`);
}
if (excuse.split("\n").length !== 1) {
  throw new Error("Excuse must be exactly one line.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, excuse + "\n", "utf8");
console.log(excuse);
