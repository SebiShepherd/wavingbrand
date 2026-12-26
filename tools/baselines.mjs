#!/usr/bin/env node
/**
 * Approving a change means committing the pixels it produced.
 *
 * The other gates check ratios and sizes, and a geometry change that keeps
 * every ratio valid passes all of them while drawing something else. So every
 * shipped SVG and every page of a print PDF is also rendered once, and the render is
 * committed. A deviation then arrives as a reviewable image diff in the same
 * pull request as the change that caused it, which is the only form in which
 * anybody actually looks at it.
 *
 *   node tools/baselines.mjs      re-render and overwrite baselines/
 *
 * Overwriting is the approval. Doing it in a commit that contains nothing else
 * is the tell that somebody approved a deviation without reading it.
 */
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renders } from '../src/baseline.mjs';

const out = fileURLToPath(new URL('../baselines', import.meta.url));
rmSync(out, { recursive: true, force: true });

let n = 0;
for await (const { rel, png } of renders()) {
  const path = join(out, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, png);
  n++;
}
console.log(`${n} baselines`);
