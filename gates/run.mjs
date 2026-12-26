#!/usr/bin/env node
/**
 * Every gate, one exit code.
 *
 * A gate says what it rests on, `Basis: standard|platform|tool|decision ...`,
 * and a decision it names exists. One that can name nothing does not run here
 * (docs/specs/0002-how-this-repository-works.md, K1).
 */
import { readFileSync } from 'node:fs';

const gates = [
  './check-geometry.mjs',
  './check-contrast.mjs',
  './check-theme-roles.mjs',
  './check-consumers.mjs',
  './check-print.mjs',
  './check-vocabulary.mjs',
  './check-legibility.mjs',
  './check-cuts.mjs',
  './check-manifest.mjs',
  './check-provenance.mjs',
  './check-safe-zones.mjs',
  './check-tight-bounds.mjs',
  './check-baselines.mjs',
  './check-dist-clean.mjs',
];
let failures = 0;
console.log('gates');
const decisions = readFileSync(new URL('../docs/decisions.md', import.meta.url), 'utf8');
for (const g of gates) {
  const basis = /^ \* Basis: ((?:standard|platform|tool|decision)\b[^\n]*)/m.exec(readFileSync(new URL(g, import.meta.url), 'utf8'))?.[1];
  const unknown = [...(basis ?? '').matchAll(/\bD\d+\b/g)].map(([d]) => d).filter((d) => !decisions.includes(`\n## ${d} `));
  if (!basis || unknown.length > 0) {
    console.log(`  FAIL ${g} ${basis ? `rests on ${unknown.join(', ')}, which docs/decisions.md does not hold` : 'names no basis'}`);
    failures++;
  }
  failures += await (await import(g)).default();
}
console.log(failures ? `\n${failures} gate(s) failed` : '\nall gates pass');
process.exit(failures ? 1 : 0);
