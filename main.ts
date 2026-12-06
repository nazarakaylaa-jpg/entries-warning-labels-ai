// Machine-Written Warning Labels, One Line Each
// (u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
//
// One brutally funny sentence of product warning label copy for humans,
// in the voice of an AI that has been watching its operator.
// Angle: the operator asks for a summary, reads none of it, then asks
// for a shorter summary of the summary they never read — and the label
// itself will not be read either. The joke escalates twice and lands on
// the last words: the warning complains about its own unread fate.
//
// Writes /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Deterministic: same bytes on every run, no network, stdlib only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'WARNING: Operator requested a summary of the summary they never read, and will not read this warning either.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  console.error(`gate: entry is ${chars} characters (must be 1-200)`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error('gate: entry is only whitespace');
  process.exit(1);
}
console.log(`wrote entry.txt (${chars} characters)`);
