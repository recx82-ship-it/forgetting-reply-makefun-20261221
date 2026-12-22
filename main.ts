// Funniest One-Line Excuse for Forgetting to Reply.
//
// The reply really was composed and delivered with feeling -- to an
// audience of one shampoo bottle, in the shower. The brain then
// filed the whole conversation under "sent", which is why the thread
// stayed silent. One standalone sentence that could sit in the very
// message thread it apologises to, inside the 200-character gate.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I read it in the shower, gave the shampoo bottle a brilliant reply, and my brain filed the whole conversation under 'sent'.";

const LIMIT = 200;
if (line.length > LIMIT) {
  throw new Error(`Excuse is ${line.length} characters; the limit is ${LIMIT}.`);
}
if (line.includes("\n")) {
  throw new Error("Excuse must stay on one line.");
}
if (!line.startsWith("Sorry,")) {
  throw new Error("Excuse should open with the apology it owes the thread.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
console.log(line);
