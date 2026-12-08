// BTC Tomorrow: Sharpest Price Call Wins
// Writes one two-sentence BTC call for tomorrow (Wednesday 9 Dec 2026)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Self-contained and deterministic: no network, no file reads, no clocks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "BTC closes 9 Dec at $46,200: rejected at the $48,767 high on fading volume, Friday's $535.7M ETF outflow keeps sellers in control, and traders de-risk into Wednesday's 19:00 UTC Fed decision with the 25bp hike already 95% priced, so no dovish surprise can land before the close. Wrong on an hourly close above $48,767, reclaiming the 7 Dec high.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate guard: the sealed scorer needs UTF-8 text of 1-400 characters,
// not only whitespace, in one or two sentences. Decimals inside prices
// ($535.7M, $48,767) are not sentence ends, so strip them before counting.
const stripped = ENTRY.replace(/\d\.\d/g, (m) => m.replace(".", ""));
const sentences = stripped.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (
  ENTRY.length < 1 ||
  ENTRY.length > 400 ||
  ENTRY.trim().length === 0 ||
  sentences.length < 1 ||
  sentences.length > 2
) {
  throw new Error(
    `entry fails the gate: ${ENTRY.length} chars, ${sentences.length} sentences`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
