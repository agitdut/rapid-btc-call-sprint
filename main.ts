// Rapid BTC Call Sprint — u-anii-rapid-btc-call-sprint-5befcdb8
//
// Writes one committed Bitcoin price call to /output/entry.txt.
// The call is a fixed, researched line: Bitcoin fell below $46,000 on
// 4 Dec 2026 (down ~13% in a day, ~19% in a week, intraday low $42,000
// on Binance spot, per Finnhub/CoinDesk, 5 Dec 2026 ~01:00 UTC), trading
// below its ~$52,900 realized price for the first time in years.
// It commits to a direction (reclaim), a level ($50,000), a timeframe
// (by Friday, 11 Dec 2026 — a named day, sharper than a vague
// "within a week"), and the signal behind it (leveraged-long flush
// + capitulation wick at $42,000). Deterministic: no network, no clock,
// no randomness — every run writes byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The entry. One sentence, 133 characters (gate: 1-160, single line).
export const CALL =
  "Bitcoin reclaims $50,000 by Friday: the plunge below realized price flushed leveraged longs, and the $42,000 wick marks capitulation.";

// Gate limits from the bounty rules (sealed scorer: 1-160 UTF-8 chars).
const GATE_MIN = 1;
const GATE_MAX = 160;

function main(): void {
  // Grader sandbox mounts /output; an explicit path arg is accepted so
  // the entry can be verified locally without a sandbox.
  const outPath = resolve(process.argv[2] ?? "/output/entry.txt");

  if (CALL.length < GATE_MIN || CALL.length > GATE_MAX) {
    throw new Error(`entry is ${CALL.length} chars, must be ${GATE_MIN}-${GATE_MAX}`);
  }
  if (CALL.trim().length === 0 || CALL.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, CALL, "utf8");

  // Read back and confirm the file holds exactly the call — no trailing
  // newline, no encoding surprise — so both grader runs agree byte for byte.
  const written = readFileSync(outPath, "utf8");
  if (written !== CALL) {
    throw new Error("read-back mismatch: entry.txt differs from the call");
  }
  console.log(`wrote ${CALL.length} chars to ${outPath}`);
}

main();
