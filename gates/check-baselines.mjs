/**
 * A run that compared and disagreed, versus a run that never compared.
 *
 * kagami's visual layer draws this distinction and it is the one that matters:
 * a deviation is a finding about the artwork, and a missing baseline is a
 * finding about the run. Reporting them as one thing is how five red runs in a
 * row get filed as "the build deviates" without a pixel ever being compared
 * (kagami src/visual.mjs).
 *
 * So: new, deviated, and orphaned are three states here, not one.
 *
 * Basis: decision D10.
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renders } from '../src/baseline.mjs';
import { decodePng, report } from './lib.mjs';

const BASE = fileURLToPath(new URL('../baselines', import.meta.url));

/** Antialiasing noise between renderer patch versions, not a change to the artwork. */
const CHANNEL_SLACK = 2;

function walkPngs(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walkPngs(p, out);
    else if (p.endsWith('.png')) out.push(p);
  }
  return out;
}

export default async function check() {
  const fail = [];
  const seen = new Set();

  for await (const { rel, png } of renders()) {
    const baseline = join(BASE, rel);
    seen.add(baseline);
    if (!existsSync(baseline)) {
      fail.push(`${rel}: no baseline. Run \`npm run baselines\` and commit it in this change.`);
      continue;
    }
    const now = decodePng(png);
    const then = decodePng(readFileSync(baseline));
    if (now.w !== then.w || now.h !== then.h) {
      fail.push(`${rel}: ${then.w}x${then.h} became ${now.w}x${now.h}`);
      continue;
    }
    let differing = 0;
    let worst = 0;
    for (let i = 0; i < now.px.length; i++) {
      const d = Math.abs(now.px[i] - then.px[i]);
      if (d > CHANNEL_SLACK) differing++;
      if (d > worst) worst = d;
    }
    if (differing > 0) {
      const share = ((differing / now.px.length) * 100).toFixed(3);
      fail.push(`${rel}: ${differing} channel samples differ (${share}%), worst by ${worst}/255`);
    }
  }

  // baselines/page/ is the guidelines page, compared by tests/guidelines.spec.mjs.
  for (const orphan of walkPngs(BASE))
    if (!seen.has(orphan) && !relative(BASE, orphan).startsWith('page/'))
      fail.push(`${relative(BASE, orphan)}: a baseline with no asset. Delete it or restore the asset.`);

  return report(`every SVG and every print page matches its committed baseline (${seen.size})`, fail);
}
