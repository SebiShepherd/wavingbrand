# Packet 0001: kagami holds the change process

- Status: **in progress**
- Started: 2026-12-26T21:00:00+01:00
- Issue: none; step 2 of the order of work in spec 0002, and the sponsor's yes
  in the chat of 2026-12-26 to the read-only key and to the pattern below
- Appetite: **sitting**

## Brief

- Objective: a change to this repository is refused in CI when it names no
  packet, cites no source for a rule or claims an approval that was not given
- Output: `.github/actions/kagami/action.yml`, a job in
  `.github/workflows/ci.yml`, `.github/workflows/pr-description.yml`,
  `kagami.config.mjs`, `CLAUDE.md`, the pull request template
- Tools: kagami's gates at a fixed commit, GitHub's runners
- Boundaries: no check of the artwork changes; that is the next packet. No
  automatic update of the kagami version, no written policy for dependencies
- Sources: <https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions>,
  <https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys>,
  <https://docs.github.com/en/actions/reference/security/secure-use>

## Reference

- GitHub: secrets "are not passed to the runner when a workflow is triggered
  from a forked repository"
  (<https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions>,
  read 2026-12-26). Taken: a fork's pull request skips the gates with a notice,
  the pattern another project of the sponsor already uses.

## Decisions

### Where does the version of kagami stand?

- Options: `package.json`; the action that fetches it
- First choice: `package.json`, where kagami reads it
- Answers: if installing this repository must work without access to kagami, the
  action; otherwise `package.json`
- Kind: settled
- Level: low
- Settled by: spec 0002, G3, and the README: this repository is installed
  without a credential
- Outcome: changed

Cost: kagami's own check of how old the version is cannot judge here, and
nothing raises it automatically. Both are asked of kagami, not worked around.

## Done when

- [ ] gate: check-packet-done
- [x] test: npm run gates
- [ ] gate: check-approval
