import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Late Again: The One-Line Excuse-Off — one sentence, 59 characters.
const LINE = "I lost 3-0 to a traffic light and walked 2 miles to appeal.";

// Kit gate (competition.yaml, authoritative): /output/entry.txt must be
// UTF-8 text of 1 to 140 characters, not only white space; one sentence;
// no links; no wallet addresses. Fail loudly instead of shipping a bad line.
function assertGate(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line must be 1-140 chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  const sentences = line.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, got ${sentences.length}`);
  }
  if (/https?:\/\//i.test(line)) {
    throw new Error("entry must not contain a link");
  }
  if (/[1-9A-HJ-NP-Za-km-z]{32,44}/.test(line)) {
    throw new Error("entry must not contain a wallet address");
  }
}

function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.trim().length > 0) {
    return resolve(dir);
  }
  return resolve("output");
}

assertGate(LINE);

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
