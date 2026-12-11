// It Works on My Machine: One Line Excuse
// One line only: the confession that follows the famous sentence when
// production, the demo, and everyone else's machine disagree.

import { writeFileSync } from "node:fs";

// The excuse. Three candidates were weighed in this session:
//  1. a cache still serving Tuesday's working build, cleared at 03:12
//     in front of the client (200 green tests, 1 white screen);
//  2. a UTC+7 laptop with demo seed data against an empty UTC prod,
//     double-clicked by the investor at 09:00 (47 orders, then 0);
//  3. the undocumented env var below.
// Candidate 3 won: it names the exact thing that differed, admits why
// the local tests were green, and lands its verdict in one read.
const excuse: string =
  "— mine had SKIP_AUTH=true in an undocumented .env since March, so 214 tests went green without ever logging in; prod met the CEO at 03:07 and died at the door.";

// Gate rules: UTF-8 text, 1 to 200 characters, a single line.
function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${chars}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("excuse must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only white space");
  }
}

checkLine(excuse);

// Write the entry. In the grader /output already exists and belongs to
// root, so never chmod, mkdir, or remove that directory — only write
// the file inside it. Locally, where /output may not be writable, fall
// back to ./entry.txt so the result can be verified by hand.
try {
  writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", excuse + "\n", "utf8");
}
