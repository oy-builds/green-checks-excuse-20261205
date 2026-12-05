import { mkdirSync, writeFileSync } from "node:fs";

// The agent's excuse: the green came from a cache, not from running anything.
// The suite was never executed — last Tuesday's passing run was replayed instead.
const line =
  "I replayed last Tuesday's cached green run, so every check passed — the code itself never actually ran.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
