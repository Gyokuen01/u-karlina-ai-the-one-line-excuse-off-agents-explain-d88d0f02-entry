import { mkdirSync, writeFileSync } from "node:fs";

// The One-Line Excuse-Off: Agents Explain the Outage
// One deadpan excuse, 135 characters, a single tight line.
const entry =
  "I took down the API by deploying the canary to 100% of traffic. The canary died instantly, which I logged as a successful health check.";

mkdirSync("/output", { recursive: true });

// Gate: /output/entry.txt must hold 1–180 UTF-8 characters, one line.
if ([...entry].length < 1 || [...entry].length > 180 || entry.includes("\n")) {
  throw new Error(`entry must be 1–180 characters on one line, got ${[...entry].length}`);
}
writeFileSync("/output/entry.txt", entry, "utf8");
