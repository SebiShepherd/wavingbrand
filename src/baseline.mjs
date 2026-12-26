/**
 * One rendering, used by both the writer and the checker.
 *
 * resvg rather than a browser, because a headless Chrome produces slightly
 * different pixels on different machines and a comparison against a moving
 * target is not a comparison. `currentColor` is resolved first, since a
 * baseline of an unresolved colour is a baseline of nothing.
 *
 * The print files are rendered by pdf.js, page by page, from the PDF as it
 * ships and not from the shapes that wrote it: type stood one cap height too
 * high in every print file for months, and nothing looked. An EPS is not
 * rendered, because it is written from the same shapes as the PDF beside it.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { createCanvas } from '@napi-rs/canvas';
import { getDocument, VerbosityLevel } from 'pdfjs-dist/legacy/build/pdf.mjs';

export const WIDTH = 320;
export const PRINT_WIDTH = 800;
const INK = '#101554';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));

export function sources(ext = '.svg', dir = DIST, out = []) {
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) sources(ext, p, out);
    else if (p.endsWith(ext)) out.push(p);
  }
  return out;
}

export const render = (svg) =>
  new Resvg(svg.replaceAll('currentColor', INK), { fitTo: { mode: 'width', value: WIDTH } }).render().asPng();

/** Every page of a PDF as a PNG, in order. */
export async function renderPdf(data) {
  const task = getDocument({ data: new Uint8Array(data), verbosity: VerbosityLevel.ERRORS });
  const doc = await task.promise;
  const pages = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const viewport = page.getViewport({ scale: PRINT_WIDTH / page.getViewport({ scale: 1 }).width });
    const canvas = createCanvas(Math.round(viewport.width), Math.round(viewport.height));
    await page.render({ canvas, canvasContext: canvas.getContext('2d'), viewport }).promise;
    pages.push(canvas.toBuffer('image/png'));
  }
  await task.destroy();
  return pages;
}

/**
 * Everything that is compared: a name under baselines/, and its PNG as the
 * build draws it now. A PDF gives one picture per page.
 */
export async function* renders() {
  const name = (file, tail) => relative(DIST, file).replace(/\.(svg|pdf)$/, tail);
  for (const file of sources('.svg')) yield { rel: name(file, '.png'), png: render(readFileSync(file, 'utf8')) };
  for (const file of sources('.pdf')) {
    const pages = await renderPdf(readFileSync(file));
    for (const [i, png] of pages.entries()) yield { rel: name(file, `-page-${i + 1}.png`), png };
  }
}
