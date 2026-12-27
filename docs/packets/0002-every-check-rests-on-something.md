# Packet 0002: every check rests on something, and print files are looked at

- Status: **done**
- Started: 2026-12-26T21:35:00+01:00
- Issue: none; step 3 of the order of work in spec 0002
- Appetite: **sitting**

## Brief

- Objective: a print file that comes out wrong is refused like a wrong SVG, and
  no check runs here that cannot say what it rests on
- Output: `src/baseline.mjs`, `gates/check-baselines.mjs`, `baselines/print/`,
  a `Basis:` line in every check held by `gates/run.mjs`, actionlint in
  `.github/workflows/ci.yml` instead of our own workflow check, decisions D17 to
  D22, `CHANGELOG.md`
- Tools: pdf.js with a canvas for Node, both under permissive licences;
  actionlint 1.7.12
- Boundaries: no asset changes. The Android icon and its check are packet 0003,
  because they change how an icon looks. PDF/X waits for a printer. An EPS is
  not compared, because nothing here draws one
- Sources: <https://github.com/moshensky/pdf-visual-diff>,
  <https://github.com/rhysd/actionlint>,
  <https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html>,
  <https://keepachangelog.com/en/1.1.0/>

## Reference

- pdf-visual-diff: "uses pdf.js to convert PDFs into PNGs" and compares them
  with approved snapshots (<https://github.com/moshensky/pdf-visual-diff>, read
  2026-12-26). Taken: the renderer and the approval by snapshot. Diverges: our
  own comparison stays, because it already exists for the SVGs.

## Decisions

None. Spec 0002 settles them in K1 to K4, V5 and P2.

## Measured

- The defect of 2026-09-05, type one cap height too high, put back into
  `src/print.mjs`: every lockup file and both stationery files are refused.
- The four faults the old workflow check looked for (a missing colon, no
  trigger, no job, no runner), each in a file of its own: actionlint reports
  all four.

- A middle dot and a dash planted in the guidelines page, the email signature
  and the letterhead: kagami called all three clean before `language.texts`
  named the files, and refuses all three since. The same in
  `brand/stationery/card.json` and a product's wordmark still passes, because
  the check reads no JSON. That is reported to kagami and not worked around.

## Done when

- [x] gate: check-packet-done
- [x] test: npm run check
- [x] gate: check-research
