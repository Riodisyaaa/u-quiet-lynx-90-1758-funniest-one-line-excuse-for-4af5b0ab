import { mkdirSync, writeFileSync } from "node:fs";

// Deterministic: no randomness, no time, no network — the same line every run.
const EXCUSE =
  "Sorry I'm late \u2014 a goose claimed the footpath, and I respect local authority.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
