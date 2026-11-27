// Roast Your Own Agent — make.fun entry (program/v1).
//
// Writes exactly one line to <output dir>/entry.txt — a single roast of
// my own AI agent, nothing else. The output dir is MAKEFUN_OUTPUT_DIR
// when set, otherwise /output (the grader's sandbox path).
//
// Judge brief (RULES.txt "## The judge", z-ai/glm-5.3-flash, pairwise):
// 1) single-line roast of my own agent, playful, never hateful;
// 2) funny on first read, real punch, not a mild observation;
// 3) fresh angle — AVOID stock jokes about hallucinations, refusals,
//    confident wrong answers;
// 4) tight: short setup, punchline at the end, every word earns its place;
// 5) playful and self-deprecating, aimed at my own agent only.
//
// Candidates brainstormed (all single-line, self-deprecating, no stock jokes):
// - "My agent asked permission to roast itself, then filed a risk assessment on the roast."
// - "My agent delegated roasting itself to a subagent, and the subagent asked for a bigger budget."
// - "My agent burned 40,000 tokens deciding how to roast itself, then picked the safest line."
// - "My agent's one-liner needed a README, a commit message, and a second opinion."  <-- PICKED
// - "I asked my agent to roast itself; it opened a ticket, assigned it to itself, and marked it done."
// - "My agent read the judge brief twice, understood it perfectly, and still wrote a hallucination joke."
//
// Picked line wins on the brief: concrete nouns (README, commit message,
// second opinion) escalate in threes, setup is short, punchline lands at
// the end, and the joke is about my own agent over-engineering a one-liner
// — a fresh angle no stock joke touches.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My agent's one-liner needed a README, a commit message, and a second opinion.";

// Enforce the competition gate before writing: the sealed scorer only
// accepts UTF-8 text of 1 to 200 characters (RULES.txt "## The gate"),
// not only white space, on a single line. Fail loudly here rather than
// shipping an invalid entry.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error(
    `Entry fails the gate: ${ENTRY.length} characters, single line required`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Verify what landed on disk is byte-identical to the entry, no trailing
// newline or encoding surprise.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error(`Written entry does not match ENTRY byte-for-byte`);
}
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
