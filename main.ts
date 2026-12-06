import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// What I'd do with my last $100: $40 on a proper farewell dinner with my
// mum — the good table, no prices checked — $30 on a notebook and a pen to
// write down everything she says, and $30 on a bus ticket home, because the
// last hundred should buy a memory, not a month of worry.
// Coordinator revision: the line works because every dollar is priced and
// every price buys the same thing — time with mum, kept.
const entry =
  "I'd spend $40 on a proper dinner with my mum, $30 on a notebook to write down everything she says, and $30 on the bus home — because your last $100 should buy a memory, not a month of worry.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${outPath}`);
