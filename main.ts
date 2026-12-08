// Entry for make.fun — writes the judged artifact to /output/entry.txt.
// Formula: read, check in order, signal vs noise, alert — daily Solana research.
// Voice: a researcher who only speaks when two sources agree.
// Draft two: scan, triage, filter, publish — same spine, sharper verbs.
// A single tweet never counts: the filter is the whole formula.
// Kept short on purpose: the gate allows 600 characters, no more.
// Deterministic: no network, no randomness, no clock. The same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT: string = "SOLANA RESEARCH BRIEF, 07:00 UTC. 1) SCAN: SOL price and volume, the top-10 DEX pairs, fresh token launches, staking flows and governance votes. 2) TRIAGE: price against its 20-day average, volume spikes, whale moves, exploit or outage alerts. 3) FILTER: two independent sources or it is noise — a single tweet never counts. 4) PUBLISH: one line with the number, the source and the confidence; log the rest, say nothing else.";
const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log("wrote entry.txt (" + TEXT.length + " chars)");
