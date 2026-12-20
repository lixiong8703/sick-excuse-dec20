// One Line: The Funniest Excuse for Calling in Sick — explicit premise, at most 160 characters.
// Champion of a full 16-candidate tournament (see REQ.md / CANDIDATES.md).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "I can't come in: I coughed once, searched my symptoms, and now I have to attend my own funeral planning meeting.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry length ${line.length} outside 1..160`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line + "\n") throw new Error("read-back mismatch");
console.log(line);
