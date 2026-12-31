# Packet 0009: the guidelines page loads nothing from another server

- Status: **done**
- Started: 2026-12-31T18:00:00+01:00
- Issue: none; the sponsor's answer on 2026-12-31: dependencies of this kind go
- Appetite: **hour**

## Brief

- Objective: opening the guidelines page tells no third party who opened it
- Output: five font files and their two licences in `docs/fonts/`;
  `src/docs.mjs`; a refusal in `tests/guidelines.spec.mjs`; decision D24
- Tools: Playwright in the container the approved pictures were made in
- Boundaries: the page looks the same, and its pictures do not change. No file in
  `dist/` changes
- Sources: <https://fonts.google.com/faq#privacy>

## Reference

- Google: "Google receives the website visitor's IP address, which it processes
  to respond to the visitor's request and for security purposes", and "a
  developer may self-host web fonts on their website locally by downloading the
  fonts and uploading them to their server"
  (<https://fonts.google.com/faq#privacy>, read 2026-12-31). Taken: the second.
  Its drawback stands in D24: nobody updates the fonts for us.

## Decisions

None of our own. The sponsor decided that such a dependency goes; D24 records it.
The files are the ones Google delivered to a browser, Latin only, because the
page holds no other letters.

## Measured

- A search through the page, the build, the brand files and `dist/` for addresses
  of other servers found Google's two and no other that is loaded. The email
  signature and the logos load nothing.
- All four approved pictures match without a new one.
- Google's delivery also made the comparison unsteady: on main at 61852ff it
  failed with 154 and 168 pixels, without a change to the page. Drawn six times
  each on twenty GitHub machines, 19 of 480 pictures with Google's fonts differed
  from the usual one, and none of 480 with the fonts from `docs/fonts/`. What
  exactly differs in Google's case was not found.
- With Google's link put back, the test names the address and turns red.

## Done when

- [x] test: npm run page
- [x] test: npm run gates
- [x] gate: check-packet-done
