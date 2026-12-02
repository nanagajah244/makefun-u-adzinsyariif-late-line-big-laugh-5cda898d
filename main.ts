import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest excuse for being late to work.
// The entry text is a fixed string literal: no input, no randomness,
// no clock, no network — every run writes byte-identical output.
// Written with no trailing newline so the file holds exactly the line.
const entry =
  "Sorry I'm late — the lift stopped between floors with a man rehearsing his wedding vows, so I stayed for the ceremony.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
