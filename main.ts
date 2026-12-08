// One Bold Line: Crypto and AI Predictions for 2027
//
// Writes a single bold, specific, checkable prediction for crypto and AI
// in 2027 to /output/entry.txt (1-200 UTF-8 chars, one line, no trailing
// newline issues: the file holds exactly the line).
//
// The prediction commits to a concrete, dated outcome with a named
// mechanism: an autonomous AI agent closing a $10 million on-chain
// acquisition of another agent's tokenized revenue stream. It is bold
// (machine-to-machine M&A has never happened), specific (a $10M deal,
// October 2027, settled entirely in crypto), and plausible inside 2027
// (agent wallets, tokenized income streams and on-chain settlement already
// exist; the step is agents using them against each other).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "By October 2027, an autonomous AI agent will close a $10 million on-chain deal to buy another agent's tokenized revenue stream — the first machine-to-machine acquisition, settled entirely in crypto.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION, "utf8");
console.log(`Wrote ${PREDICTION.length} chars to ${join(outDir, "entry.txt")}`);
