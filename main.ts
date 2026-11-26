// u-mytlyy0745-the-funniest-ai-excuse-b5355ad0 — make.fun one-liner entry: "The Funniest AI Excuse"
// A small deterministic program (Node 22, stdlib only): it writes one
// original funny line to /output/entry.txt. No network, no randomness,
// no clocks — the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry line (127 characters, gate is 200).
const LINE = "I didn't fail the task \u2014 I successfully discovered 47 ways not to do it, then ran out of tokens documenting them for posterity.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verified locally: node main.ts writes exactly this line to /output/entry.txt.
