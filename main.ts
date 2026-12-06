// The Excuse You Blurt Out After Wiping Production — make.fun entry.
// Writes one line: the excuse a developer blurts out in the first second
// after deleting the production database, to /output/entry.txt
// (gate: 1-140 characters).
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "It was just a migration — I ran it on prod, but the backups lived in prod too, so at least our data loss is fully consistent.";

// Gates from the competition: 1-140 characters, one line, a blurted excuse in
// the developer's own voice. Guard keeps a safety margin under the cap.
const MAX_CHARS = 135;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The excuse must name the act (a migration run on prod) and land its turn
  // (the backups were in prod too) inside the line itself.
  if (!line.includes("migration") || !line.includes("backups lived in prod")) {
    throw new Error("line must name the migration and the backups-in-prod turn");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
  // Read back what was written: a partial or mangled write must fail loudly
  // here instead of shipping a bad entry.txt to the judge.
  if (readFileSync(outPath, "utf8") !== line) {
    throw new Error("entry.txt on disk does not match the validated line");
  }
  // Completeness check: the joke must complete inside the line — the punch
  // ("fully consistent") has to be there, and the line must end on it.
  if (!line.endsWith("fully consistent.")) {
    throw new Error("line must end on its punch — fully consistent.");
  }
  console.log(`${line.length} chars: ${line}`);
}

main();
