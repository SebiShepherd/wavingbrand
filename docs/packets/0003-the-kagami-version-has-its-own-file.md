# Packet 0003: the kagami version has its own file, and every printed word is checked

- Status: **done**
- Started: 2026-12-27T14:00:00+01:00
- Issue: none; the open row of kagami's packet 0083, and the sponsor's wish in
  the chat of 2026-12-27 for no dots and no dashes in any text
- Appetite: **sitting**

## Brief

- Objective: kagami reads and judges the version this repository is held to,
  and a dot between items or a dash is refused in every text that is drawn,
  printed or sent
- Output: `.github/kagami-version`, read by `.github/actions/kagami/action.yml`;
  `brand/products/` and `brand/stationery/` among the text files in
  `kagami.config.mjs`
- Tools: kagami at the commit that reads the file and JSON
- Boundaries: no asset changes. kagami's nightly job is not set up from here
- Sources: <https://docs.npmjs.com/cli/v11/configuring-npm/package-json>

## Reference

- npm: an entry that cannot be fetched stops the installation unless it is
  optional, which lets npm "proceed if it cannot be found or fails to install"
  (<https://docs.npmjs.com/cli/v11/configuring-npm/package-json>, read
  2026-12-26). Taken: the version stays out of `package.json`.

## Decisions

None. Spec 0002, G1 and G3, and kagami's packet 0083 settle them.

## Done when

- [x] test: a dot planted in `brand/stationery/card.json` and in a wordmark is refused, and a dash in `src/print.mjs`
- [x] test: npm run gates
- [x] gate: check-framework-pin
- [x] gate: check-packet-done
