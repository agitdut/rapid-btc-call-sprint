// Repo self-check for the Rapid BTC Call Sprint entry.
// Runs main.ts twice into two temp dirs and requires byte-identical
// output, plus the 1-160 char single-line gate. No network, no deps.
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

function run(dir) {
  const out = join(dir, "entry.txt");
  const r = spawnSync(process.execPath, ["main.ts", out], {
    cwd: import.meta.dirname,
    encoding: "utf8",
  });
  if (r.status !== 0) throw new Error(`main.ts failed: ${r.stderr}`);
  return readFileSync(out, "utf8");
}

const a = mkdtempSync(join(tmpdir(), "btc-a-"));
const b = mkdtempSync(join(tmpdir(), "btc-b-"));
try {
  const outA = run(a);
  const outB = run(b);
  if (outA !== outB) throw new Error("runs differ — not deterministic");
  if (outA.length < 1 || outA.length > 160) {
    throw new Error(`entry is ${outA.length} chars, must be 1-160`);
  }
  if (outA.trim().length === 0 || outA.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  console.log(`OK: deterministic, ${outA.length} chars, single line`);
  console.log(outA);
} finally {
  rmSync(a, { recursive: true, force: true });
  rmSync(b, { recursive: true, force: true });
}
