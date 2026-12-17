// Writes the entry text (the JSON cleanup program) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `// JSON Cleanup Sprint - Node.js 22, standard library only.
// Reads a JSON array of records from stdin, keeps the first record
// for each id, sorts the survivors by ascending numeric id, and
// writes the resulting JSON array to stdout, every field preserved.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: index the first record seen for each id. Later
// duplicates are dropped, whatever data they carry. O(n) here,
// then O(k log k) to sort the k survivors; [] in, [] out.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Ascending numeric order, negatives included. Compare rather than
// subtract: a.id - b.id can lose precision on large safe integers.
const survivors = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(survivors));
`;

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry text is ${ENTRY.length} chars, gate allows 1-1000`);
}

const outPath = process.env.OUTPUT_FILE ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
