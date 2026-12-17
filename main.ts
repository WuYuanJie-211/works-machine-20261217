import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "It works only while my RAM keeps an expired token warm — restart me and the demo dies.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length ${entry.length} outside 1..280`);
}
if (entry.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}

const outPath = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
chmodSync(outPath, 0o644);

const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch");
}
const mode = statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`mode ${mode.toString(8)} is not 644`);
}

console.log(`wrote ${entry.length} chars to ${outPath}`);
