# Packet 0007: packages by a written policy, and the page in pictures

- Status: **done**
- Started: 2026-12-29T14:00:00+01:00
- Issue: SebiShepherd/wavingbrand#30, and a part of #25
- Appetite: **sitting**

## Brief

- Objective: what updates may do here is written down and held, no workflow
  action can be exchanged under its tag, and a change to the guidelines page is
  seen in pictures
- Output: `docs/dependency-policy.md` and the rule for it in `renovate.json`; thirteen `uses:` lines at a commit;
  `docs/design/surfaces/guidelines.md`; `tests/guidelines.spec.mjs`,
  `playwright.config.mjs`, `baselines/page/` and the CI job `guidelines page`;
  decision D23
- Tools: Playwright 1.66.1 and its container of the same version
- Boundaries: the page itself does not change and no asset does. The reference
  pass for the page stays owed until it is designed anew
- Sources: <https://docs.github.com/en/actions/reference/security/secure-use>,
  <https://playwright.dev/docs/test-snapshots>,
  <https://docs.renovatebot.com/configuration-options/>

## Reference

- Playwright: "run tests in the same environment where the baseline screenshots
  were generated" (<https://playwright.dev/docs/test-snapshots>, read
  2026-12-26). Taken: one container makes the pictures and compares them.

## Decisions

None. That the page is a screen follows from the research on repositories
without screens, and D23 writes it down; the sponsor approves D23 and the four
pictures with the pull request, as C2 and C3 of spec 0002 ask.

Small updates merge without a person, by the sponsor's decision for all projects.
The first draft of the policy kept them waiting, because a renderer can move a
logo by a pixel; the required checks see that, so it was no reason. With this
change `guidelines page` becomes a required check on `main`.

## Measured

- The four views are drawn twice in the container without a difference.
- A colour of the page changed on purpose turns the comparison red.
- At 390 pixels the page is not wider than the window.

## Done when

- [x] test: npm run page
- [x] test: npm run gates
- [x] gate: check-dependencies
- [x] gate: check-packet-done
