/**
 * The guidelines page, compared with approved pictures: narrow and wide, light
 * and dark. gates/check-baselines.mjs does the same for the files this
 * repository ships; a page needs a browser.
 *
 * Browser rendering "can vary based on the host OS, version, settings,
 * hardware" (https://playwright.dev/docs/test-snapshots, read 2026-12-26), so
 * the pictures are made and compared in Playwright's own container only:
 * `npm run page` compares, `npm run page:approve` writes them anew.
 *
 * Basis: decisions D23 and D24.
 */
import { expect, test } from '@playwright/test';
import { fileURLToPath } from 'node:url';

const PAGE = new URL('../docs/index.html', import.meta.url).href;
const FRAMES = { narrow: { width: 390, height: 844 }, wide: { width: 1280, height: 720 } };

for (const colorScheme of ['light', 'dark'])
  for (const [frame, viewport] of Object.entries(FRAMES))
    test(`guidelines ${colorScheme} ${frame}`, async ({ browser }) => {
      const page = await browser.newPage({ viewport, colorScheme });
      const outside = [];
      page.on('request', (request) => /^(file|data):/.test(request.url()) || outside.push(request.url()));
      await page.goto(PAGE);
      // Without its fonts the page is another picture, and the
      // reason should be said rather than guessed from a difference.
      const fonts = await page.evaluate(async () => {
        const wanted = ['600 24px Montserrat', '400 16px "IBM Plex Sans"', '400 14px "IBM Plex Mono"'];
        await Promise.all(wanted.map((font) => document.fonts.load(font)));
        await document.fonts.ready;
        return wanted.filter((font) => ![...document.fonts].some((f) => f.status === 'loaded' && font.includes(f.family.replaceAll('"', ''))));
      });
      expect(fonts, 'fonts of the page that did not load').toEqual([]);
      expect(outside, 'requests to another server (decision D24)').toEqual([]);
      const wider = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(wider, 'pixels the page is wider than the window').toBe(0);
      await expect(page).toHaveScreenshot(`guidelines-${colorScheme}-${frame}.png`, { fullPage: true });
      await page.close();
    });
